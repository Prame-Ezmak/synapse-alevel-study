import type {
  Flashcard,
  FormulaEntry,
  MistakeEntry,
  PracticeQuestion,
  StructuredSummary,
  StudyNode,
  SubjectId,
  WorkspaceSnapshot,
} from '../types/study';
import { SUBJECT_METAS } from '../data/seedData';
import { CURATED_PRACTICE_QUESTIONS } from '../data/quizSeedData';
import { DEFAULT_EXAM_DATES, buildDailyVocabQueue, getDaysUntilExam } from './spacedRepetition';
import { collectDescendantNodeIds } from './vocabLookup';

export interface AssistantQuickAction {
  label: string;
  prompt: string;
}

export type PendingDrill =
  | { kind: 'mcq'; question: PracticeQuestion }
  | { kind: 'vocab'; card: Flashcard };

export interface AssistantMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  modeLabel?: string;
  timestamp: number;
  suggestedActions?: AssistantQuickAction[];
  canPin?: boolean;
}

export interface AssistantTurnResult {
  replyText: string;
  modeLabel: string;
  nextPendingDrill: PendingDrill | null;
  suggestedActions: AssistantQuickAction[];
}

interface TopicContextBundle {
  activeNode: StudyNode | null;
  scopeNodeIds: Set<string>;
  subject: SubjectId | null;
  summary?: StructuredSummary;
  rawText: string;
  formulas: FormulaEntry[];
  flashcards: Flashcard[];
  mistakes: MistakeEntry[];
  questions: PracticeQuestion[];
}

function getTargetSubject(node: StudyNode | null): SubjectId | null {
  if (!node || node.subject === 'hub') return null;
  return node.subject;
}

export function collectTopicContext(
  snapshot: WorkspaceSnapshot,
  activeNodeId: string | null
): TopicContextBundle {
  const activeNode = activeNodeId
    ? snapshot.nodes.find((n) => n.id === activeNodeId) || null
    : null;
  const subject = getTargetSubject(activeNode);

  const scopeNodeIds = activeNode
    ? collectDescendantNodeIds(snapshot.nodes, activeNode.id)
    : new Set<string>();
  if (activeNode) scopeNodeIds.add(activeNode.id);

  const formulas = activeNode
    ? snapshot.formulas.filter(
        (f) => scopeNodeIds.has(f.nodeId) || (subject !== null && f.subject === subject && scopeNodeIds.size <= 1)
      )
    : snapshot.formulas;

  const scopedFormulas =
    formulas.length > 0 || !subject
      ? formulas
      : snapshot.formulas.filter((f) => f.subject === subject);

  const scopedCards = activeNode
    ? snapshot.flashcards.filter((c) => scopeNodeIds.has(c.nodeId))
    : snapshot.flashcards;

  const mistakes = (snapshot.mistakes || []).filter((m) =>
    activeNode ? scopeNodeIds.has(m.nodeId) || m.subject === subject : true
  );

  const exactQuestions = activeNode
    ? CURATED_PRACTICE_QUESTIONS.filter((q) => scopeNodeIds.has(q.nodeId))
    : CURATED_PRACTICE_QUESTIONS;
  const questions =
    exactQuestions.length > 0
      ? exactQuestions
      : subject
        ? CURATED_PRACTICE_QUESTIONS.filter((q) => q.subject === subject)
        : CURATED_PRACTICE_QUESTIONS;

  return {
    activeNode,
    scopeNodeIds,
    subject,
    summary: activeNode ? snapshot.summaries[activeNode.id] : undefined,
    rawText: activeNode ? snapshot.sources[activeNode.id]?.rawText || '' : '',
    formulas: scopedFormulas,
    flashcards: scopedCards.length > 0 ? scopedCards : snapshot.flashcards,
    mistakes,
    questions,
  };
}

