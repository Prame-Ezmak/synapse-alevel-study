import { openDB, type IDBPDatabase } from 'idb';
import type { WorkspaceSnapshot } from '../types/study';
import { createInitialSeedSnapshot } from '../data/seedData';
import { computeCleanTreeLayout, hasTreeNodeOverlaps } from '../utils/treeLayout';
import { DEFAULT_EXAM_DATES } from '../services/spacedRepetition';
import {
  BIO_CURRICULUM_SOURCES,
  BIO_CURRICULUM_SUMMARIES,
  BIO_CURRICULUM_VISUALS,
  BIO_EXTRA_CHAPTER_NODES,
  BIO_LEGACY_SEED_TIMESTAMPS,
  BIO_SUBTOPIC_NODES,
} from '../data/biologyCurriculumSeed';
import {
  CHEM_CURRICULUM_FORMULAS,
  CHEM_CURRICULUM_SOURCES,
  CHEM_CURRICULUM_SUMMARIES,
  CHEM_CURRICULUM_VISUALS,
  CHEM_EXTRA_CHAPTER_NODES,
  CHEM_SUBTOPIC_NODES,
} from '../data/chemistryCurriculumSeed';
import {
  PHYS_CURRICULUM_FORMULAS,
  PHYS_CURRICULUM_SOURCES,
  PHYS_CURRICULUM_SUMMARIES,
  PHYS_CURRICULUM_VISUALS,
  PHYS_EXTRA_CHAPTER_NODES,
  PHYS_SUBTOPIC_NODES,
} from '../data/physicsCurriculumSeed';
import {
  MATH_CURRICULUM_FORMULAS,
  MATH_CURRICULUM_SOURCES,
  MATH_CURRICULUM_SUMMARIES,
  MATH_CURRICULUM_VISUALS,
  MATH_EXTRA_CHAPTER_NODES,
  MATH_SUBTOPIC_NODES,
} from '../data/mathCurriculumSeed';
import {
  P2033_CARD_CHAPTER_MAP,
  P2033_CHAPTER_NODES,
  P2033_CHAPTER_SOURCES,
  P2033_CHAPTER_SUMMARIES,
  P2033_CHAPTER_VISUALS,
  P2033_FLASHCARDS,
  P2033_NODE,
  P2033_PASSAGES_NODE,
  P2033_PASSAGES_SOURCE,
  P2033_PASSAGES_SUMMARY,
  P2033_PASSAGES_VISUAL,
  P2033_SOURCE,
  P2033_SUMMARY,
  P2033_VISUAL,
} from '../data/p2033Test2Seed';
import {
  UPSKILL_CHAPTER_NODE,
  UPSKILL_FLASHCARDS,
  UPSKILL_SOURCES,
  UPSKILL_SUBTOPIC_NODES,
  UPSKILL_SUMMARIES,
  UPSKILL_VISUALS,
} from '../data/upskillVocabSeed';

