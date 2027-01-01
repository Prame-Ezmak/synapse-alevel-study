import type {
  Flashcard,
  FormulaEntry,
  PracticeQuestion,
  StudyNode,
  SubjectId,
} from '../types/study';
import { CURATED_PRACTICE_QUESTIONS } from '../data/quizSeedData';
import { collectDescendantNodeIds } from './vocabLookup';

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function deterministicPick<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = Math.abs(seed) + 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Generates clean 4-option vocabulary questions (Meaning MCQ & Context Cloze)
 * directly from flashcards in the scoped chapter/section.
 */
export function buildVocabQuizQuestions(
  cards: Flashcard[],
  allEnglishCards: Flashcard[],
  maxCount = 8,
  roundSeed = Date.now()
): PracticeQuestion[] {
  if (cards.length === 0) return [];
  const shuffledPool = deterministicPick(cards, roundSeed);
  const selected = shuffledPool.slice(0, maxCount);

  const distractorSource = allEnglishCards.length >= 12 ? allEnglishCards : cards;
  const questions: PracticeQuestion[] = [];

  selected.forEach((card, idx) => {
    const useCloze =
      idx % 2 === 1 &&
      card.context &&
      card.word.length >= 3 &&
      new RegExp(`\\b${escapeRegExp(card.word)}\\b`, 'i').test(card.context);

    // Prefer distractors from same test/node so difficulty matches exam reality
    const sameDeckPool = distractorSource.filter(
      (c) => c.id !== card.id && c.word.toLowerCase() !== card.word.toLowerCase()
    );
    const preferred = sameDeckPool.filter((c) => c.nodeId === card.nodeId);
    const pool = preferred.length >= 6 ? preferred : sameDeckPool;
    const distractors = deterministicPick(pool, roundSeed + idx * 31).slice(0, 3);
    if (distractors.length < 3) return;

    if (useCloze) {
      const blanked = card.context.replace(
        new RegExp(`\\b${escapeRegExp(card.word)}\\b`, 'i'),
        '________'
      );
      const optionsRaw = [card.word, ...distractors.map((d) => d.word)];
      const tagged = optionsRaw.map((text, oIdx) => ({ text, isRight: oIdx === 0 }));
      const mixed = deterministicPick(tagged, roundSeed + idx * 17 + 7);
      const correctIndex = mixed.findIndex((m) => m.isRight);

      questions.push({
        id: `qz-voc-cloze-${card.id}`,
        nodeId: card.nodeId,
        subject: 'english',
        trapTag: card.section ? `Cloze • ${card.section}` : 'Context Cloze',
        prompt: `เลือกคำศัพท์ที่เติมในช่องว่างได้ตรงบริบทที่สุด:\n“${blanked}”`,
        choices: mixed.map((m) => m.text),
        correctIndex,
        explanation: `คำตอบคือ "${card.word}" — ${card.meaning}${card.nuance ? ` | ${card.nuance}` : ''}`,
        sourceType: 'generated_vocab',
      });
    } else {
      const optionsRaw = [card.meaning, ...distractors.map((d) => d.meaning)];
      const tagged = optionsRaw.map((text, oIdx) => ({ text, isRight: oIdx === 0 }));
      const mixed = deterministicPick(tagged, roundSeed + idx * 19 + 3);
      const correctIndex = mixed.findIndex((m) => m.isRight);

      questions.push({
        id: `qz-voc-mean-${card.id}`,
        nodeId: card.nodeId,
        subject: 'english',
        trapTag: card.section ? `Vocab • ${card.section}` : 'Vocabulary',
        prompt: `คำว่า “${card.word}” มีความหมายตรงกับข้อใด?\nตัวอย่าง: “${card.context}”`,
        choices: mixed.map((m) => m.text),
        correctIndex,
        explanation: `"${card.word}" แปลว่า ${card.meaning}${card.synonyms.length ? ` (Tags: ${card.synonyms.join(', ')})` : ''}${card.nuance ? ` — ${card.nuance}` : ''}`,
        sourceType: 'generated_vocab',
      });
    }
  });

  return questions;
}

/**
 * Generates dynamic formula exam-trap/condition checks when a node has FormulaEntry[]
 */
export function buildFormulaBackupQuestions(
  formulas: FormulaEntry[],
  allFormulas: FormulaEntry[],
  roundSeed = 1
): PracticeQuestion[] {
  if (formulas.length === 0 || allFormulas.length < 4) return [];

  return formulas.slice(0, 4).map((fm, idx) => {
    const others = deterministicPick(
      allFormulas.filter((o) => o.id !== fm.id),
      roundSeed + idx * 29
    ).slice(0, 3);
    const trap =
      fm.conditionsAndTraps[0]?.examTrap ||
      'ตรวจสอบหน่วย SI และขอบเขตเงื่อนไขของตัวแปรทุกครั้งก่อนแทนค่า';
    const rawChoices = [
      trap,
      ...others.map(
        (o) => o.conditionsAndTraps[0]?.examTrap || `สับสนกับสมการ ${o.title}`
      ),
    ].map((text, cIdx) => ({ text, isRight: cIdx === 0 }));
    const mixed = deterministicPick(rawChoices, roundSeed + idx * 13);
    return {
      id: `qz-fm-${fm.id}`,
      nodeId: fm.nodeId,
      subject: fm.subject,
      trapTag: 'เงื่อนไขสูตรและจุดหลอกข้อสอบ',
      prompt: `สำหรับสูตร “${fm.title}” ($${fm.latex}$) จุดระวัง / ข้อผิดพลาดที่พบบ่อยที่สุดคือข้อใด?`,
      choices: mixed.map((m) => m.text),
      correctIndex: mixed.findIndex((m) => m.isRight),
      explanation: `เงื่อนไขที่ใช้ได้: ${fm.conditionsAndTraps[0]?.condition || fm.title} — ${trap}`,
      sourceType: 'generated_formula',
    };
  });
}