export function getDefaultQuickActions(node: StudyNode | null): AssistantQuickAction[] {
  const subject = getTargetSubject(node);
  if (subject === 'english') {
    return [
      { label: 'ติวศัพท์ที่ยังไม่แม่น', prompt: 'ติวคำศัพท์ในบทนี้ที่ยังไม่แม่น พร้อมวิธีจำ' },
      { label: 'ถามทวน 1 ข้อ (Quiz)', prompt: 'ถามทวนโจทย์หรือคำศัพท์ 1 ข้อ' },
      { label: 'สรุปจุดสำคัญ & Nuance', prompt: 'อธิบายภาพรวมและจุดสำคัญของบทนี้แบบเข้าใจง่าย' },
      { label: 'เช็กจุดพลาดของฉัน', prompt: 'ช่วยวิเคราะห์จุดอ่อนและสิ่งที่ต้องทวนวันนี้' },
    ];
  }
  return [
    { label: 'อธิบายที่มาที่ไป', prompt: 'อธิบายที่มาที่ไป (First Principles) ของบทนี้แบบเข้าใจง่าย' },
    { label: 'เช็กจุดหลอกข้อสอบ', prompt: 'บทนี้มีจุดหลอกข้อสอบ (Exam Traps) อะไรบ้างที่ต้องระวัง' },
    { label: 'สรุปสูตร & ตัวแปร', prompt: 'สรุปสูตรสำคัญ ตัวแปร และเงื่อนไขการใช้ของบทนี้' },
    { label: 'ถามทวน 1 ข้อ (Quiz)', prompt: 'ถามทวนโจทย์แนว A-Level 1 ข้อพร้อมเฉลยทีหลัง' },
  ];
}

function formatMcqDrill(q: PracticeQuestion): string {
  const letters = ['A', 'B', 'C', 'D'];
  const choicesText = q.choices.map((c, idx) => `${letters[idx]}. ${c}`).join('\n');
  return (
    `**ลองทำโจทย์ทวน 1 ข้อ**${q.trapTag ? ` (${q.trapTag})` : ''}\n\n` +
    `${q.prompt}\n\n${choicesText}\n\n` +
    `พิมพ์ตอบ **A / B / C / D** (หรือพิมพ์ **เฉลย** เพื่อให้ผู้ช่วยอธิบายทีละขั้น)`
  );
}

