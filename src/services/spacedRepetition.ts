import type {
  Flashcard,
  MistakeEntry,
  StudyNode,
  SubjectId,
} from '../types/study';

export type Sm2Grade = 1 | 3 | 4 | 5; // 1 = Again, 3 = Hard, 4 = Good, 5 = Easy

const MINUTE_MS = 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export const DEFAULT_EXAM_DATES: Record<SubjectId, string> = {
  math1: '2027-03-20',
  biology: '2027-03-21',
  physics: '2027-03-21',
  chemistry: '2027-03-22',
  english: '2027-03-22',
};

export interface Sm2Result {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewAt: number;
  status: 'still_learning' | 'mastered';
}

/**
 * Pure SM-2 computation so UI can both preview next intervals on buttons
 * and persist updated flashcard scheduling state.
 */
export function computeSm2Next(
  card: Flashcard,
  grade: Sm2Grade,
  now = Date.now()
): Sm2Result {
  const prevEase = card.easeFactor ?? 2.5;
  const prevInterval = card.intervalDays ?? 0;
  const prevReps = card.repetitions ?? (card.status === 'mastered' ? 1 : 0);

  let easeFactor =
    prevEase + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  easeFactor = Math.max(1.3, Number(easeFactor.toFixed(2)));

  let repetitions: number;
  let intervalDays: number;
  let nextReviewAt: number;

  if (grade === 1) {
    // Again: reset streak and reschedule in 10 minutes
    repetitions = 0;
    intervalDays = 0;
    nextReviewAt = now + 10 * MINUTE_MS;
  } else if (grade === 3) {
    // Hard: modest step forward without advancing fast
    repetitions = prevReps === 0 ? 1 : prevReps;
    intervalDays = prevInterval <= 1 ? 1 : Math.max(2, Math.round(prevInterval * 1.2));
    nextReviewAt = now + intervalDays * DAY_MS;
  } else if (grade === 4) {
    // Good: classic SM-2 schedule (1d -> 6d -> interval * EF)
    repetitions = prevReps + 1;
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = 6;
    else intervalDays = Math.max(7, Math.round(prevInterval * easeFactor));
    nextReviewAt = now + intervalDays * DAY_MS;
  } else {
    // Easy: accelerated jump
    repetitions = prevReps + 1;
    if (repetitions === 1) intervalDays = 4;
    else if (repetitions === 2) intervalDays = 10;
    else intervalDays = Math.max(12, Math.round(prevInterval * easeFactor * 1.3));
    nextReviewAt = now + intervalDays * DAY_MS;
  }

  const status: 'still_learning' | 'mastered' =
    grade >= 4 && repetitions >= 1 ? 'mastered' : 'still_learning';

  return {
    easeFactor,
    intervalDays,
    repetitions,
    nextReviewAt,
    status,
  };
}

export function gradeCardSm2(
  card: Flashcard,
  grade: Sm2Grade,
  now = Date.now()
): Flashcard {
  const sm2 = computeSm2Next(card, grade, now);
  return {
    ...card,
    ...sm2,
    reviewCount: card.reviewCount + 1,
    lastReviewedAt: now,
  };
}

export function formatIntervalLabel(intervalDays: number): string {
  if (intervalDays <= 0) return '10m';
  if (intervalDays === 1) return '1d';
  if (intervalDays < 30) return `${intervalDays}d`;
  const months = Math.round(intervalDays / 30);
  return `${months}mo`;
}

export function formatCardScheduleBadge(card: Flashcard, now = Date.now()): {
  label: string;
  tone: 'due' | 'new' | 'scheduled';
} {
  if (card.nextReviewAt === undefined && card.reviewCount === 0) {
    return { label: 'New', tone: 'new' };
  }
  const nextAt = card.nextReviewAt ?? now;
  if (nextAt <= now) {
    return { label: 'Due now', tone: 'due' };
  }
  const diffDays = Math.ceil((nextAt - now) / DAY_MS);
  return { label: `In ${formatIntervalLabel(diffDays)}`, tone: 'scheduled' };
}

export function buildDailyVocabQueue(
  flashcards: Flashcard[],
  dailyNewLimit = 20,
  now = Date.now()
): {
  dueCards: Flashcard[];
  newSlice: Flashcard[];
  totalNewRemaining: number;
  todayQueue: Flashcard[];
} {
  const dueCards: Flashcard[] = [];
  const unseenCards: Flashcard[] = [];

  for (const card of flashcards) {
    const isStarted = card.reviewCount > 0 || card.nextReviewAt !== undefined;
    if (isStarted) {
      if ((card.nextReviewAt ?? 0) <= now) {
        dueCards.push(card);
      }
    } else {
      unseenCards.push(card);
    }
  }

  // Sort due cards so reset ("still_learning" / oldest overdue) appear first
  dueCards.sort((a, b) => (a.nextReviewAt ?? 0) - (b.nextReviewAt ?? 0));

  const newSlice = unseenCards.slice(0, Math.max(0, dailyNewLimit));
  return {
    dueCards,
    newSlice,
    totalNewRemaining: unseenCards.length,
    todayQueue: [...dueCards, ...newSlice],
  };
}

export interface TopicRevisionItem {
  node: StudyNode;
  reason: string;
  priority: 'critical' | 'due' | 'next';
  unresolvedMistakes: number;
  daysSinceUpdate: number;
}

export function buildTopicRevisionQueue(
  nodes: StudyNode[],
  mistakes: MistakeEntry[],
  now = Date.now()
): TopicRevisionItem[] {
  const mistakesByNode = new Map<string, number>();
  for (const m of mistakes) {
    if (!m.resolved) {
      mistakesByNode.set(m.nodeId, (mistakesByNode.get(m.nodeId) || 0) + 1);
    }
  }

  const items: TopicRevisionItem[] = [];
  for (const n of nodes) {
    if (n.kind !== 'subtopic' && n.kind !== 'note') continue;
    const errCount = mistakesByNode.get(n.id) || 0;
    const daysSince = Math.max(0, Math.floor((now - n.updatedAt) / DAY_MS));

    if (errCount > 0) {
      items.push({
        node: n,
        reason: `มีจุดที่เคยพลาด ${errCount} ข้อรอทบทวน`,
        priority: 'critical',
        unresolvedMistakes: errCount,
        daysSinceUpdate: daysSince,
      });
    } else if (n.mastery === 'reviewing' && daysSince >= 3) {
      items.push({
        node: n,
        reason: `กำลังทบทวน (ห่างไป ${daysSince} วัน)`,
        priority: 'due',
        unresolvedMistakes: 0,
        daysSinceUpdate: daysSince,
      });
    } else if (n.mastery === 'not_started') {
      items.push({
        node: n,
        reason: 'บทใหม่ที่ยังไม่เริ่มเก็บ',
        priority: 'next',
        unresolvedMistakes: 0,
        daysSinceUpdate: daysSince,
      });
    }
  }

  const weight = { critical: 0, due: 1, next: 2 } as const;
  items.sort((a, b) => {
    if (weight[a.priority] !== weight[b.priority]) {
      return weight[a.priority] - weight[b.priority];
    }
    if (a.unresolvedMistakes !== b.unresolvedMistakes) {
      return b.unresolvedMistakes - a.unresolvedMistakes;
    }
    return a.node.order - b.node.order;
  });

  return items;
}

export function getDaysUntilExam(isoDate: string, now = Date.now()): number {
  if (!isoDate) return 0;
  const target = new Date(`${isoDate}T08:30:00`).getTime();
  if (Number.isNaN(target)) return 0;
  return Math.ceil((target - now) / DAY_MS);
}
