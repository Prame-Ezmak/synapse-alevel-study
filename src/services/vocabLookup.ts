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

export function hasThaiText(text: string): boolean {
  return /[\u0E00-\u0E7F]/.test(text);
}

export function hasEnglishDefinitionText(meaning: string): boolean {
  const withoutPos = meaning.replace(/^\([^)]+\)\s*/, '').trim();
  return /[A-Za-z]{3,}/.test(withoutPos);
}

export function hasBilingualMeaning(meaning: string): boolean {
  return hasThaiText(meaning) && hasEnglishDefinitionText(meaning);
}

interface DictEntryData {
  word: string;
  phonetic?: string;
  partOfSpeech?: string;
  definition?: string;
  synonyms: string[];
  example?: string;
}

async function fetchEnglishDictionary(query: string): Promise<DictEntryData | null> {
  const cleaned = query
    .split('/')[0]
    .replace(/\([^)]*\)/g, '')
    .replace(/^[-•*\d.)\s]+/, '')
    .trim();
  if (!cleaned) return null;

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleaned.toLowerCase())}`,
      { signal: controller.signal }
    );
    window.clearTimeout(timer);
    if (!res.ok) return null;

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

    if (!firstDef?.definition) return null;
    return {
      word: entry?.word || cleaned,
      phonetic: entry?.phonetic,
      partOfSpeech: firstMeaning?.partOfSpeech,
      definition: firstDef.definition,
      synonyms: Array.from(collectedSynonyms).slice(0, 6),
      example: firstDef.example,
    };
  } catch {
    return null;
  }
}

async function fetchTranslateText(
  text: string,
  sl: 'en' | 'th',
  tl: 'th' | 'en'
): Promise<string | null> {
  const clean = text.trim();
  if (!clean) return null;

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);
    const res = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&dt=bd&q=${encodeURIComponent(clean)}`,
      { signal: controller.signal }
    );
    window.clearTimeout(timer);
    if (!res.ok) return null;

    const data = (await res.json()) as unknown[];
    const glosses: string[] = [];

    const dictBlock = Array.isArray(data?.[1]) ? data[1] : null;
    if (dictBlock) {
      for (const posEntry of dictBlock) {
        if (Array.isArray(posEntry) && Array.isArray(posEntry[1])) {
          for (const term of posEntry[1]) {
            if (typeof term === 'string' && term.trim() && !glosses.includes(term.trim())) {
              glosses.push(term.trim());
              if (glosses.length >= 3) break;
            }
          }
        }
        if (glosses.length >= 3) break;
      }
    }

    const sentenceBlock = Array.isArray(data?.[0]) ? data[0] : null;
    if (sentenceBlock) {
      const mainTr = sentenceBlock
        .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : ''))
        .join('')
        .trim();
      if (
        mainTr &&
        mainTr.toLowerCase() !== clean.toLowerCase() &&
        !glosses.includes(mainTr)
      ) {
        glosses.unshift(mainTr);
      }
    }

    const unique = glosses.slice(0, 3);
    return unique.length > 0 ? unique.join(' / ') : null;
  } catch {
    return null;
  }
}

export async function lookupEnglishWord(rawWord: string): Promise<LookupResult> {
  const clean = rawWord.trim().replace(/^[-•*\d.)\s]+/, '');

  const [dict, thaiGloss] = await Promise.all([
    fetchEnglishDictionary(clean),
    fetchTranslateText(clean, 'en', 'th'),
  ]);

  const pos = dict?.partOfSpeech ? `(${dict.partOfSpeech}) ` : '';
  const enDef = dict?.definition ? `${pos}${dict.definition}` : null;
  const phon = dict?.phonetic ? `${dict.phonetic} • ` : '';

  let meaning: string;
  if (thaiGloss && enDef) {
    meaning = `${thaiGloss} — ${enDef}`;
  } else if (thaiGloss) {
    const enFallback = await fetchTranslateText(thaiGloss, 'th', 'en');
    meaning = enFallback ? `${thaiGloss} — ${enFallback}` : thaiGloss;
  } else if (enDef) {
    meaning = enDef;
  } else {
    meaning = 'ยังไม่ได้ใส่คำแปล — กดแก้ไขหรือกด + TH/EN เพื่อดึงคำแปลไทยและอังกฤษ';
  }

  return {
    word: dict?.word || clean,
    phonetic: dict?.phonetic,
    partOfSpeech: dict?.partOfSpeech,
    meaning,
    synonyms: dict?.synonyms || [],
    example: dict?.example || `Captured while studying ${clean}.`,
    nuance: dict
      ? `${phon}Bilingual lookup (TH + EN Dictionary)`
      : 'Saved locally — กด + TH/EN หรือ Edit เพื่อเติมคำแปลทั้งไทยและอังกฤษ',
  };
}