function resolvePendingDrillReply(
  query: string,
  pending: PendingDrill
): AssistantTurnResult | null {
  const q = query.trim();
  const normalized = q.toLowerCase();

  if (pending.kind === 'mcq') {
    const letters = ['a', 'b', 'c', 'd'];
    const letterMatch = normalized.match(/^(?:ตอบ|ข้อ|answer)?\s*([a-d]|[1-4])(?:\b|\.|$)/i);
    const wantsReveal =
      normalized.includes('เฉลย') || normalized.includes('ไม่รู้') || normalized.includes('answer');

    if (!letterMatch && !wantsReveal) return null;

    const correctLetter = ['A', 'B', 'C', 'D'][pending.question.correctIndex] || 'A';
    const correctChoice = pending.question.choices[pending.question.correctIndex];

    if (wantsReveal) {
      return {
        replyText:
          `**เฉลย: ข้อ ${correctLetter}** — ${correctChoice}\n\n` +
          `${pending.question.explanation}`,
        modeLabel: 'Local A-Level Tutor',
        nextPendingDrill: null,
        suggestedActions: [
          { label: 'ขออีก 1 ข้อ', prompt: 'ถามทวนโจทย์แนว A-Level 1 ข้อพร้อมเฉลยทีหลัง' },
          { label: 'เช็กจุดหลอกบทนี้', prompt: 'บทนี้มีจุดหลอกข้อสอบ (Exam Traps) อะไรบ้างที่ต้องระวัง' },
        ],
      };
    }

    const token = letterMatch![1].toLowerCase();
    const pickedIdx = ['1', '2', '3', '4'].includes(token)
      ? Number(token) - 1
      : letters.indexOf(token);
    const isCorrect = pickedIdx === pending.question.correctIndex;

    return {
      replyText:
        (isCorrect
          ? `**ถูกต้องเลย!** ตอบ **${correctLetter}** (${correctChoice})\n\n`
          : `**เกือบแล้ว!** ที่ถูกคือ **${correctLetter}.** ${correctChoice}\n\n`) +
        `**เหตุผล & แนวคิด:**\n${pending.question.explanation}`,
      modeLabel: 'Local A-Level Tutor',
      nextPendingDrill: null,
      suggestedActions: [
        { label: 'ขอโจทย์ทวนเพิ่ม', prompt: 'ถามทวนโจทย์แนว A-Level 1 ข้อพร้อมเฉลยทีหลัง' },
        { label: 'อธิบายที่มาที่ไป', prompt: 'อธิบายที่มาที่ไป (First Principles) ของบทนี้แบบเข้าใจง่าย' },
      ],
    };
  }

  // Pending vocabulary challenge
  if (
    normalized.includes('เฉลย') ||
    normalized.includes('ไม่รู้') ||
    normalized.length >= 1
  ) {
    const card = pending.card;
    const hitMeaning =
      card.meaning.toLowerCase().includes(normalized) ||
      normalized.includes(card.word.toLowerCase()) ||
      card.synonyms.some((s) => s.toLowerCase() === normalized);
    const header = normalized.includes('เฉลย')
      ? `**เฉลยคำศัพท์: ${card.word}**`
      : hitMeaning
        ? `**เยี่ยมมาก!** จำความหมายของ **${card.word}** ได้แม่นเลย`
        : `**มาทวนคำว่า ${card.word} กันครับ:**`;

    return {
      replyText:
        `${header}\n` +
        `• **ความหมาย:** ${card.meaning}\n` +
        `• **Nuance & วิธีจำ:** ${card.nuance}\n` +
        (card.synonyms.length > 0 ? `• **Synonyms:** ${card.synonyms.join(', ')}\n` : '') +
        `• **ตัวอย่างในบริบท:** "${card.context}"`,
      modeLabel: 'Local A-Level Tutor',
      nextPendingDrill: null,
      suggestedActions: [
        { label: 'ติวศัพท์คำต่อไป', prompt: 'ถามทวนคำศัพท์อีก 1 คำ' },
        { label: 'ดูจุดอ่อนวันนี้', prompt: 'ช่วยวิเคราะห์จุดอ่อนและสิ่งที่ต้องทวนวันนี้' },
      ],
    };
  }

  return null;
}