function mergeCuratedLessons(snapshot: WorkspaceSnapshot): {
  merged: WorkspaceSnapshot;
  changed: boolean;
} {
  const existingNodeIds = new Set(snapshot.nodes.map((n) => n.id));
  const existingCardIds = new Set(snapshot.flashcards.map((c) => c.id));
  const existingFormulaIds = new Set(snapshot.formulas.map((f) => f.id));

  let changed = false;
  let nodes = snapshot.nodes;
  let sources = snapshot.sources;
  let summaries = snapshot.summaries;
  let visuals = snapshot.visuals;
  let formulas = snapshot.formulas;
  let flashcards = snapshot.flashcards;
  let mistakes = snapshot.mistakes;
  let settings = snapshot.settings;

  if (!mistakes) {
    changed = true;
    mistakes = [];
  }
  if (!settings.examDates) {
    changed = true;
    settings = {
      ...settings,
      examDates: DEFAULT_EXAM_DATES,
      dailyNewVocabLimit: settings.dailyNewVocabLimit ?? 20,
    };
  }

  if (!existingNodeIds.has(P2033_NODE.id)) {
    changed = true;
    nodes = [...nodes, P2033_NODE];
    sources = { ...sources, [P2033_NODE.id]: P2033_SOURCE };
    summaries = { ...summaries, [P2033_NODE.id]: P2033_SUMMARY };
    visuals = { ...visuals, [P2033_NODE.id]: [P2033_VISUAL] };
  } else {
    // Non-destructively upgrade legacy flat P2033_NODE into chapter container + updated whatsNext links
    const currNode = nodes.find((n) => n.id === P2033_NODE.id);
    if (currNode && (currNode.kind !== P2033_NODE.kind || currNode.title === 'P2033 Test 2: High-Yield Vocab')) {
      changed = true;
      nodes = nodes.map((n) =>
        n.id === P2033_NODE.id
          ? { ...n, kind: P2033_NODE.kind, title: P2033_NODE.title, subtitle: P2033_NODE.subtitle }
          : n
      );
      summaries = { ...summaries, [P2033_NODE.id]: P2033_SUMMARY };
    }
  }

  for (const chNode of P2033_CHAPTER_NODES) {
    if (!existingNodeIds.has(chNode.id)) {
      changed = true;
      nodes = [...nodes, chNode];
      if (P2033_CHAPTER_SOURCES[chNode.id]) {
        sources = { ...sources, [chNode.id]: P2033_CHAPTER_SOURCES[chNode.id] };
      }
      if (P2033_CHAPTER_SUMMARIES[chNode.id]) {
        summaries = { ...summaries, [chNode.id]: P2033_CHAPTER_SUMMARIES[chNode.id] };
      }
      if (P2033_CHAPTER_VISUALS[chNode.id]) {
        visuals = { ...visuals, [chNode.id]: P2033_CHAPTER_VISUALS[chNode.id] };
      }
    }
  }

  if (!existingNodeIds.has(P2033_PASSAGES_NODE.id)) {
    changed = true;
    nodes = [...nodes, P2033_PASSAGES_NODE];
    sources = { ...sources, [P2033_PASSAGES_NODE.id]: P2033_PASSAGES_SOURCE };
    summaries = { ...summaries, [P2033_PASSAGES_NODE.id]: P2033_PASSAGES_SUMMARY };
    visuals = { ...visuals, [P2033_PASSAGES_NODE.id]: [P2033_PASSAGES_VISUAL] };
  }

  // Non-destructively assign existing flat fc-p2033-* cards into their respective Unit chapters
  let migratedCards = false;
  flashcards = flashcards.map((card) => {
    const targetChapter = P2033_CARD_CHAPTER_MAP[card.id];
    if (targetChapter && card.nodeId === P2033_NODE.id) {
      migratedCards = true;
      return { ...card, nodeId: targetChapter };
    }
    return card;
  });
  if (migratedCards) changed = true;

  const newCards = P2033_FLASHCARDS.filter((c) => !existingCardIds.has(c.id));
  if (newCards.length > 0) {
    changed = true;
    flashcards = [...newCards, ...flashcards];
  }

  // Non-destructively merge curated A-Level Biology chapters & diagrams
  for (const bioNode of [...BIO_EXTRA_CHAPTER_NODES, ...BIO_SUBTOPIC_NODES]) {
    if (!existingNodeIds.has(bioNode.id)) {
      changed = true;
      nodes = [...nodes, bioNode];
      existingNodeIds.add(bioNode.id);
    } else if (bioNode.id === 'bio-sub-nervous-endocrine') {
      const curr = nodes.find((n) => n.id === bioNode.id);
      if (curr && BIO_LEGACY_SEED_TIMESTAMPS.has(curr.updatedAt) && curr.title !== bioNode.title) {
        changed = true;
        nodes = nodes.map((n) =>
          n.id === bioNode.id ? { ...n, title: bioNode.title, subtitle: bioNode.subtitle, updatedAt: bioNode.updatedAt } : n
        );
      }
    }
  }
  for (const [nodeId, src] of Object.entries(BIO_CURRICULUM_SOURCES)) {
    const existing = sources[nodeId];
    if (!existing || BIO_LEGACY_SEED_TIMESTAMPS.has(existing.updatedAt)) {
      changed = true;
      sources = { ...sources, [nodeId]: src };
    }
  }
  for (const [nodeId, sum] of Object.entries(BIO_CURRICULUM_SUMMARIES)) {
    const existing = summaries[nodeId];
    if (!existing || BIO_LEGACY_SEED_TIMESTAMPS.has(existing.updatedAt)) {
      changed = true;
      summaries = { ...summaries, [nodeId]: sum };
    }
  }
  for (const [nodeId, visList] of Object.entries(BIO_CURRICULUM_VISUALS)) {
    const existing = visuals[nodeId];
    if (
      !existing ||
      existing.length === 0 ||
      (existing[0] && BIO_LEGACY_SEED_TIMESTAMPS.has(existing[0].updatedAt))
    ) {
      changed = true;
      visuals = { ...visuals, [nodeId]: visList };
    }
  }
  // Upgrade initial Xylem node with inline diagram if still at legacy seed baseline
  const seedSnap = createInitialSeedSnapshot();
  const xylemExistingSrc = sources['bio-sub-xylem'];
  if (xylemExistingSrc && xylemExistingSrc.updatedAt === 1766771000000 && !xylemExistingSrc.rawText.includes('[[fig:')) {
    changed = true;
    sources = { ...sources, 'bio-sub-xylem': seedSnap.sources['bio-sub-xylem'] };
    summaries = { ...summaries, 'bio-sub-xylem': seedSnap.summaries['bio-sub-xylem'] };
  }

  // Non-destructively merge A-Level Chemistry, Physics & Applied Math 1 curricula + First-Principles formulas
  const stemNodes = [
    ...CHEM_EXTRA_CHAPTER_NODES,
    ...CHEM_SUBTOPIC_NODES,
    ...PHYS_EXTRA_CHAPTER_NODES,
    ...PHYS_SUBTOPIC_NODES,
    ...MATH_EXTRA_CHAPTER_NODES,
    ...MATH_SUBTOPIC_NODES,
  ];
  for (const stemNode of stemNodes) {
    if (!existingNodeIds.has(stemNode.id)) {
      changed = true;
      nodes = [...nodes, stemNode];
      existingNodeIds.add(stemNode.id);
    }
  }

  // Re-parent legacy unedited phys-sub-circuits under phys-ch-em to prevent overlaps
  const legacyCircuits = nodes.find((n) => n.id === 'phys-sub-circuits');
  if (
    legacyCircuits &&
    legacyCircuits.parentId === 'subj-physics' &&
    legacyCircuits.x === 1170 &&
    legacyCircuits.y === 240
  ) {
    changed = true;
    nodes = nodes.map((n) =>
      n.id === 'phys-sub-circuits'
        ? { ...n, parentId: 'phys-ch-em', x: 1500, y: 415, order: 1 }
        : n
    );
  }

  const stemSources = {
    ...CHEM_CURRICULUM_SOURCES,
    ...PHYS_CURRICULUM_SOURCES,
    ...MATH_CURRICULUM_SOURCES,
  };
  const stemUpgradableIds = new Set(['chem-sub-calorimetry', 'phys-sub-inclined', 'math-sub-tangents']);
  for (const [nodeId, src] of Object.entries(stemSources)) {
    const existing = sources[nodeId];
    if (!existing) {
      changed = true;
      sources = { ...sources, [nodeId]: src };
    } else if (
      stemUpgradableIds.has(nodeId) &&
      existing.updatedAt === 1766718000000 &&
      !existing.rawText.includes('[[fig:')
    ) {
      changed = true;
      sources = {
        ...sources,
        [nodeId]: {
          ...src,
          highlights: existing.highlights.length > 0 ? existing.highlights : src.highlights,
        },
      };
    }
  }

  const stemSummaries = {
    ...CHEM_CURRICULUM_SUMMARIES,
    ...PHYS_CURRICULUM_SUMMARIES,
    ...MATH_CURRICULUM_SUMMARIES,
  };
  for (const [nodeId, sum] of Object.entries(stemSummaries)) {
    const existing = summaries[nodeId];
    const hasStaleDollarTakeaway =
      nodeId === 'math-sub-conics' &&
      Boolean(existing?.takeaways?.some((t) => t.id === 'tk-math-con-1' && t.text.includes('$a^2$')));
    if (!existing || hasStaleDollarTakeaway || (stemUpgradableIds.has(nodeId) && existing.updatedAt === 1766718000000)) {
      changed = true;
      summaries = { ...summaries, [nodeId]: sum };
    }
  }

  const stemVisuals = {
    ...CHEM_CURRICULUM_VISUALS,
    ...PHYS_CURRICULUM_VISUALS,
    ...MATH_CURRICULUM_VISUALS,
  };
  for (const [nodeId, visList] of Object.entries(stemVisuals)) {
    const existing = visuals[nodeId];
    if (!existing || existing.length === 0) {
      changed = true;
      visuals = { ...visuals, [nodeId]: visList };
    }
  }

  const newStemFormulas = [
    ...CHEM_CURRICULUM_FORMULAS,
    ...PHYS_CURRICULUM_FORMULAS,
    ...MATH_CURRICULUM_FORMULAS,
  ].filter((f) => !existingFormulaIds.has(f.id));
  if (newStemFormulas.length > 0) {
    changed = true;
    formulas = [...formulas, ...newStemFormulas];
  }

  // Non-destructively merge Upskill A-Level Eng | Test 1–5 (P'Nanni) separated by test & section
  for (const upNode of [UPSKILL_CHAPTER_NODE, ...UPSKILL_SUBTOPIC_NODES]) {
    if (!existingNodeIds.has(upNode.id)) {
      changed = true;
      nodes = [...nodes, upNode];
      existingNodeIds.add(upNode.id);
    }
  }
  for (const [nodeId, src] of Object.entries(UPSKILL_SOURCES)) {
    if (!sources[nodeId]) {
      changed = true;
      sources = { ...sources, [nodeId]: src };
    }
  }
  for (const [nodeId, sum] of Object.entries(UPSKILL_SUMMARIES)) {
    if (!summaries[nodeId]) {
      changed = true;
      summaries = { ...summaries, [nodeId]: sum };
    }
  }
  for (const [nodeId, visList] of Object.entries(UPSKILL_VISUALS)) {
    if (!visuals[nodeId] || visuals[nodeId].length === 0) {
      changed = true;
      visuals = { ...visuals, [nodeId]: visList };
    }
  }
  const newUpskillCards = UPSKILL_FLASHCARDS.filter((c) => !existingCardIds.has(c.id));
  if (newUpskillCards.length > 0) {
    changed = true;
    flashcards = [...flashcards, ...newUpskillCards];
  }

  // Upgrade legacy English-only seed cards (fc-eng-1..4) with bilingual TH+EN meanings
  const seedSnapForCards = createInitialSeedSnapshot();
  const baseCardMeaningMap = new Map(
    seedSnapForCards.flashcards
      .filter((c) => c.id.startsWith('fc-eng-'))
      .map((c) => [c.id, c.meaning])
  );
  let upgradedBaseCards = false;
  flashcards = flashcards.map((card) => {
    const upgradedMeaning = baseCardMeaningMap.get(card.id);
    if (upgradedMeaning && !/[\u0E00-\u0E7F]/.test(card.meaning)) {
      upgradedBaseCards = true;
      return { ...card, meaning: upgradedMeaning };
    }
    return card;
  });
  if (upgradedBaseCards) changed = true;

  // Automatically resolve any overlapping branches into a clean balanced Mindmap layout
  if (hasTreeNodeOverlaps(nodes, 12, 8)) {
    const cleanPositions = computeCleanTreeLayout(nodes);
    changed = true;
    nodes = nodes.map((n) => {
      const pos = cleanPositions[n.id];
      return pos ? { ...n, x: pos.x, y: pos.y } : n;
    });
  }

  if (!changed) return { merged: snapshot, changed: false };
  return {
    changed: true,
    merged: {
      ...snapshot,
      nodes,
      sources,
      summaries,
      visuals,
      formulas,
      flashcards,
      mistakes,
      settings,
    },
  };
}

