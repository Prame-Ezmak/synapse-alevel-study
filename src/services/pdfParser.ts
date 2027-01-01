import * as pdfjsLib from 'pdfjs-dist';
// Bundle Vite-compatible worker URL cleanly without relying on external CDNs
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface ParsedPdfResult {
  numPages: number;
  extractedText: string;
  pageTexts: string[];
}

export async function parsePdfBuffer(buffer: ArrayBuffer): Promise<ParsedPdfResult> {
  const loadingTask = pdfjsLib.getDocument({ data: buffer.slice(0) });
  const pdf = await loadingTask.promise;
  const pageTexts: string[] = [];

  for (let i = 1; i <= pdf.numPages; i += 1) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .filter(Boolean);
    pageTexts.push(strings.join(' ').replace(/\s{2,}/g, ' ').trim());
  }

  return {
    numPages: pdf.numPages,
    extractedText: pageTexts
      .map((t, idx) => (t ? `--- Page ${idx + 1} ---\n${t}` : ''))
      .filter(Boolean)
      .join('\n\n'),
    pageTexts,
  };
}

export async function renderPdfPageToCanvas(
  buffer: ArrayBuffer,
  pageNumber: number,
  canvas: HTMLCanvasElement,
  scale = 1.35
): Promise<{ width: number; height: number; numPages: number }> {
  const loadingTask = pdfjsLib.getDocument({ data: buffer.slice(0) });
  const pdf = await loadingTask.promise;
  const safePage = Math.max(1, Math.min(pageNumber, pdf.numPages));
  const page = await pdf.getPage(safePage);
  const viewport = page.getViewport({ scale });

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { width: viewport.width, height: viewport.height, numPages: pdf.numPages };
  }

  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);

  await page.render({
    canvasContext: ctx,
    viewport,
  }).promise;

  return {
    width: canvas.width,
    height: canvas.height,
    numPages: pdf.numPages,
  };
}
