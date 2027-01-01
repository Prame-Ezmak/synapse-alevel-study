import type {
  SubjectId,
  StructuredSummary,
  FormulaEntry,
  Flashcard,
  ProcessFlow,
  ComparisonTable,
  SubtopicOutlineItem,
  SummaryTakeaway,
} from '../types/study';

export interface AnalysisOutput {
  summary: StructuredSummary;
  suggestedFormulas: FormulaEntry[];
  suggestedFlashcards: Flashcard[];
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function splitSentences(text: string): string[] {
  return text
    .replace(/\r\n/g, '\n')
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 14);
}

function extractProcessFlows(lines: string[], topicTitle: string): ProcessFlow[] {
  const arrowLines = lines.filter((l) => l.includes('->') || l.includes('→'));
  const numberedLines = lines.filter((l) => /^\s*(?:\d+[.)]|step\s+\d+[:.)]?)\s+/i.test(l));

  if (arrowLines.length > 0) {
    const chain = arrowLines[0]
      .split(/->|→/)
      .map((p) => p.trim())
      .filter(Boolean);
    if (chain.length >= 2) {
      return [
        {
          id: uid('pf'),
          title: `${topicTitle} Sequence`,
          steps: chain.map((label, idx) => ({
            id: uid('pfs'),
            label: label.slice(0, 48),
            detail:
              numberedLines[idx]?.replace(/^\s*(?:\d+[.)]|step\s+\d+[:.)]?)\s+/i, '') ||
              `Stage ${idx + 1} in the ${topicTitle.toLowerCase()} pathway.`,
          })),
        },
      ];
    }
  }

  if (numberedLines.length >= 2) {
    return [
      {
        id: uid('pf'),
        title: `${topicTitle} Process Flow`,
        steps: numberedLines.slice(0, 6).map((line, idx) => {
          const clean = line.replace(/^\s*(?:\d+[.)]|step\s+\d+[:.)]?)\s+/i, '').trim();
          const [head, ...rest] = clean.split(/[:—-]/);
          return {
            id: uid('pfs'),
            label: (rest.length ? head : `Stage ${idx + 1}`).trim().slice(0, 42),
            detail: (rest.length ? rest.join(':').trim() : clean).slice(0, 160),
          };
        }),
      },
    ];
  }

  // Heuristic fallback from key sentences
  const sentences = lines.filter((l) => l.length > 25 && l.length < 180).slice(0, 4);
  if (sentences.length >= 2) {
    return [
      {
        id: uid('pf'),
        title: `${topicTitle} Mechanism Overview`,
        steps: sentences.map((s, idx) => ({
          id: uid('pfs'),
          label: `Phase ${idx + 1}`,
          detail: s,
        })),
      },
    ];
  }

  return [];
}

function extractComparisonTables(text: string, topicTitle: string): ComparisonTable[] {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  const vsLine = lines.find((l) => /\bvs\.?\b|\bversus\b/i.test(l));
  const rows: string[][] = [];

  for (const line of lines) {
    const match = line.match(/(.+?)\s+(?:whereas|while|compared to|unlike)\s+(.+)/i);
    if (match) {
      rows.push(['Distinction', match[1].trim().slice(0, 90), match[2].trim().slice(0, 90)]);
    }
  }

  if (vsLine || rows.length > 0) {
    let colA = 'Concept A';
    let colB = 'Concept B';
    if (vsLine) {
      const parts = vsLine.replace(/comparison:?/i, '').split(/\bvs\.?\b|\bversus\b/i);
      if (parts.length >= 2) {
        colA = parts[0].replace(/^[-•\s]+/, '').trim().slice(0, 32) || colA;
        colB = parts[1].replace(/[:.\s]+$/, '').trim().slice(0, 32) || colB;
      }
    }
    return [
      {
        id: uid('ct'),
        title: vsLine ? vsLine.slice(0, 60) : `${topicTitle} Comparison`,
        columns: ['Property', colA, colB],
        rows:
          rows.length > 0
            ? rows
            : [
                ['Primary Role', `Key mechanism in ${colA}`, `Key mechanism in ${colB}`],
                ['Structure / Energy', 'Observed from source notes', 'Contrast with opposing pathway'],
              ],
      },
    ];
  }

  return [];
}

