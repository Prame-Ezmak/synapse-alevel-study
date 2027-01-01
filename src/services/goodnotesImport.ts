import type { GoodNotesPage } from '../types/study';
import { renderPdfToPageImages } from './pdfParser';
import { localStudyRepository } from './storage';

function loadImageAspect(blob: Blob): Promise<number> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const aspect =
        img.naturalWidth > 0 && img.naturalHeight > 0
          ? Number((img.naturalWidth / img.naturalHeight).toFixed(4))
          : 0.78;
      URL.revokeObjectURL(url);
      resolve(aspect);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(0.78);
    };
    img.src = url;
  });
}

export interface ImportedGoodNotesResult {
  pages: GoodNotesPage[];
  statusText: string;
}

/**
 * Converts an uploaded PDF or Image into ready-to-annotate GoodNotes pages backed by IndexedDB blobs.
 */
export async function importDocumentIntoGoodNotesPages(params: {
  data: Blob | ArrayBuffer;
  fileName: string;
  mimeType: string;
  nodeId: string;
}): Promise<ImportedGoodNotesResult> {
  const { data, fileName, mimeType, nodeId } = params;
  const lower = fileName.toLowerCase();
  const baseTitle = fileName.replace(/\.[^.]+$/, '').slice(0, 28) || 'Sheet';
  const batchId = Date.now().toString(36);

  if (mimeType === 'application/pdf' || lower.endsWith('.pdf')) {
    const buf = data instanceof ArrayBuffer ? data : await data.arrayBuffer();
    const rendered = await renderPdfToPageImages(buf, 25, 1.5);
    const pages: GoodNotesPage[] = [];

    for (const p of rendered.pages) {
      const blobKey = `gn-bg-${nodeId}-${batchId}-p${p.pageNumber}`;
      await localStudyRepository.saveBlob(blobKey, p.blob, 'image/jpeg');
      pages.push({
        id: `gn-page-${batchId}-${p.pageNumber}`,
        title: `${baseTitle} (p.${p.pageNumber})`,
        template: 'blank',
        tone: 'white',
        backgroundBlobKey: blobKey,
        backgroundAspect: p.aspect,
        strokes: [],
        textBoxes: [],
        updatedAt: Date.now(),
      });
    }

    const truncNote =
      rendered.totalPages > rendered.pages.length
        ? ` (นำเข้า ${rendered.pages.length} จาก ${rendered.totalPages} หน้า)`
        : ` (${pages.length} หน้า)`;
    return {
      pages,
      statusText: `นำเข้า PDF "${fileName}"${truncNote} ลง GoodNotes แล้ว — เขียนทับได้ทันที!`,
    };
  }

  const blob =
    data instanceof Blob
      ? data
      : new Blob([data], { type: mimeType || 'image/png' });
  const aspect = await loadImageAspect(blob);
  const blobKey = `gn-bg-${nodeId}-${batchId}-img`;
  await localStudyRepository.saveBlob(blobKey, blob, blob.type || mimeType || 'image/png');

  const page: GoodNotesPage = {
    id: `gn-page-${batchId}-img`,
    title: baseTitle,
    template: 'blank',
    tone: 'white',
    backgroundBlobKey: blobKey,
    backgroundAspect: aspect,
    strokes: [],
    textBoxes: [],
    updatedAt: Date.now(),
  };

  return {
    pages: [page],
    statusText: `นำเข้ารูป "${fileName}" ลง GoodNotes แล้ว — เขียนทับได้ทันที!`,
  };
}