export function answerWithLocalTutor(
  userQuery: string,
  snapshot: WorkspaceSnapshot,
  activeNodeId: string | null,
  pendingDrill: PendingDrill | null,
  seedCounter = 0
): AssistantTurnResult {
  const ctx = collectTopicContext(snapshot, activeNodeId);
  const q = userQuery.trim();
  const lower = q.toLowerCase();

  // 1) Check if student is answering an active mini-drill
  if (pendingDrill && !lower.includes('สรุปสูตร') && !lower.includes('จุดหลอก') && !lower.includes('ที่มา')) {
    const resolved = resolvePendingDrillReply(q, pendingDrill);
    if (resolved) return resolved;
  }

  const title = ctx.activeNode ? ctx.activeNode.title : 'ภาพรวม 5 วิชา A-Level';

  // 2) Quiz / Mini-drill request
  if (
    lower.includes('ถามทวน') ||
    lower.includes('quiz') ||
    lower.includes('โจทย์') ||
    lower.includes('ทดสอบ')
  ) {
    if (ctx.subject === 'english' || lower.includes('คำศัพท์')) {
      const learningCards = ctx.flashcards.filter((c) => c.status === 'still_learning');
      const pool = learningCards.length > 0 ? learningCards : ctx.flashcards;
      if (pool.length > 0) {
        const card = pool[seedCounter % pool.length];
        return {
          replyText:
            `**Active Recall Challenge (Vocabulary)**\n\n` +
            `คำว่า **"${card.word}"** แปลว่าอะไร และใช้ในอารมณ์/โทนไหน?\n` +
            (card.context ? `บริบทตัวอย่าง: "${card.context}"\n\n` : '\n') +
            `ลองพิมพ์ความหมายเป็นภาษาไทย หรือพิมพ์ **เฉลย** เพื่อดูรายละเอียด`,
          modeLabel: 'Local A-Level Tutor',
          nextPendingDrill: { kind: 'vocab', card },
          suggestedActions: [
            { label: 'ดูเฉลยคำนี้', prompt: 'เฉลย' },
            { label: 'ดูศัพท์ทั้งหมดในบทนี้', prompt: 'ติวคำศัพท์ในบทนี้ที่ยังไม่แม่น พร้อมวิธีจำ' },
          ],
        };
      }
    }

    if (ctx.questions.length > 0) {
      const picked = ctx.questions[seedCounter % ctx.questions.length];
      return {
        replyText: formatMcqDrill(picked),
        modeLabel: 'Local A-Level Tutor',
        nextPendingDrill: { kind: 'mcq', question: picked },
        suggestedActions: [
          { label: 'ตอบ A', prompt: 'A' },
          { label: 'ตอบ B', prompt: 'B' },
          { label: 'ตอบ C', prompt: 'C' },
          { label: 'ดูเฉลยเลย', prompt: 'เฉลย' },
        ],
      };
    }
  }

  // 3) Exam traps / mistakes / warnings
  if (
    lower.includes('จุดหลอก') ||
    lower.includes('exam trap') ||
    lower.includes('ระวัง') ||
    lower.includes('พลาดบ่อย')
  ) {
    const formulaTraps = ctx.formulas.flatMap((f) =>
      f.conditionsAndTraps.map((t) => `• **${f.title}:** ${t.condition} -> ระวัง: ${t.examTrap}`)
    );
    const questionTraps = ctx.questions
      .filter((qq) => qq.trapTag)
      .slice(0, 4)
      .map((qq) => `• **${qq.trapTag}:** ${qq.explanation}`);
    const unresolvedMistakes = ctx.mistakes
      .filter((m) => !m.resolved)
      .slice(0, 3)
      .map((m) => `• **[เคยพลาด]** ${m.prompt.slice(0, 90)} -> คำตอบถูก: ${m.correctAnswer}`);

    const sections: string[] = [`**จุดหลอกข้อสอบ (Exam Traps) — ${title}**\n`];
    if (unresolvedMistakes.length > 0) {
      sections.push(`**จากสมุดจดจุดพลาดของคุณ:**\n${unresolvedMistakes.join('\n')}\n`);
    }
    if (formulaTraps.length > 0) {
      sections.push(`**เงื่อนไขสูตรและกับดักสำคัญ:**\n${formulaTraps.slice(0, 5).join('\n')}\n`);
    }
    if (questionTraps.length > 0) {
      sections.push(`**แนวข้อสอบที่ออกหลอกบ่อย:**\n${questionTraps.join('\n')}`);
    }
    if (sections.length === 1 && ctx.summary?.takeaways.length) {
      sections.push(
        ctx.summary.takeaways
          .slice(0, 4)
          .map((t) => `• ${t.text}`)
          .join('\n')
      );
    }

    return {
      replyText: sections.join('\n'),
      modeLabel: 'Local A-Level Tutor',
      nextPendingDrill: null,
      suggestedActions: [
        { label: 'ถามทวน 1 ข้อ (Quiz)', prompt: 'ถามทวนโจทย์แนว A-Level 1 ข้อพร้อมเฉลยทีหลัง' },
        { label: 'สรุปสูตร & ตัวแปร', prompt: 'สรุปสูตรสำคัญ ตัวแปร และเงื่อนไขการใช้ของบทนี้' },
      ],
    };
  }

  // 4) Formula & First Principles breakdown
  if (lower.includes('สูตร') || lower.includes('formula') || lower.includes('ตัวแปร')) {
    if (ctx.formulas.length > 0) {
      const blocks = ctx.formulas.slice(0, 4).map((f) => {
        const vars = f.variables
          .map((v) => `  - $${v.symbol}$ = ${v.name}${v.unit ? ` (${v.unit})` : ''}`)
          .join('\n');
        const firstDeriv = f.derivationSteps[0]
          ? `  **ที่มา:** ${f.derivationSteps[0].step}`
          : '';
        return `**${f.title}**\n$$${f.latex}$$\n${vars}${firstDeriv ? `\n${firstDeriv}` : ''}`;
      });
      return {
        replyText: `**สูตรสำคัญในบท ${title}**\n\n${blocks.join('\n\n')}`,
        modeLabel: 'Local A-Level Tutor',
        nextPendingDrill: null,
        suggestedActions: [
          { label: 'เช็กจุดหลอกข้อสอบ', prompt: 'บทนี้มีจุดหลอกข้อสอบ (Exam Traps) อะไรบ้างที่ต้องระวัง' },
          { label: 'ถามทวน 1 ข้อ', prompt: 'ถามทวนโจทย์แนว A-Level 1 ข้อพร้อมเฉลยทีหลัง' },
        ],
      };
    }
  }

  // 5) Vocabulary drill / English chapter support
  if (lower.includes('ศัพท์') || lower.includes('vocab') || lower.includes('คำว่า')) {
    // Check if the user asked about a specific word anywhere in their vocabulary bank
    const allCards = snapshot.flashcards;
    const directWordMatch = allCards.find(
      (c) =>
        lower.includes(c.word.toLowerCase()) &&
        c.word.length >= 3 &&
        !/^(the|and|for|with|from)$/i.test(c.word)
    );
    if (directWordMatch) {
      return {
        replyText:
          `**เจาะลึกคำศัพท์: ${directWordMatch.word}**\n\n` +
          `• **ความหมาย:** ${directWordMatch.meaning}\n` +
          `• **Nuance & วิธีใช้:** ${directWordMatch.nuance}\n` +
          (directWordMatch.synonyms.length > 0
            ? `• **Synonyms:** ${directWordMatch.synonyms.join(', ')}\n`
            : '') +
          `• **ประโยคตัวอย่าง:** "${directWordMatch.context}"`,
        modeLabel: 'Local A-Level Tutor',
        nextPendingDrill: null,
        suggestedActions: [
          { label: 'ถามทวนคำศัพท์', prompt: 'ถามทวนคำศัพท์ 1 คำ' },
          { label: 'ติวศัพท์ที่ยังไม่แม่น', prompt: 'ติวคำศัพท์ในบทนี้ที่ยังไม่แม่น พร้อมวิธีจำ' },
        ],
      };
    }

    const learning = ctx.flashcards.filter((c) => c.status === 'still_learning');
    const pickList = (learning.length > 0 ? learning : ctx.flashcards).slice(0, 6);
    if (pickList.length > 0) {
      const lines = pickList.map(
        (c, i) =>
          `${i + 1}. **${c.word}** — ${c.meaning}${c.synonyms.length ? ` (คล้าย: ${c.synonyms.slice(0, 2).join(', ')})` : ''}\n   **จำง่ายๆ:** ${c.nuance}`
      );
      return {
        replyText:
          `**คำศัพท์แนะนำให้ทวนก่อน (${title})**\n\n` +
          `${lines.join('\n\n')}\n\n` +
          `กด **"ถามทวน 1 ข้อ"** เพื่อทดสอบตัวเองได้เลย!`,
        modeLabel: 'Local A-Level Tutor',
        nextPendingDrill: null,
        suggestedActions: [
          { label: 'ทดสอบศัพท์ 1 คำ', prompt: 'ถามทวนคำศัพท์ 1 คำ' },
          { label: 'ดูจุดอ่อนวันนี้', prompt: 'ช่วยวิเคราะห์จุดอ่อนและสิ่งที่ต้องทวนวันนี้' },
        ],
      };
    }
  }

  // 6) Weak spots & Daily Study Plan coaching
  if (lower.includes('จุดอ่อน') || lower.includes('วันนี้') || lower.includes('วางแผน') || lower.includes('ต้องทวน')) {
    const queue = buildDailyVocabQueue(
      snapshot.flashcards,
      snapshot.settings.dailyNewVocabLimit ?? 20
    );
    const unresolved = (snapshot.mistakes || []).filter((m) => !m.resolved);
    const studyingNodes = snapshot.nodes.filter((n) => n.kind !== 'hub' && n.mastery === 'reviewing');
    const examLines = (Object.keys(SUBJECT_METAS) as SubjectId[]).map((sid) => {
      const targetIso = snapshot.settings.examDates?.[sid] || DEFAULT_EXAM_DATES[sid];
      const days = getDaysUntilExam(targetIso);
      return `• **${SUBJECT_METAS[sid].name}:** เหลือเวลา ${days} วัน`;
    });

    return {
      replyText:
        `**แผนติวโฟกัสสำหรับวันนี้**\n\n` +
        `• **คิวคำศัพท์วันนี้:** ต้องทวน **${queue.todayQueue.length}** คำ (เลยกำหนด/ทวนซ้ำ ${queue.dueCards.length} + ศัพท์ใหม่วันนี้ ${queue.newSlice.length})\n` +
        `• **สมุดจดจุดพลาดที่ยังไม่แก้:** **${unresolved.length}** ข้อ${unresolved[0] ? ` (เช่น "${unresolved[0].prompt.slice(0, 65)}…")` : ''}\n` +
        `• **บทที่อยู่ระหว่างทวน (Reviewing):** ${studyingNodes.length} บท\n\n` +
        `**นับถอยหลังวันสอบ:**\n${examLines.join('\n')}`,
      modeLabel: 'Local A-Level Tutor',
      nextPendingDrill: null,
      suggestedActions: [
        { label: 'ถามทวน 1 ข้อ (Quiz)', prompt: 'ถามทวนโจทย์แนว A-Level 1 ข้อพร้อมเฉลยทีหลัง' },
        { label: 'เช็กจุดหลอกข้อสอบ', prompt: 'บทนี้มีจุดหลอกข้อสอบ (Exam Traps) อะไรบ้างที่ต้องระวัง' },
      ],
    };
  }

  // 7) First principles / Overview ("ที่มาที่ไป / สรุปภาพรวม") OR Smart Concept Search
  if (
    lower.includes('ที่มา') ||
    lower.includes('first principle') ||
    lower.includes('ภาพรวม') ||
    lower.includes('สรุป') ||
    lower.includes('เข้าใจง่าย')
  ) {
    if (ctx.summary) {
      const outlineLines = ctx.summary.subtopicOutline
        .slice(0, 5)
        .map((item, i) => `${i + 1}. **${item.title}** — ${item.summary}`)
        .join('\n');
      const flowText = ctx.summary.processFlows?.[0]
        ? `\n\n**ลำดับกลไก (${ctx.summary.processFlows[0].title}):**\n` +
          ctx.summary.processFlows[0].steps.map((s, i) => `${i + 1}) **${s.label}:** ${s.detail}`).join('\n')
        : '';
      const derivText =
        ctx.formulas[0]?.derivationSteps.length
          ? `\n\n**ที่มาที่ไปของสูตรหลัก (${ctx.formulas[0].title}):**\n` +
            ctx.formulas[0].derivationSteps
              .slice(0, 3)
              .map((d, i) => `${i + 1}. ${d.step}${d.latex ? ` ($${d.latex}$)` : ''}`)
              .join('\n')
          : '';

      return {
        replyText:
          `**ภาพรวม & ที่มาที่ไป — ${title}**\n\n` +
          `${ctx.summary.bigPicture}\n\n` +
          (outlineLines ? `**แกนสำคัญที่ต้องเชื่อมให้ได้:**\n${outlineLines}` : '') +
          flowText +
          derivText,
        modeLabel: 'Local A-Level Tutor',
        nextPendingDrill: null,
        suggestedActions: [
          { label: 'เช็กจุดหลอกข้อสอบ', prompt: 'บทนี้มีจุดหลอกข้อสอบ (Exam Traps) อะไรบ้างที่ต้องระวัง' },
          { label: 'ถามทวน 1 ข้อ (Quiz)', prompt: 'ถามทวนโจทย์แนว A-Level 1 ข้อพร้อมเฉลยทีหลัง' },
        ],
      };
    }
  }

  // 8) General keyword search across active subtopics, formulas, flashcards, and source notes
  const tokens = lower
    .split(/[\s,?!.;:"'()]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);

  if (tokens.length > 0) {
    const matchedCard = snapshot.flashcards.find((c) =>
      tokens.some((tok) => c.word.toLowerCase() === tok || (tok.length >= 4 && c.word.toLowerCase().includes(tok)))
    );
    if (matchedCard) {
      return {
        replyText:
          `**ข้อมูลคำศัพท์ "${matchedCard.word}"**\n\n` +
          `• **ความหมาย:** ${matchedCard.meaning}\n` +
          `• **Nuance:** ${matchedCard.nuance}\n` +
          (matchedCard.synonyms.length ? `• **Synonyms:** ${matchedCard.synonyms.join(', ')}\n` : '') +
          `• **ตัวอย่าง:** "${matchedCard.context}"`,
        modeLabel: 'Local A-Level Tutor',
        nextPendingDrill: null,
        suggestedActions: getDefaultQuickActions(ctx.activeNode).slice(0, 3),
      };
    }

    const matchedFormula = snapshot.formulas.find((f) =>
      tokens.some(
        (tok) =>
          f.title.toLowerCase().includes(tok) ||
          f.variables.some((v) => v.name.toLowerCase().includes(tok))
      )
    );
    if (matchedFormula) {
      const vars = matchedFormula.variables
        .map((v) => `• $${v.symbol}$ = ${v.name}${v.unit ? ` (${v.unit})` : ''}`)
        .join('\n');
      const deriv = matchedFormula.derivationSteps
        .slice(0, 3)
        .map((s, i) => `${i + 1}. ${s.step}`)
        .join('\n');
      return {
        replyText:
          `**${matchedFormula.title}**\n$$${matchedFormula.latex}$$\n\n` +
          `**ตัวแปร:**\n${vars}\n\n` +
          (deriv ? `**ที่มาที่ไป:**\n${deriv}` : ''),
        modeLabel: 'Local A-Level Tutor',
        nextPendingDrill: null,
        suggestedActions: getDefaultQuickActions(ctx.activeNode).slice(0, 3),
      };
    }

    const matchedLine = ctx.rawText
      .split('\n')
      .map((l) => l.trim())
      .find(
        (line) =>
          line.length > 15 &&
          !line.startsWith('[[fig:') &&
          tokens.some((tok) => line.toLowerCase().includes(tok))
      );
    if (matchedLine) {
      return {
        replyText:
          `**พบเนื้อหาที่เกี่ยวข้องในโน้ตบท ${title}:**\n\n` +
          `• ${matchedLine}\n\n` +
          (ctx.summary?.bigPicture ? `**ภาพรวมบทนี้:** ${ctx.summary.bigPicture}` : ''),
        modeLabel: 'Local A-Level Tutor',
        nextPendingDrill: null,
        suggestedActions: getDefaultQuickActions(ctx.activeNode).slice(0, 3),
      };
    }
  }

  // Fallback friendly coaching summary for current view
  return {
    replyText: ctx.summary
      ? `**ผู้ช่วยพร้อมติวบท "${title}" แล้วครับ!**\n\n` +
        `${ctx.summary.bigPicture}\n\n` +
        `ลองพิมพ์คำถามเฉพาะเจาะจง เช่น ชื่อสูตร ตัวแปร คำศัพท์ หรือเลือกปุ่มลัดด้านล่างได้เลย (และถ้าต้องการให้คุยถาม-ตอบอิสระลึกขึ้น สามารถใส่ **Gemini API Key** ได้ที่ปุ่มรูปกุญแจมุมขวาบนครับ)`
      : `**สวัสดี! ผู้ช่วยเรียน Synapse A-Level พร้อมช่วยติว 5 วิชา**\n\n` +
        `ตอนนี้คุณกำลังดูหน้าแผนผังหลัก — ลองคลิกเปิดบทเรียนไหนก็ได้ หรือถามเกี่ยวกับ **จุดอ่อนวันนี้**, **นับถอยหลังวันสอบ**, **ถามทวนโจทย์**, หรือ **ค้นหาคำศัพท์/สูตร** ได้เลยครับ!`,
    modeLabel: 'Local A-Level Tutor',
    nextPendingDrill: null,
    suggestedActions: getDefaultQuickActions(ctx.activeNode),
  };
}

export async function askStudyAssistant(params: {
  query: string;
  history: AssistantMessage[];
  snapshot: WorkspaceSnapshot;
  activeNodeId: string | null;
  pendingDrill: PendingDrill | null;
  seedCounter?: number;
}): Promise<AssistantTurnResult> {
  const { query, history, snapshot, activeNodeId, pendingDrill, seedCounter = 0 } = params;
  const apiKey = snapshot.settings.geminiApiKey?.trim();

  if (!apiKey) {
    return answerWithLocalTutor(query, snapshot, activeNodeId, pendingDrill, seedCounter);
  }

  const ctx = collectTopicContext(snapshot, activeNodeId);
  const subjectName = ctx.subject ? SUBJECT_METAS[ctx.subject].name : 'General A-Level (5 Subjects)';
  const formulaSnippet = ctx.formulas
    .slice(0, 4)
    .map((f) => `${f.title}: ${f.latex} | Traps: ${f.conditionsAndTraps.map((t) => t.examTrap).join('; ')}`)
    .join('\n');
  const mistakeSnippet = ctx.mistakes
    .filter((m) => !m.resolved)
    .slice(0, 3)
    .map((m) => `${m.prompt.slice(0, 80)} (Correct: ${m.correctAnswer})`)
    .join('\n');

  const systemPrompt =
    `You are an elite, encouraging Thai A-Level personal study tutor inside the "Synapse A-Level" iPad/Desktop app.\n` +
    `Active Subject: ${subjectName}\n` +
    `Active Topic: ${ctx.activeNode?.title || 'Knowledge Tree Overview'}\n` +
    `Summary Big Picture: ${ctx.summary?.bigPicture || 'N/A'}\n` +
    `Key Formulas:\n${formulaSnippet || 'None'}\n` +
    `Student Mistakes to coach:\n${mistakeSnippet || 'None logged yet'}\n` +
    `Excerpt of student notes:\n${ctx.rawText.slice(0, 1200)}\n\n` +
    `Instructions:\n` +
    `- Reply in clear, friendly Thai mixed with accurate English A-Level terms.\n` +
    `- Explain First Principles (ที่มาที่ไป) clearly rather than dry memorization.\n` +
    `- Format headings/emphasis with **bold**, use bullet symbol (•) and newlines, NEVER use # headings or code fences.\n` +
    `- Wrap all math/physics/chemistry equations cleanly in $...$ or $$...$$ so KaTeX renders them.`;

  const contents = [
    ...history.slice(-6).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    })),
    { role: 'user', parts: [{ text: query }] },
  ];

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: 0.55,
            maxOutputTokens: 900,
          },
        }),
      }
    );

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || '')
      .join('')
      .trim();

    if (!text) {
      throw new Error('Empty model response');
    }

    return {
      replyText: text,
      modeLabel: 'Gemini 2.5 Flash',
      nextPendingDrill: null,
      suggestedActions: getDefaultQuickActions(ctx.activeNode).slice(0, 3),
    };
  } catch {
    const localFallback = answerWithLocalTutor(
      query,
      snapshot,
      activeNodeId,
      pendingDrill,
      seedCounter
    );
    return {
      ...localFallback,
      replyText:
        `${localFallback.replyText}\n\n` +
        `(หมายเหตุ: เชื่อมต่อ Gemini API ไม่สำเร็จในขณะนี้ — ระบบสลับมาใช้ Offline Context Tutor จากเนื้อหาในเครื่องให้โดยอัตโนมัติครับ)`,
      modeLabel: 'Offline Context Tutor (Fallback)',
    };
  }
}