/**
 * Enriches an existing flashcard so its meaning contains BOTH Thai translation and English meaning.
 * Returns updated card or null if already bilingual or offline.
 */
export async function enrichFlashcardBilingual(
  card: Flashcard
): Promise<Flashcard | null> {
  const curMeaning = card.meaning.trim();
  const hasTh = hasThaiText(curMeaning);
  const hasEn = hasEnglishDefinitionText(curMeaning);
  if (hasTh && hasEn) return null;

  const lookupTerm = card.word
    .split('/')[0]
    .replace(/\([^)]*\)/g, '')
    .trim();

  if (hasTh && !hasEn) {
    const dict = await fetchEnglishDictionary(lookupTerm);
    if (dict?.definition) {
      const posTag = dict.partOfSpeech ? `(${dict.partOfSpeech}) ` : '';
      const nextSynonyms =
        dict.synonyms.length > 0
          ? Array.from(new Set([...dict.synonyms, ...card.synonyms])).slice(0, 6)
          : card.synonyms;
      return {
        ...card,
        meaning: `${curMeaning} — ${posTag}${dict.definition}`,
        synonyms: nextSynonyms,
      };
    }

    // Fallback for multi-word idioms / phrasal verbs not in dictionaryapi.dev
    const cleanThaiOnly = curMeaning.replace(/^\([^)]+\)\s*/, '').trim();
    const enFromThai = await fetchTranslateText(cleanThaiOnly, 'th', 'en');
    if (enFromThai) {
      return {
        ...card,
        meaning: `${curMeaning} — ${enFromThai}`,
      };
    }
    return null;
  }

  if (!hasTh && hasEn) {
    const thaiGloss =
      (await fetchTranslateText(lookupTerm, 'en', 'th')) ||
      (await fetchTranslateText(curMeaning, 'en', 'th'));
    if (thaiGloss) {
      return {
        ...card,
        meaning: `${thaiGloss} — ${curMeaning}`,
      };
    }
    return null;
  }

  const looked = await lookupEnglishWord(lookupTerm);
  if (looked.meaning === curMeaning) return null;
  return {
    ...card,
    meaning: looked.meaning,
    synonyms: looked.synonyms.length > 0 ? looked.synonyms : card.synonyms,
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
      const customMatch = line.match(/^([A-Za-z][A-Za-z\s'-]{1,36}?)\s*(?:[-:=—])\s*(.+)$/);
      if (customMatch) {
        const word = customMatch[1].trim();
        const userMeaning = customMatch[2].trim();
        const dict = await fetchEnglishDictionary(word);
        const enDef = dict?.definition
          ? `${dict.partOfSpeech ? `(${dict.partOfSpeech}) ` : ''}${dict.definition}`
          : '';

        let finalMeaning = userMeaning;
        if (hasThaiText(userMeaning) && !hasEnglishDefinitionText(userMeaning) && enDef) {
          finalMeaning = `${userMeaning} — ${enDef}`;
        } else if (!hasThaiText(userMeaning)) {
          const thGloss = await fetchTranslateText(word, 'en', 'th');
          if (thGloss) finalMeaning = `${thGloss} — ${userMeaning}`;
        }

        return {
          id: `fc-bulk-${Date.now().toString(36)}-${idx}`,
          nodeId,
          word,
          context: dict?.example || `Captured while studying ${word}.`,
          meaning: finalMeaning,
          synonyms: dict?.synonyms || [],
          nuance: dict?.phonetic
            ? `${dict.phonetic} • Added via Quick Importer`
            : 'Added via Quick Importer',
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
