import type { Flashcard, StudyNode } from '../types/study';

export interface LookupResult {
  word: string;
  phonetic?: string;
  partOfSpeech?: string;
  meaning: string;
  synonyms: string[];
  example: string;
  nuance: string;
}

export async function lookupEnglishWord(rawWord: string): Promise<LookupResult> {
  const clean = rawWord.trim().replace(/^[-•*\d.)\s]+/, '');
  const lower = clean.toLowerCase();

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(lower)}`,
      { signal: controller.signal }
    );
    window.clearTimeout(timer);

    if (res.ok) {
      const data = (await res.json()) as Array<{
        word?: string;
        phonetic?: string;
        meanings?: Array<{
          partOfSpeech?: string;
          synonyms?: string[];
          definitions?: Array<{
            definition?: string;
            example?: string;
            synonyms?: string[];
          }>;
        }>;
      }>;

      const entry = data?.[0];
      const firstMeaning = entry?.meanings?.[0];
      const firstDef = firstMeaning?.definitions?.[0];

      const collectedSynonyms = new Set<string>();
      for (const m of entry?.meanings || []) {
        for (const s of m.synonyms || []) collectedSynonyms.add(s);
        for (const d of m.definitions || []) {
          for (const s of d.synonyms || []) collectedSynonyms.add(s);
        }
      }

      if (firstDef?.definition) {
        const pos = firstMeaning?.partOfSpeech ? `(${firstMeaning.partOfSpeech}) ` : '';
        const phon = entry?.phonetic ? `${entry.phonetic} • ` : '';
        return {
          word: entry?.word || clean,
          phonetic: entry?.phonetic,
          partOfSpeech: firstMeaning?.partOfSpeech,
          meaning: `${pos}${firstDef.definition}`,
          synonyms: Array.from(collectedSynonyms).slice(0, 5),
          example: firstDef.example || `Captured while studying ${clean}.`,
          nuance: `${phon}Auto-fetched from English Dictionary API. Click Edit to add Thai translation or exam notes.`,
        };
      }
    }
  } catch {
    // Graceful offline / not-found fallback
  }

  return {
    word: clean,
    meaning: 'ยังไม่ได้ใส่คำแปล — กดแก้ไขคำแปลในแท็บ Manage Deck หรือจดเพิ่มเติม',
    synonyms: [],
    example: `Captured while studying ${clean}.`,
    nuance: 'Saved locally — edit to add Thai meaning & A-Level context.',
  };
}

export async function parseAndBuildBulkFlashcards(
  rawLines: string,
  nodeId: string
): Promise<Flashcard[]> {
  const lines = rawLines
    .split(/\r?\n|,|;/)
    .map((l) => l.trim())
    .filter((l) => l.length >= 2)
    .slice(0, 30);

  const cards = await Promise.all(
    lines.map(async (line, idx) => {
      // Check if user provided custom meaning: "word - meaning", "word: meaning", or "word = meaning"
      const customMatch = line.match(/^([A-Za-z][A-Za-z\s'-]{1,36}?)\s*(?:[-:=—])\s*(.+)$/);
      if (customMatch) {
        const word = customMatch[1].trim();
        const userMeaning = customMatch[2].trim();
        const fetched = await lookupEnglishWord(word);
        return {
          id: `fc-bulk-${Date.now().toString(36)}-${idx}`,
          nodeId,
          word,
          context: fetched.example,
          meaning: `${userMeaning}${
            fetched.synonyms.length > 0 && !fetched.meaning.startsWith('ยังไม่ได้')
              ? ` — ${fetched.meaning}`
              : ''
          }`,
          synonyms: fetched.synonyms,
          nuance: fetched.phonetic
            ? `${fetched.phonetic} • Added via Quick Bulk Importer`
            : 'Added via Quick Bulk Importer',
          status: 'still_learning' as const,
          reviewCount: 0,
          createdAt: Date.now() + idx,
        };
      }

      const looked = await lookupEnglishWord(line);
      return {
        id: `fc-bulk-${Date.now().toString(36)}-${idx}`,
        nodeId,
        word: looked.word,
        context: looked.example,
        meaning: looked.meaning,
        synonyms: looked.synonyms,
        nuance: looked.nuance,
        status: 'still_learning' as const,
        reviewCount: 0,
        createdAt: Date.now() + idx,
      };
    })
  );

  return cards;
}

export interface VocabChapterDeck {
  node: StudyNode;
  cards: Flashcard[];
  mastered: number;
}

/** Collect nodeId and all recursive descendant node IDs in the Knowledge Tree. */
export function collectDescendantNodeIds(
  nodes: StudyNode[],
  rootId: string
): Set<string> {
  const result = new Set<string>([rootId]);
  let added = true;
  while (added) {
    added = false;
    for (const n of nodes) {
      if (n.parentId && result.has(n.parentId) && !result.has(n.id)) {
        result.add(n.id);
        added = true;
      }
    }
  }
  return result;
}

/** List leaf/active English nodes as chapter decks while preserving tree order. */
export function buildEnglishChapterDecks(
  nodes: StudyNode[],
  flashcards: Flashcard[]
): VocabChapterDeck[] {
  const cardsByNode = new Map<string, Flashcard[]>();
  for (const card of flashcards) {
    const list = cardsByNode.get(card.nodeId);
    if (list) list.push(card);
    else cardsByNode.set(card.nodeId, [card]);
  }

  const parentIds = new Set<string>();
  for (const n of nodes) {
    if (n.parentId) parentIds.add(n.parentId);
  }

  const decks: VocabChapterDeck[] = [];
  for (const n of nodes) {
    if (n.subject !== 'english' || n.kind === 'hub' || n.kind === 'subject') continue;
    const nodeCards = cardsByNode.get(n.id) || [];
    if (nodeCards.length > 0 || !parentIds.has(n.id)) {
      decks.push({
        node: n,
        cards: nodeCards,
        mastered: nodeCards.filter((c) => c.status === 'mastered').length,
      });
    }
  }
  return decks;
}
