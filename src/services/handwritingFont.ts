import opentype from 'opentype.js';
import type { HandwritingConfig } from '../types/study';
import { localStudyRepository } from './storage';

export interface StrokePoint {
  x: number; // normalized 0..1 inside drawing pad
  y: number; // normalized 0..1 inside drawing pad (top=0, bottom=1)
}

export type GlyphStrokeMap = Record<string, StrokePoint[][]>;

export const SAMPLE_GLYPH_SETS = {
  essentials: ['A', 'B', 'C', 'E', 'H', 'M', 'S', 'a', 'e', 'i', 'n', 'o', 'r', 's', 't', '1', '2', '3'],
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
  lowercase: 'abcdefghijklmnopqrstuvwxyz'.split(''),
  digits: '0123456789.,!?+-='.split(''),
};

const UPLOADED_FONT_FAMILY = 'SynapseUserUploadedHandwriting';
const DRAWN_FONT_FAMILY = 'SynapseUserDrawnHandwriting';

const loadedFonts = new Set<string>();

export async function registerFontBuffer(
  familyName: string,
  buffer: ArrayBuffer
): Promise<boolean> {
  try {
    // Remove previous FontFace of the same family so re-uploads apply immediately
    for (const face of Array.from(document.fonts)) {
      if (face.family.replace(/['"]/g, '') === familyName) {
        document.fonts.delete(face);
      }
    }
    const fontFace = new FontFace(familyName, buffer.slice(0));
    const loaded = await fontFace.load();
    document.fonts.add(loaded);
    loadedFonts.add(familyName);
    return true;
  } catch (err) {
    console.warn('Failed to register font buffer:', err);
    return false;
  }
}

export function applyHandwritingCssVariables(config: HandwritingConfig): void {
  const root = document.documentElement;
  let stack = "'Caveat', cursive";

  if (config.activeSource === 'uploaded' && config.uploadedFontKey && loadedFonts.has(UPLOADED_FONT_FAMILY)) {
    stack = `'${UPLOADED_FONT_FAMILY}', 'Caveat', cursive`;
  } else if (config.activeSource === 'drawn' && config.drawnFontKey && loadedFonts.has(DRAWN_FONT_FAMILY)) {
    stack = `'${DRAWN_FONT_FAMILY}', 'Caveat', cursive`;
  } else if (config.presetName === 'patrick') {
    stack = "'Patrick Hand', cursive";
  } else {
    stack = "'Caveat', cursive";
  }

  root.style.setProperty('--handwriting-family', stack);
  root.style.setProperty('--handwriting-scale', String(config.fontScale || 1.18));
}

export async function restoreSavedHandwritingFonts(config: HandwritingConfig): Promise<void> {
  if (config.uploadedFontKey) {
    const record = await localStudyRepository.loadBlob(config.uploadedFontKey);
    if (record && record.data instanceof ArrayBuffer) {
      await registerFontBuffer(UPLOADED_FONT_FAMILY, record.data);
    }
  }
  if (config.drawnFontKey) {
    const record = await localStudyRepository.loadBlob(config.drawnFontKey);
    if (record && record.data instanceof ArrayBuffer) {
      await registerFontBuffer(DRAWN_FONT_FAMILY, record.data);
    }
  }
  applyHandwritingCssVariables(config);
}

/**
 * Expands an open polyline into a closed polygon path so OpenType font rasterizers
 * fill the stroke cleanly at any size.
 */
function addExpandedStrokeToPath(
  path: opentype.Path,
  stroke: StrokePoint[],
  halfWidth: number,
  xOffset: number,
  xScale: number,
  yBaseline: number,
  yHeight: number
): void {
  if (stroke.length === 0) return;

  const toFont = (p: StrokePoint) => ({
    x: xOffset + p.x * xScale,
    y: yBaseline + (0.78 - p.y) * yHeight,
  });

  if (stroke.length === 1) {
    const c = toFont(stroke[0]);
    const r = halfWidth * 1.15;
    path.moveTo(c.x - r, c.y);
    path.lineTo(c.x, c.y + r);
    path.lineTo(c.x + r, c.y);
    path.lineTo(c.x, c.y - r);
    path.closePath();
    return;
  }

  const pts = stroke.map(toFont);
  const leftSide: { x: number; y: number }[] = [];
  const rightSide: { x: number; y: number }[] = [];

  for (let i = 0; i < pts.length; i += 1) {
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(pts.length - 1, i + 1)];
    let dx = next.x - prev.x;
    let dy = next.y - prev.y;
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    // Perpendicular normal
    const nx = -dy;
    const ny = dx;
    leftSide.push({ x: pts[i].x + nx * halfWidth, y: pts[i].y + ny * halfWidth });
    rightSide.push({ x: pts[i].x - nx * halfWidth, y: pts[i].y - ny * halfWidth });
  }

  path.moveTo(leftSide[0].x, leftSide[0].y);
  for (let i = 1; i < leftSide.length; i += 1) {
    path.lineTo(leftSide[i].x, leftSide[i].y);
  }
  for (let i = rightSide.length - 1; i >= 0; i -= 1) {
    path.lineTo(rightSide[i].x, rightSide[i].y);
  }
  path.closePath();
}

/**
 * Compiles user-drawn character strokes into a genuine OpenType (.otf) font ArrayBuffer.
 */
export function compileDrawnGlyphsToOtf(
  glyphMap: GlyphStrokeMap,
  strokeThickness = 26
): { buffer: ArrayBuffer; glyphCount: number } {
  const notdefGlyph = new opentype.Glyph({
    name: '.notdef',
    unicode: 0,
    advanceWidth: 550,
    path: new opentype.Path(),
  });

  const spaceGlyph = new opentype.Glyph({
    name: 'space',
    unicode: 32,
    advanceWidth: 340,
    path: new opentype.Path(),
  });

  const glyphs: opentype.Glyph[] = [notdefGlyph, spaceGlyph];
  let compiledCount = 0;

  for (const [char, strokes] of Object.entries(glyphMap)) {
    if (!char || char.length !== 1 || !strokes || strokes.length === 0) continue;
    const nonEmpty = strokes.filter((s) => s.length > 0);
    if (nonEmpty.length === 0) continue;

    // Determine bounding width in normalized 0..1 space for organic kerning/advanceWidth
    let minX = 1;
    let maxX = 0;
    for (const s of nonEmpty) {
      for (const pt of s) {
        if (pt.x < minX) minX = pt.x;
        if (pt.x > maxX) maxX = pt.x;
      }
    }

    const span = Math.max(0.2, maxX - minX);
    const scaleBox = 720;
    const xOffset = 60 - minX * scaleBox * 0.45;
    const advanceWidth = Math.round(Math.max(360, Math.min(780, span * scaleBox + 170)));

    const path = new opentype.Path();
    for (const stroke of nonEmpty) {
      addExpandedStrokeToPath(path, stroke, strokeThickness, xOffset, scaleBox, 0, 860);
    }

    const code = char.charCodeAt(0);
    glyphs.push(
      new opentype.Glyph({
        name: `uni${code.toString(16).toUpperCase().padStart(4, '0')}`,
        unicode: code,
        advanceWidth,
        path,
      })
    );
    compiledCount += 1;
  }

  const font = new opentype.Font({
    familyName: 'SynapseMyHandwriting',
    styleName: 'Regular',
    unitsPerEm: 1000,
    ascender: 800,
    descender: -200,
    glyphs,
  });

  const buffer = font.toArrayBuffer();
  return { buffer, glyphCount: compiledCount };
}

export async function activateUploadedFont(file: File): Promise<{ key: string; name: string }> {
  const buffer = await file.arrayBuffer();
  const key = 'handwriting-uploaded-font';
  await localStudyRepository.saveBlob(key, buffer, file.type || 'font/ttf');
  await registerFontBuffer(UPLOADED_FONT_FAMILY, buffer);
  return { key, name: file.name };
}

export async function activateDrawnFont(
  glyphMap: GlyphStrokeMap,
  strokeThickness = 26
): Promise<{ key: string; buffer: ArrayBuffer; glyphCount: number }> {
  const { buffer, glyphCount } = compileDrawnGlyphsToOtf(glyphMap, strokeThickness);
  const key = 'handwriting-drawn-font';
  await localStudyRepository.saveBlob(key, buffer, 'font/otf');
  await registerFontBuffer(DRAWN_FONT_FAMILY, buffer);
  return { key, buffer, glyphCount };
}