/**
 * Resolves all practice questions scoped to a node (or its chapter subtree).
 */
export function getQuestionsForNode(params: {
  node: StudyNode;
  nodes: StudyNode[];
  formulas: FormulaEntry[];
  flashcards: Flashcard[];
  sectionFilter?: string;
  roundSeed?: number;
}): PracticeQuestion[] {
  const { node, nodes, formulas, flashcards, sectionFilter = 'all', roundSeed = 1 } = params;
  const scopedIds = collectDescendantNodeIds(nodes, node.id);

  if (node.subject === 'english') {
    const scopedCards = flashcards.filter(
      (c) =>
        scopedIds.has(c.nodeId) &&
        (sectionFilter === 'all' || c.section === sectionFilter)
    );
    const allEngCards = flashcards.filter((c) => {
      const n = nodes.find((item) => item.id === c.nodeId);
      return n?.subject === 'english';
    });
    return buildVocabQuizQuestions(scopedCards, allEngCards, 8, roundSeed);
  }

  const curated = CURATED_PRACTICE_QUESTIONS.filter((q) => scopedIds.has(q.nodeId));
  if (curated.length >= 2) return curated;

  const scopedFormulas = formulas.filter((f) => scopedIds.has(f.nodeId));
  const sameSubjectFormulas = formulas.filter((f) => f.subject === node.subject);
  const generated = buildFormulaBackupQuestions(
    scopedFormulas,
    sameSubjectFormulas.length >= 4 ? sameSubjectFormulas : formulas,
    roundSeed
  );
  return [...curated, ...generated];
}

/**
 * Builds a balanced multi-subject daily mock quiz prioritizing topics with past mistakes.
 */
export function buildDailyMixedQuiz(params: {
  subjectFilter?: SubjectId | 'all';
  flashcards: Flashcard[];
  nodes: StudyNode[];
  formulas: FormulaEntry[];
  count?: number;
  roundSeed?: number;
}): PracticeQuestion[] {
  const {
    subjectFilter = 'all',
    flashcards,
    nodes,
    formulas,
    count = 8,
    roundSeed = Date.now(),
  } = params;

  const curatedPool = CURATED_PRACTICE_QUESTIONS.filter(
    (q) => subjectFilter === 'all' || q.subject === subjectFilter
  );

  if (subjectFilter === 'english') {
    return buildVocabQuizQuestions(flashcards, flashcards, count, roundSeed);
  }

  if (subjectFilter !== 'all') {
    if (curatedPool.length >= count) {
      return deterministicPick(curatedPool, roundSeed).slice(0, count);
    }
    const subjFormulas = formulas.filter((f) => f.subject === subjectFilter);
    const extra = buildFormulaBackupQuestions(subjFormulas, formulas, roundSeed);
    return [...curatedPool, ...extra].slice(0, count);
  }

  // Mix STEM curated + 2 English vocab questions for realistic all-5-subject daily drill
  const stemPicked = deterministicPick(curatedPool, roundSeed).slice(0, Math.max(4, count - 2));
  const engCards = flashcards.filter((c) => {
    const n = nodes.find((item) => item.id === c.nodeId);
    return n?.subject === 'english';
  });
  const engPicked = buildVocabQuizQuestions(engCards, engCards, 2, roundSeed + 99);
  return deterministicPick([...stemPicked, ...engPicked], roundSeed + 7).slice(0, count);
}

/** Ranks flashcards so frequently missed ("Again"/Leech) & due unmastered cards drill first. */
export function getPrioritizedLeechCards(
  cards: Flashcard[],
  onlyWeak = true,
  now = Date.now()
): { prioritized: Flashcard[]; leechCount: number; learningCount: number } {
  const repeatedFailed = cards.filter(
    (c) => c.status === 'still_learning' && c.reviewCount > 0
  );
  const overdueOrLearning = cards.filter(
    (c) =>
      c.status === 'still_learning' ||
      (c.nextReviewAt !== undefined && c.nextReviewAt <= now)
  );

  const seen = new Set<string>();
  const prioritized: Flashcard[] = [];
  for (const list of [repeatedFailed, overdueOrLearning, ...(onlyWeak ? [] : [cards])]) {
    for (const c of list) {
      if (!seen.has(c.id)) {
        seen.add(c.id);
        prioritized.push(c);
      }
    }
  }

  return {
    prioritized: prioritized.length > 0 ? prioritized : cards,
    leechCount: repeatedFailed.length,
    learningCount: overdueOrLearning.length,
  };
}

/** Builds a targeted 4-option Drill session focusing on Leech / Still-Learning words. */
export function buildLeechVocabDrill(params: {
  scopedCards: Flashcard[];
  allCards: Flashcard[];
  onlyWeak?: boolean;
  count?: number;
  roundSeed?: number;
}): {
  questions: PracticeQuestion[];
  leechCount: number;
  learningCount: number;
} {
  const {
    scopedCards,
    allCards,
    onlyWeak = true,
    count = 8,
    roundSeed = Date.now(),
  } = params;

  const { prioritized, leechCount, learningCount } = getPrioritizedLeechCards(
    scopedCards,
    onlyWeak
  );

  // Mix top prioritized batch gently so each round isn't identical while still emphasizing leeches
  const topWindow = prioritized.slice(0, Math.max(count * 3, 24));
  const questions = buildVocabQuizQuestions(
    topWindow,
    allCards.length >= 12 ? allCards : scopedCards,
    count,
    roundSeed
  );

  return { questions, leechCount, learningCount };
}