const DB_NAME = 'synapse-alevel-db';
const DB_VERSION = 1;
const STORE_STATE = 'workspace';
const STORE_BLOBS = 'blobs';
const STATE_KEY = 'primary_snapshot_v1';
const LS_SETTINGS_KEY = 'synapse_alevel_settings_v1';

/**
 * Repository interface designed to support local IndexedDB persistence today
 * and drop-in Firebase Firestore + Cloud Storage adapters later.
 */
export interface StudyRepository {
  loadWorkspace(): Promise<WorkspaceSnapshot>;
  saveWorkspace(snapshot: WorkspaceSnapshot): Promise<void>;
  saveBlob(key: string, data: Blob | ArrayBuffer, mimeType?: string): Promise<void>;
  loadBlob(key: string): Promise<{ data: Blob | ArrayBuffer; mimeType?: string } | null>;
  deleteBlob(key: string): Promise<void>;
  resetToSeed(): Promise<WorkspaceSnapshot>;
}

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDB(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_STATE)) {
          db.createObjectStore(STORE_STATE);
        }
        if (!db.objectStoreNames.contains(STORE_BLOBS)) {
          db.createObjectStore(STORE_BLOBS);
        }
      },
    });
  }
  return dbPromise;
}

export const localStudyRepository: StudyRepository = {
  async loadWorkspace(): Promise<WorkspaceSnapshot> {
    try {
      const db = await getDB();
      const stored = (await db.get(STORE_STATE, STATE_KEY)) as WorkspaceSnapshot | undefined;
      if (stored && Array.isArray(stored.nodes) && stored.nodes.length > 0) {
        const { merged, changed } = mergeCuratedLessons(stored);
        if (changed) await this.saveWorkspace(merged);
        return merged;
      }
    } catch {
      // Fallback to localStorage if IndexedDB is restricted
      try {
        const raw = localStorage.getItem(STATE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as WorkspaceSnapshot;
          if (parsed && Array.isArray(parsed.nodes) && parsed.nodes.length > 0) {
            const { merged, changed } = mergeCuratedLessons(parsed);
            if (changed) await this.saveWorkspace(merged);
            return merged;
          }
        }
      } catch {
        // Ignore parse failure and use seed
      }
    }

    const seed = createInitialSeedSnapshot();
    await this.saveWorkspace(seed);
    return seed;
  },

  async saveWorkspace(snapshot: WorkspaceSnapshot): Promise<void> {
    try {
      localStorage.setItem(LS_SETTINGS_KEY, JSON.stringify(snapshot.settings));
    } catch {
      // Ignore quota errors on localStorage mirror
    }
    try {
      const db = await getDB();
      await db.put(STORE_STATE, snapshot, STATE_KEY);
    } catch {
      try {
        localStorage.setItem(STATE_KEY, JSON.stringify(snapshot));
      } catch {
        // Ignore quota errors
      }
    }
  },

  async saveBlob(key: string, data: Blob | ArrayBuffer, mimeType?: string): Promise<void> {
    const db = await getDB();
    await db.put(STORE_BLOBS, { data, mimeType, savedAt: Date.now() }, key);
  },

  async loadBlob(key: string): Promise<{ data: Blob | ArrayBuffer; mimeType?: string } | null> {
    try {
      const db = await getDB();
      const record = await db.get(STORE_BLOBS, key);
      if (!record) return null;
      return { data: record.data, mimeType: record.mimeType };
    } catch {
      return null;
    }
  },

  async deleteBlob(key: string): Promise<void> {
    try {
      const db = await getDB();
      await db.delete(STORE_BLOBS, key);
    } catch {
      // Ignore
    }
  },

  async resetToSeed(): Promise<WorkspaceSnapshot> {
    const seed = createInitialSeedSnapshot();
    try {
      const db = await getDB();
      await db.clear(STORE_BLOBS);
      await db.put(STORE_STATE, seed, STATE_KEY);
    } catch {
      // Ignore
    }
    return seed;
  },
};
