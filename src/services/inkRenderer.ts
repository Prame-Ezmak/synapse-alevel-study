import type {
  GoodNotesPage,
  InkPoint,
  InkStroke,
  PaperTemplate,
  PaperTone,
} from '../types/study';

export const PAPER_TONE_COLORS: Record<
  PaperTone,
  { bg: string; line: string; margin: string; text: string }
> = {
  slate: {
    bg: '#0f1523',
    line: 'rgba(148, 163, 184, 0.16)',
    margin: 'rgba(251, 113, 133, 0.35)',
    text: '#f1f5f9',
  },
  cream: {
    bg: '#fcf7e8',
    line: 'rgba(130, 110, 80, 0.18)',
    margin: 'rgba(225, 29, 72, 0.28)',
    text: '#1e293b',
  },
  white: {
    bg: '#ffffff',
    line: 'rgba(100, 116, 139, 0.18)',
    margin: 'rgba(225, 29, 72, 0.28)',
    text: '#0f172a',
  },
};

export function drawPaperBackground(
  ctx: CanvasRenderingContext2D,
  template: PaperTemplate,
  tone: PaperTone,
  w: number,
  h: number
): void {
  const palette = PAPER_TONE_COLORS[tone];
  ctx.save();
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, w, h);

  if (template === 'blank') {
    ctx.restore();
    return;
  }

  const step = Math.max(22, Math.round(w / 28));

  if (template === 'dotted') {
    ctx.fillStyle = palette.line;
    for (let y = step; y < h; y += step) {
      for (let x = step; x < w; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
    return;
  }

  if (template === 'grid') {
    ctx.strokeStyle = palette.line;
    ctx.lineWidth = 1;
    for (let x = step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (template === 'lined') {
    ctx.strokeStyle = palette.line;
    ctx.lineWidth = 1;
    const lineStep = Math.round(step * 1.15);
    for (let y = lineStep * 2; y < h - 12; y += lineStep) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.strokeStyle = palette.margin;
    ctx.lineWidth = 1.5;
    const marginX = Math.round(w * 0.11);
    ctx.beginPath();
    ctx.moveTo(marginX, 0);
    ctx.lineTo(marginX, h);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (template === 'cornell') {
    const lineStep = Math.round(step * 1.15);
    const headerY = Math.round(h * 0.11);
    const cueX = Math.round(w * 0.28);
    const summaryY = Math.round(h * 0.8);

    ctx.strokeStyle = palette.line;
    ctx.lineWidth = 1;
    for (let y = headerY + lineStep; y < summaryY; y += lineStep) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.strokeStyle = palette.margin;
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.moveTo(0, headerY);
    ctx.lineTo(w, headerY);
    ctx.moveTo(cueX, headerY);
    ctx.lineTo(cueX, summaryY);
    ctx.moveTo(0, summaryY);
    ctx.lineTo(w, summaryY);
    ctx.stroke();

    ctx.fillStyle = palette.line;
    ctx.font = '600 11px Inter, sans-serif';
    ctx.fillText('CUES / QUESTIONS', 14, headerY + 16);
    ctx.fillText('LECTURE NOTES & DIAGRAMS', cueX + 14, headerY + 16);
    ctx.fillText('KEY SUMMARY', 14, summaryY + 18);
    ctx.restore();
  }
}

export function drawInkStroke(
  ctx: CanvasRenderingContext2D,
  stroke: InkStroke,
  w: number,
  h: number
): void {
  const pts = stroke.points;
  if (pts.length === 0) return;

  const scaleFactor = w / 1000;
  const lineWidth = Math.max(1.5, stroke.width * scaleFactor);

  ctx.save();
  ctx.strokeStyle = stroke.color;
  ctx.fillStyle = stroke.color;
  ctx.globalAlpha = stroke.opacity;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = stroke.tool === 'highlighter' ? 'square' : 'round';
  ctx.lineJoin = 'round';

  const toPx = (pt: InkPoint) => ({ x: pt.x * w, y: pt.y * h });

  if (stroke.tool === 'line' || stroke.tool === 'arrow') {
    const start = toPx(pts[0]);
    const end = toPx(pts[pts.length - 1]);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();

    if (stroke.tool === 'arrow') {
      const angle = Math.atan2(end.y - start.y, end.x - start.x);
      const headLen = Math.max(10, lineWidth * 3.4);
      ctx.beginPath();
      ctx.moveTo(end.x, end.y);
      ctx.lineTo(
        end.x - headLen * Math.cos(angle - Math.PI / 6),
        end.y - headLen * Math.sin(angle - Math.PI / 6)
      );
      ctx.lineTo(
        end.x - headLen * Math.cos(angle + Math.PI / 6),
        end.y - headLen * Math.sin(angle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (stroke.tool === 'rect') {
    const start = toPx(pts[0]);
    const end = toPx(pts[pts.length - 1]);
    ctx.strokeRect(start.x, start.y, end.x - start.x, end.y - start.y);
    ctx.restore();
    return;
  }

  if (stroke.tool === 'ellipse') {
    const start = toPx(pts[0]);
    const end = toPx(pts[pts.length - 1]);
    const cx = (start.x + end.x) / 2;
    const cy = (start.y + end.y) / 2;
    const rx = Math.max(2, Math.abs(end.x - start.x) / 2);
    const ry = Math.max(2, Math.abs(end.y - start.y) / 2);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    return;
  }

  // Freehand Pen & Highlighter with quadratic Bezier midpoint smoothing
  if (pts.length === 1) {
    const p = toPx(pts[0]);
    ctx.beginPath();
    ctx.arc(p.x, p.y, lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  ctx.beginPath();
  const p0 = toPx(pts[0]);
  ctx.moveTo(p0.x, p0.y);

  for (let i = 1; i < pts.length - 1; i += 1) {
    const curr = toPx(pts[i]);
    const next = toPx(pts[i + 1]);
    const midX = (curr.x + next.x) / 2;
    const midY = (curr.y + next.y) / 2;
    ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
  }

  const last = toPx(pts[pts.length - 1]);
  ctx.lineTo(last.x, last.y);
  ctx.stroke();
  ctx.restore();
}

function distToSegment(
  p: { x: number; y: number },
  a: { x: number; y: number },
  b: { x: number; y: number }
): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(p.x - a.x, p.y - a.y);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

export function isPointNearStroke(
  pt: InkPoint,
  stroke: InkStroke,
  threshold = 0.022
): boolean {
  const pts = stroke.points;
  if (pts.length === 0) return false;
  if (pts.length === 1) {
    return Math.hypot(pt.x - pts[0].x, pt.y - pts[0].y) <= threshold;
  }
  if (stroke.tool === 'rect' || stroke.tool === 'ellipse') {
    const a = pts[0];
    const b = pts[pts.length - 1];
    const minX = Math.min(a.x, b.x) - threshold;
    const maxX = Math.max(a.x, b.x) + threshold;
    const minY = Math.min(a.y, b.y) - threshold;
    const maxY = Math.max(a.y, b.y) + threshold;
    return pt.x >= minX && pt.x <= maxX && pt.y >= minY && pt.y <= maxY;
  }
  for (let i = 0; i < pts.length - 1; i += 1) {
    if (distToSegment(pt, pts[i], pts[i + 1]) <= threshold) return true;
  }
  return false;
}

export function drawContainedBackgroundImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number
): void {
  if (!img.naturalWidth || !img.naturalHeight) return;
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  const dx = (w - dw) / 2;
  const dy = (h - dh) / 2;
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

export async function exportGoodNotesPageToPngFile(
  page: GoodNotesPage,
  topicTitle: string,
  handwritingFontFamily: string,
  backgroundImage?: HTMLImageElement | null
): Promise<File | null> {
  const aspect = page.backgroundAspect && page.backgroundAspect > 0.2 ? page.backgroundAspect : 1200 / 1520;
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = Math.round(1200 / aspect);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  if (backgroundImage) {
    drawContainedBackgroundImage(ctx, backgroundImage, canvas.width, canvas.height);
  } else {
    drawPaperBackground(ctx, page.template, page.tone, canvas.width, canvas.height);
  }

  // Draw highlighters first so pen ink always stays crisp on top
  for (const s of page.strokes) {
    if (s.tool === 'highlighter') drawInkStroke(ctx, s, canvas.width, canvas.height);
  }
  for (const s of page.strokes) {
    if (s.tool !== 'highlighter') drawInkStroke(ctx, s, canvas.width, canvas.height);
  }

  for (const box of page.textBoxes) {
    ctx.save();
    ctx.fillStyle = box.color;
    ctx.font = `${Math.round(box.fontSize * 1.45)}px ${handwritingFontFamily}`;
    const lines = box.text.split('\n');
    lines.forEach((line, idx) => {
      ctx.fillText(
        line,
        box.x * canvas.width,
        box.y * canvas.height + idx * Math.round(box.fontSize * 1.9)
      );
    });
    ctx.restore();
  }

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve(null);
        return;
      }
      const safeName = topicTitle.replace(/[^a-z0-9-_]+/gi, '_').slice(0, 32);
      resolve(new File([blob], `${safeName}-goodnotes.png`, { type: 'image/png' }));
    }, 'image/png');
  });
}
