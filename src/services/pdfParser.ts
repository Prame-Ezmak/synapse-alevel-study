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

export interface RenderedPdfPageImage {
  pageNumber: number;
  blob: Blob;
  aspect: number;
}

/** Batch-renders PDF pages cleanly to lightweight JPEG blobs for GoodNotes background sheets. */
export async function renderPdfToPageImages(
  buffer: ArrayBuffer,
  maxPages = 25,
  scale = 1.5
): Promise<{ totalPages: number; pages: RenderedPdfPageImage[] }> {
  const loadingTask = pdfjsLib.getDocument({ data: buffer.slice(0) });
  const pdf = await loadingTask.promise;
  const count = Math.min(maxPages, pdf.numPages);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const pages: RenderedPdfPageImage[] = [];

  for (let pageNumber = 1; pageNumber <= count; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const viewport = page.getViewport({ scale });
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));

    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: ctx, viewport }).promise;
    }

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', 0.88)
    );
    if (blob) {
      pages.push({
        pageNumber,
        blob,
        aspect: Number((canvas.width / Math.max(1, canvas.height)).toFixed(4)),
      });
    }
  }

  return { totalPages: pdf.numPages, pages };
}