function extractFormulasFromText(
  text: string,
  nodeId: string,
  subject: 'physics' | 'chemistry' | 'math1'
): FormulaEntry[] {
  const entries: FormulaEntry[] = [];
  const seen = new Set<string>();

  // 1. LaTeX delimited expressions $...$ or $$...$$
  const latexMatches = text.match(/\$\$([^$]+)\$\$|\$([^$]+)\$/g) || [];
  for (const raw of latexMatches.slice(0, 4)) {
    const clean = raw.replace(/^\$\$?|\$\$?$/g, '').trim();
    if (clean.length < 3 || seen.has(clean)) continue;
    seen.add(clean);
    entries.push({
      id: uid('fm'),
      nodeId,
      subject,
      title: 'Extracted Equation',
      latex: clean,
      variables: [],
      derivationSteps: [{ step: 'Extracted from uploaded study notes. Edit to add full derivation.' }],
      conditionsAndTraps: [
        {
          condition: 'Check units and sign conventions before substituting values.',
          examTrap: 'Verify assumptions stated in the source passage.',
        },
      ],
      createdAt: Date.now(),
    });
  }

  // 2. Simple inline equations like q = mcΔT, F = ma, dy/dx = 0
  const eqRegex = /\b([A-Za-zΔ][A-Za-z0-9_'()]*\s*=\s*[-+A-Za-z0-9Δθπμσ_/*^().\s]{2,42})/g;
  let m: RegExpExecArray | null;
  while ((m = eqRegex.exec(text)) !== null && entries.length < 5) {
    const expr = m[1].trim();
    if (expr.length < 5 || expr.length > 50 || seen.has(expr)) continue;
    if (/^(http|www|figure|table|page)/i.test(expr)) continue;
    seen.add(expr);
    const latexExpr = expr
      .replace(/Δ/g, '\\Delta ')
      .replace(/θ/g, '\\theta ')
      .replace(/μ/g, '\\mu ')
      .replace(/π/g, '\\pi ')
      .replace(/\*/g, ' \\cdot ');
    entries.push({
      id: uid('fm'),
      nodeId,
      subject,
      title: `Relation: ${expr.split('=')[0].trim()}`,
      latex: latexExpr,
      variables: [
        {
          symbol: expr.split('=')[0].trim().replace(/Δ/g, '\\Delta '),
          name: 'Subject quantity',
          unit: 'SI units',
        },
      ],
      derivationSteps: [
        {
          step: 'Captured automatically from your uploaded material. Expand with first-principles steps.',
          latex: latexExpr,
        },
      ],
      conditionsAndTraps: [
        {
          condition: 'Ensure consistent SI units across every term.',
          examTrap: 'Check boundary conditions and direction signs.',
        },
      ],
      createdAt: Date.now(),
    });
  }

  return entries;
}

function extractEnglishCandidates(text: string, nodeId: string): Flashcard[] {
  const cards: Flashcard[] = [];
  const lines = text.split('\n').map((l) => l.trim());
  const seen = new Set<string>();

  for (const line of lines) {
    // Pattern: "- word (pos): definition"
    const vocabMatch = line.match(/^[-•*]?\s*([a-zA-Z-]{4,24})\s*(?:\([^)]+\))?\s*[:—-]\s*(.{8,200})$/);
    if (vocabMatch) {
      const word = vocabMatch[1].toLowerCase();
      if (!seen.has(word)) {
        seen.add(word);
        cards.push({
          id: uid('fc'),
          nodeId,
          word,
          context: line,
          meaning: vocabMatch[2].trim(),
          synonyms: [],
          nuance: 'Extracted from uploaded vocabulary list.',
          status: 'still_learning',
          reviewCount: 0,
          createdAt: Date.now(),
        });
      }
    }
  }

  return cards.slice(0, 8);
}

/**
 * Generates a structured, editable study summary from raw notes or extracted PDF text.
 * Runs deterministically offline in the browser, preserving user-pinned takeaways.
 */
export function generateStructuredSummary(params: {
  nodeId: string;
  nodeTitle: string;
  subject: SubjectId | 'hub';
  rawText: string;
  existingSummary?: StructuredSummary;
  siblingNodes?: { id: string; title: string }[];
}): AnalysisOutput {
  const { nodeId, nodeTitle, subject, rawText, existingSummary, siblingNodes = [] } = params;
  const cleanText = rawText.trim();
  const lines = cleanText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  const sentences = splitSentences(cleanText);

  // Big picture: combine first 1-2 meaningful sentences
  const meaningful = sentences.filter((s) => !s.startsWith('-') && s.length > 30);
  const bigPicture =
    meaningful.length > 0
      ? meaningful.slice(0, 2).join(' ')
      : `Structured study synthesis for ${nodeTitle}. Upload notes, PDFs, or paste textbook sections on the left to enrich this overview.`;

  // Headings / paragraphs -> subtopic outline
  const paragraphs = cleanText
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p.length > 20);

  const subtopicOutline: SubtopicOutlineItem[] = paragraphs.slice(0, 5).map((para, idx) => {
    const paraLines = para.split('\n').filter(Boolean);
    const firstLine = paraLines[0] || `Section ${idx + 1}`;
    const looksLikeHeading = firstLine.length < 64 && paraLines.length > 1;
    const title = looksLikeHeading
      ? `${idx + 1}. ${firstLine.replace(/^[#*\-\d.)\s]+/, '')}`
      : `${idx + 1}. Core Concept ${idx + 1}`;
    const body = looksLikeHeading ? paraLines.slice(1).join(' ') : para;
    return {
      id: uid('out'),
      title,
      summary: body.slice(0, 175) + (body.length > 175 ? '…' : ''),
    };
  });

  // Preserve pinned takeaways from existing summary
  const pinnedExisting = (existingSummary?.takeaways || []).filter((t) => t.pinned);
  const pinnedTextSet = new Set(pinnedExisting.map((t) => t.text.toLowerCase()));

  const generatedTakeaways: SummaryTakeaway[] = sentences
    .filter((s) => s.length >= 28 && s.length <= 180)
    .slice(0, 4)
    .filter((s) => !pinnedTextSet.has(s.toLowerCase()))
    .map((text) => ({
      id: uid('tk'),
      text,
      pinned: false,
    }));

  const whatsNext = siblingNodes.slice(0, 3).map((sib) => ({
    id: uid('next'),
    label: sib.title,
    targetNodeId: sib.id,
    rationale: `Continue along your ${subject === 'hub' ? 'A-Level' : subject} Knowledge Tree to connect ${nodeTitle} with ${sib.title}.`,
  }));

  const summary: StructuredSummary = {
    nodeId,
    bigPicture,
    subtopicOutline:
      subtopicOutline.length > 0
        ? subtopicOutline
        : [
            {
              id: uid('out'),
              title: '1. Foundation & Definitions',
              summary: `Add study text or PDF materials on the left pane to extract subtopics for ${nodeTitle}.`,
            },
          ],
    whatsNext,
    takeaways: [...pinnedExisting, ...generatedTakeaways],
    processFlows:
      subject === 'biology'
        ? extractProcessFlows(lines, nodeTitle)
        : existingSummary?.processFlows,
    comparisonTables:
      subject === 'biology'
        ? extractComparisonTables(cleanText, nodeTitle)
        : existingSummary?.comparisonTables,
    updatedAt: Date.now(),
  };

  const suggestedFormulas =
    subject === 'physics' || subject === 'chemistry' || subject === 'math1'
      ? extractFormulasFromText(cleanText, nodeId, subject)
      : [];

  const suggestedFlashcards =
    subject === 'english' ? extractEnglishCandidates(cleanText, nodeId) : [];

  return { summary, suggestedFormulas, suggestedFlashcards };
}
