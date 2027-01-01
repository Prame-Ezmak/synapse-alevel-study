import type {
  SubjectId,
  SubjectMeta,
  StudyNode,
  WorkspaceSnapshot,
  NodeSourceMaterial,
  StructuredSummary,
  FormulaEntry,
  Flashcard,
  VisualAid,
} from '../types/study';
import {
  BIO_CURRICULUM_SOURCES,
  BIO_CURRICULUM_SUMMARIES,
  BIO_CURRICULUM_VISUALS,
  BIO_EXTRA_CHAPTER_NODES,
  BIO_SUBTOPIC_NODES,
} from './biologyCurriculumSeed';
import {
  CHEM_CURRICULUM_FORMULAS,
  CHEM_CURRICULUM_SOURCES,
  CHEM_CURRICULUM_SUMMARIES,
  CHEM_CURRICULUM_VISUALS,
  CHEM_EXTRA_CHAPTER_NODES,
  CHEM_SUBTOPIC_NODES,
} from './chemistryCurriculumSeed';
import {
  PHYS_CURRICULUM_FORMULAS,
  PHYS_CURRICULUM_SOURCES,
  PHYS_CURRICULUM_SUMMARIES,
  PHYS_CURRICULUM_VISUALS,
  PHYS_EXTRA_CHAPTER_NODES,
  PHYS_SUBTOPIC_NODES,
} from './physicsCurriculumSeed';
import {
  MATH_CURRICULUM_FORMULAS,
  MATH_CURRICULUM_SOURCES,
  MATH_CURRICULUM_SUMMARIES,
  MATH_CURRICULUM_VISUALS,
  MATH_EXTRA_CHAPTER_NODES,
  MATH_SUBTOPIC_NODES,
} from './mathCurriculumSeed';
import {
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
} from './p2033Test2Seed';
import {
  UPSKILL_CHAPTER_NODE,
  UPSKILL_FLASHCARDS,
  UPSKILL_SOURCES,
  UPSKILL_SUBTOPIC_NODES,
  UPSKILL_SUMMARIES,
  UPSKILL_VISUALS,
} from './upskillVocabSeed';
import { computeCleanTreeLayout } from '../utils/treeLayout';
import { DEFAULT_EXAM_DATES } from '../services/spacedRepetition';

export const SUBJECT_METAS: Record<SubjectId, SubjectMeta> = {
  biology: {
    id: 'biology',
    name: 'Biology',
    shortName: 'Bio',
    accentHex: '#10B981',
    accentSoft: 'rgba(16, 185, 129, 0.14)',
    modeTitle: 'โหมดภาพรวมและลำดับขั้น (Big-Picture & Hierarchy)',
    modeSubtitle: 'ผังลำดับกระบวนการ โครงสร้างเนื้อเยื่อ และตารางเปรียบเทียบเชิงระบบ',
    badgeText: 'ระบบและกลไกชีวิต',
  },
  chemistry: {
    id: 'chemistry',
    name: 'Chemistry',
    shortName: 'Chem',
    accentHex: '#F59E0B',
    accentSoft: 'rgba(245, 158, 11, 0.14)',
    modeTitle: 'คลังสูตรและแก่นที่มา (Formula Vault & First Principles)',
    modeSubtitle: 'พลังงานปฏิกิริยา สมดุลเคมี การพิสูจน์ที่มาสูตร และจุดหลอกข้อสอบ',
    badgeText: 'สมดุลและจลนพลศาสตร์',
  },
  physics: {
    id: 'physics',
    name: 'Physics',
    shortName: 'Phys',
    accentHex: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    modeTitle: 'คลังสูตรและแก่นที่มา (Formula Vault & First Principles)',
    modeSubtitle: 'นิยามหน่วย SI การแตกเวกเตอร์/พิสูจน์สูตร และเงื่อนไขขอบเขต',
    badgeText: 'กลศาสตร์และคลื่น',
  },
  math1: {
    id: 'math1',
    name: 'Applied Math 1',
    shortName: 'Math 1',
    accentHex: '#A78BFA',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    modeTitle: 'คลังสูตรและแก่นที่มา (Formula Vault & First Principles)',
    modeSubtitle: 'การพิสูจน์แคลคูลัส จลนศาสตร์ และข้อควรระวังเชิงพีชคณิต',
    badgeText: 'คณิตศาสตร์ประยุกต์',
  },
  english: {
    id: 'english',
    name: 'English',
    shortName: 'Eng',
    accentHex: '#FB7185',
    accentSoft: 'rgba(251, 113, 133, 0.14)',
    modeTitle: 'โหมดไฮไลต์คำศัพท์เป็นแฟลชการ์ด (Highlight-to-Flashcard)',
    modeSubtitle: 'วิเคราะห์บทความ ความหมายแฝง (Nuance) และทบทวนแบบ Spaced Repetition',
    badgeText: 'การอ่านและคลังศัพท์',
  },
};

export const SUBJECT_ORDER: SubjectId[] = [
  'biology',
  'chemistry',
  'physics',
  'math1',
  'english',
];

const NOW = 1766718000000;

export function createInitialSeedSnapshot(): WorkspaceSnapshot {
  const nodes: StudyNode[] = [
    // Root Hub
    {
      id: 'hub-root',
      parentId: null,
      subject: 'hub',
      kind: 'hub',
      title: 'A-Level Mastery Hub',
      subtitle: '5 วิชาหลัก • แผนผังความรู้และคลังโน้ต',
      mastery: 'reviewing',
      x: 0,
      y: 0,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },

    // 5 Subject Roots arranged radially around (0,0)
    {
      id: 'subj-biology',
      parentId: 'hub-root',
      subject: 'biology',
      kind: 'subject',
      title: 'Biology',
      subtitle: 'ภาพรวมระบบและลำดับขั้นสิ่งมีชีวิต',
      mastery: 'reviewing',
      x: -440,
      y: -310,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'subj-chemistry',
      parentId: 'hub-root',
      subject: 'chemistry',
      kind: 'subject',
      title: 'Chemistry',
      subtitle: 'พลังงานเคมี สมดุล และกลไกปฏิกิริยา',
      mastery: 'reviewing',
      x: 440,
      y: -310,
      collapsed: false,
      order: 1,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'subj-physics',
      parentId: 'hub-root',
      subject: 'physics',
      kind: 'subject',
      title: 'Physics',
      subtitle: 'กลศาสตร์ คลื่น ไฟฟ้า และสนาม',
      mastery: 'reviewing',
      x: 540,
      y: 110,
      collapsed: false,
      order: 2,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'subj-math1',
      parentId: 'hub-root',
      subject: 'math1',
      kind: 'subject',
      title: 'Applied Math 1',
      subtitle: 'แคลคูลัส และกลศาสตร์การเคลื่อนที่',
      mastery: 'mastered',
      x: 0,
      y: 410,
      collapsed: false,
      order: 3,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'subj-english',
      parentId: 'hub-root',
      subject: 'english',
      kind: 'subject',
      title: 'English',
      subtitle: 'วิเคราะห์บทความและคลังคำศัพท์เชิงลึก',
      mastery: 'reviewing',
      x: -540,
      y: 110,
      collapsed: false,
      order: 4,
      createdAt: NOW,
      updatedAt: NOW,
    },

    // BIOLOGY BRANCH
    {
      id: 'bio-ch-transport',
      parentId: 'subj-biology',
      subject: 'biology',
      kind: 'chapter',
      title: 'Plant Tissues & Transport',
      subtitle: 'เนื้อเยื่อพืชและการลำเลียงจากรากสู่ใบ',
      mastery: 'mastered',
      x: -760,
      y: -470,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'bio-sub-xylem',
      parentId: 'bio-ch-transport',
      subject: 'biology',
      kind: 'subtopic',
      title: 'Xylem & Cohesion-Tension',
      subtitle: 'ทางเดิน Apoplast, Symplast และแรงดึงคายน้ำ',
      mastery: 'mastered',
      x: -1070,
      y: -570,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'bio-sub-phloem',
      parentId: 'bio-ch-transport',
      subject: 'biology',
      kind: 'subtopic',
      title: 'Phloem Mass Flow',
      subtitle: 'การลำเลียงอาหาร (Source-to-Sink Active Loading)',
      mastery: 'reviewing',
      x: -1070,
      y: -410,
      collapsed: false,
      order: 1,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'bio-ch-photosynth',
      parentId: 'subj-biology',
      subject: 'biology',
      kind: 'chapter',
      title: 'Photosynthesis & Energy',
      subtitle: 'โครงสร้างคลอโรพลาสต์และการสังเคราะห์แสง',
      mastery: 'reviewing',
      x: -760,
      y: -250,
      collapsed: false,
      order: 1,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'bio-sub-light',
      parentId: 'bio-ch-photosynth',
      subject: 'biology',
      kind: 'subtopic',
      title: 'Light-Dependent Reaction',
      subtitle: 'ปฏิกิริยาใช้แสง Photophosphorylation และ Chemiosmosis',
      mastery: 'not_started',
      x: -1070,
      y: -240,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },
    ...BIO_EXTRA_CHAPTER_NODES,
    ...BIO_SUBTOPIC_NODES,

    // CHEMISTRY BRANCH
    {
      id: 'chem-ch-energetics',
      parentId: 'subj-chemistry',
      subject: 'chemistry',
      kind: 'chapter',
      title: 'Chemical Energetics',
      subtitle: 'วัฏจักรเอนทาลปีและกฎของเฮสส์ (Hess’s Law)',
      mastery: 'mastered',
      x: 760,
      y: -470,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'chem-sub-calorimetry',
      parentId: 'chem-ch-energetics',
      subject: 'chemistry',
      kind: 'subtopic',
      title: 'Enthalpy & Calorimetry',
      subtitle: 'แคลอรีเมตรี: q = mcΔT และการคำนวณ ΔH',
      mastery: 'mastered',
      x: 1070,
      y: -530,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'chem-ch-kinetics',
      parentId: 'subj-chemistry',
      subject: 'chemistry',
      kind: 'chapter',
      title: 'Reaction Kinetics',
      subtitle: 'กราฟ Boltzmann และตัวเร่งปฏิกิริยา',
      mastery: 'reviewing',
      x: 760,
      y: -250,
      collapsed: false,
      order: 1,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'chem-sub-arrhenius',
      parentId: 'chem-ch-kinetics',
      subject: 'chemistry',
      kind: 'subtopic',
      title: 'Activation Energy & Rate Laws',
      subtitle: 'ทฤษฎีการชน พลังงานกระตุ้น Ea และกฎอัตรา',
      mastery: 'reviewing',
      x: 1070,
      y: -250,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },

    // PHYSICS BRANCH
    {
      id: 'phys-ch-mechanics',
      parentId: 'subj-physics',
      subject: 'physics',
      kind: 'chapter',
      title: 'Dynamics & Forces',
      subtitle: 'แผนภาพวัตถุอิสระ แรง และโมเมนตัม',
      mastery: 'reviewing',
      x: 860,
      y: 40,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'phys-sub-inclined',
      parentId: 'phys-ch-mechanics',
      subject: 'physics',
      kind: 'subtopic',
      title: 'Inclined Planes & Projectiles',
      subtitle: 'การแตกแรงบนพื้นเอียงและวิถีโพรเจกไทล์ (SUVAT)',
      mastery: 'reviewing',
      x: 1170,
      y: -10,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'phys-ch-waves',
      parentId: 'subj-physics',
      subject: 'physics',
      kind: 'chapter',
      title: 'Waves & Superposition',
      subtitle: 'คลื่นนิ่ง การแทรกสอด และการเลี้ยวเบน',
      mastery: 'not_started',
      x: 860,
      y: 240,
      collapsed: false,
      order: 1,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'phys-sub-circuits',
      parentId: 'phys-ch-em',
      subject: 'physics',
      kind: 'subtopic',
      title: 'DC Circuits & Potential Dividers',
      subtitle: 'แรงเคลื่อนไฟฟ้า EMF ความต้านทานภายใน และกฎ Kirchhoff',
      mastery: 'not_started',
      x: 1500,
      y: 415,
      collapsed: false,
      order: 1,
      createdAt: NOW,
      updatedAt: NOW,
    },

    // APPLIED MATH 1 BRANCH
    {
      id: 'math-ch-calculus',
      parentId: 'subj-math1',
      subject: 'math1',
      kind: 'chapter',
      title: 'Differentiation & Integration',
      subtitle: 'ความชัน จุดวิกฤต และการอินทิเกรตหาพื้นที่',
      mastery: 'mastered',
      x: -240,
      y: 660,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'math-sub-tangents',
      parentId: 'math-ch-calculus',
      subject: 'math1',
      kind: 'subtopic',
      title: 'Tangents, Normals & Optimisation',
      subtitle: 'อนุพันธ์จากนิยาม First Principles และทดสอบ d²y/dx²',
      mastery: 'mastered',
      x: -380,
      y: 860,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'math-ch-kinematics',
      parentId: 'subj-math1',
      subject: 'math1',
      kind: 'chapter',
      title: 'Kinematics & Vectors',
      subtitle: 'กราฟความเร็ว-เวลา และเวกเตอร์แรง 2 มิติ',
      mastery: 'reviewing',
      x: 240,
      y: 660,
      collapsed: false,
      order: 1,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'math-sub-suvat',
      parentId: 'math-ch-kinematics',
      subject: 'math1',
      kind: 'subtopic',
      title: 'Constant Acceleration & Pulleys',
      subtitle: 'กฎข้อ 2 ของนิวตันกับระบบมวลติดรอก',
      mastery: 'reviewing',
      x: 380,
      y: 860,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },

    // ENGLISH BRANCH
    {
      id: 'eng-ch-rhetoric',
      parentId: 'subj-english',
      subject: 'english',
      kind: 'chapter',
      title: 'Rhetorical & Prose Analysis',
      subtitle: 'วิเคราะห์โทนเสียง การเลือกใช้คำ และกลวิธีโน้มน้าว',
      mastery: 'reviewing',
      x: -860,
      y: 40,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'eng-sub-passage',
      parentId: 'eng-ch-rhetoric',
      subject: 'english',
      kind: 'subtopic',
      title: 'Close Reading: Urban Solitude',
      subtitle: 'ฝึกอ่านเชิงลึกและไฮไลต์คำศัพท์เป็นแฟลชการ์ด',
      mastery: 'reviewing',
      x: -1170,
      y: 20,
      collapsed: false,
      order: 0,
      createdAt: NOW,
      updatedAt: NOW,
    },
    {
      id: 'eng-ch-vocab',
      parentId: 'subj-english',
      subject: 'english',
      kind: 'chapter',
      title: 'Academic & Literary Lexicon',
      subtitle: 'คลังศัพท์เชิงวิชาการ ระดับภาษา และความแม่นยำในการเขียน',
      mastery: 'not_started',
      x: -860,
      y: 250,
      collapsed: false,
      order: 1,
      createdAt: NOW,
      updatedAt: NOW,
    },
    P2033_NODE,
    ...P2033_CHAPTER_NODES,
    P2033_PASSAGES_NODE,
    UPSKILL_CHAPTER_NODE,
    ...UPSKILL_SUBTOPIC_NODES,
    ...CHEM_EXTRA_CHAPTER_NODES,
    ...CHEM_SUBTOPIC_NODES,
    ...PHYS_EXTRA_CHAPTER_NODES,
    ...PHYS_SUBTOPIC_NODES,
    ...MATH_EXTRA_CHAPTER_NODES,
    ...MATH_SUBTOPIC_NODES,
  ];

  const cleanPositions = computeCleanTreeLayout(nodes);
  for (const n of nodes) {
    const pos = cleanPositions[n.id];
    if (pos) {
      n.x = pos.x;
      n.y = pos.y;
    }
  }

  const sources: Record<string, NodeSourceMaterial> = {
    'bio-sub-xylem': {
      nodeId: 'bio-sub-xylem',
      sourceType: 'text',
      rawText: `ลำดับขั้นการลำเลียงน้ำในพืช: เนื้อเยื่อราก (Root Tissues) → ท่อไซเลม (Xylem Vessels) → แรงดึงจากการคายน้ำ (Transpiration Stream)

1. การดูดน้ำเข้าสู่รากและการเคลื่อนที่ผ่านชั้นคอร์เทกซ์ (Cortex)
น้ำจากดินเข้าสู่เซลล์ขนราก (root hair cells) ด้วยกระบวนการออสโมซิส (osmosis) ตามความแตกต่างของค่าชลศักย์ (water potential, ψ) จากนั้นจะเคลื่อนที่ข้ามชั้น cortex เข้าหาแกนท่อลำเลียงผ่าน 2 เส้นทางหลัก:
• Apoplast pathway: เคลื่อนที่อย่างรวดเร็วผ่านผนังเซลล์เซลลูโลส (cellulose cell walls) และช่องว่างระหว่างเซลล์ โดยไม่ผ่านเยื่อหุ้มเซลล์
• Symplast pathway: เคลื่อนที่ผ่านไซโทพลาซึมจากเซลล์หนึ่งไปยังอีกเซลล์หนึ่งทางช่องพลาสโมเดสมาตา (plasmodesmata)

2. จุดคัดกรองที่ชั้น Endodermis และแถบ Casparian Strip
เมื่อน้ำเดินทางมาถึงชั้น endodermis แถบ Casparian strip ปิดกั้นทางเดินน้ำแบบ apoplast เพราะมีสารซูเบอริน (suberin) ที่กันน้ำแทรกอยู่ในผนังเซลล์ ทำให้น้ำและไอออนแร่ธาตุทั้งหมดถูกบังคับให้ต้องข้ามเยื่อหุ้มเซลล์แบบเลือกผ่าน (selectively permeable plasma membrane) เข้าสู่ทางเดิน symplast เพื่อให้รากควบคุมชนิดและปริมาณแร่ธาตุก่อนเข้าสู่ไซเลมได้

[[fig:svg/bio-casparian|รูปที่ 5.1: แถบ Casparian Strip ปิดกั้นทางเดินน้ำ Apoplast ที่ Endodermis บังคับให้เข้า Symplast ก่อนขึ้นท่อ Xylem]]

3. กลไกแรงดึงจากการคายน้ำ (Cohesion-Tension Mechanism)
เมื่อเข้าสู่ท่อ xylem ซึ่งเป็นเซลล์ที่ตายแล้ว กลวง ไม่มีไซโทพลาซึมและผนังหัวท้าย และมีสารลิกนิน (lignin) เสริมความแข็งแรง น้ำจะถูกลำเลียงขึ้นสู่ยอดด้วยกลไก cohesion-tension: การระเหยของไอน้ำจากผนังเซลล์ spongy mesophyll ออกทางปากใบ (stomata) ทำให้ชลศักย์ในใบลดต่ำลง เกิดแรงดันไฮโดรสแตติกเป็นลบ (tension) คอยดึงเสาน้ำต่อเนื่องขึ้นด้านบน อาศัยแรงโคฮีชันระหว่างโมเลกุลน้ำ (hydrogen-bond cohesion) และแรงแอดฮีชันกับผนังลิกนิน/เซลลูโลส

4. เปรียบเทียบ Xylem กับ Phloem (ตารางสรุปสำคัญในข้อสอบ)
• Xylem: ลำเลียงน้ำและแร่ธาตุทิศทางเดียวจากรากขึ้นสู่ยอด ผ่านเซลล์ที่ตายแล้วและกลวง (vessel elements) เสริมผนังด้วยลิกนิน ใช้กลไกแรงดึงจากการคายน้ำแบบไม่ใช้ ATP (passive)
• Phloem: ลำเลียงสารอาหารอินทรีย์ (เช่น ซูโครสและกรดอะมิโน) แบบสองทิศทาง (bidirectional) จากแหล่งสร้าง (source) ไปยังแหล่งรับ (sink) ผ่าน sieve tube elements ที่ยังมีชีวิต โดยมี companion cells ที่มีไมโทคอนเดรียหนาแน่นคอยช่วยสร้าง ATP ให้`,
      highlights: [
        {
          id: 'hl-bio-1',
          text: 'แถบ Casparian strip ปิดกั้นทางเดินน้ำแบบ apoplast',
          color: 'emerald',
          createdAt: NOW,
        },
        {
          id: 'hl-bio-2',
          text: 'แรงโคฮีชันระหว่างโมเลกุลน้ำ (hydrogen-bond cohesion) และแรงแอดฮีชันกับผนังลิกนิน/เซลลูโลส',
          color: 'amber',
          createdAt: NOW,
        },
      ],
      tickedVocabLines: [],
      updatedAt: NOW,
    },
    'phys-sub-inclined': {
      nodeId: 'phys-sub-inclined',
      sourceType: 'text',
      rawText: `พื้นเอียง การแตกแรง และวิถีโพรเจกไทล์ (Inclined Planes & Projectile Motion)

เมื่อวางวัตถุมวล m บนพื้นเอียงทำมุม θ กับแนวระดับ ให้แตกแรงโน้มถ่วง W = mg ออกเป็น 2 แนวตั้งฉากกัน:
• แนวขนานพื้นเอียง (ทิศลงตามความลาด): mg sin θ
• แนวตั้งฉากกับพื้นเอียง: mg cos θ

แรงปฏิกิริยาตั้งฉาก R จะสมดุลกับแรงตั้งฉากพื้นเอียง (R = mg cos θ เมื่อไม่มีความเร่งในแนวตั้งฉากพื้นเอียง) และหากมีแรงเสียดทานต้านการเคลื่อนที่ จะคำนวณได้จาก F_max = μR

สำหรับการเคลื่อนที่แบบโพรเจกไทล์ที่ยิงด้วยความเร็วต้น u ทำมุม θ เหนือแนวระดับภายใต้ความเร่งโน้มถ่วงคงที่ g (ไม่คิดแรงต้านอากาศ):
• ความเร็วแนวราบคงที่: v_x = u cos θ
• แนวดิ่งเคลื่อนที่ด้วยความเร่งลงคงที่ a_y = -g: v_y = u sin θ - gt
• การกระจัดแนวดิ่ง: y = u t sin θ - 1/2 g t^2`,
      highlights: [
        {
          id: 'hl-phys-1',
          text: 'ความเร็วแนวราบคงที่: v_x = u cos θ',
          color: 'sky',
          createdAt: NOW,
        },
      ],
      tickedVocabLines: [],
      updatedAt: NOW,
    },
    'chem-sub-calorimetry': {
      nodeId: 'chem-sub-calorimetry',
      sourceType: 'text',
      rawText: `การเปลี่ยนแปลงเอนทาลปีและแคลอรีเมตรีของสารละลาย (Enthalpy & Solution Calorimetry)

การเปลี่ยนแปลงเอนทาลปีมาตรฐาน (ΔH°) วัดภายใต้สภาวะมาตรฐานคือ อุณหภูมิ 298 K (25 °C) ความดัน 100 kPa และความเข้มข้นสารละลาย 1.0 mol dm⁻³

ในการทดลองแคลอรีเมตรี (เช่น ปฏิกิริยาสะเทิน หรือการเผาไหม้) พลังงานความร้อนที่ถ่ายโอนให้แก่น้ำหรือสารละลายหาได้จาก q = m c ΔT โดย m คือมวลของน้ำหรือมวลรวมของสารละลายที่ได้รับความร้อน (มักถือว่าความหนาแน่นน้ำ/สารละลายเจือจาง = 1.00 g cm⁻³) c คือความจุความร้อนจำเพาะของน้ำ (4.18 J g⁻¹ K⁻¹) และ ΔT คืออุณหภูมิที่เปลี่ยนแปลง

เมื่อต้องการหา ΔH ต่อโมลในหน่วย kJ mol⁻¹ ให้นำ q มาแปลงเป็น kJ (หารด้วย 1000) แล้วหารด้วยจำนวนโมล n ของสารกำหนดปริมาณ (limiting reactant) พร้อมใส่เครื่องหมายลบ (−) หากอุณหภูมิสูงขึ้น (ปฏิกิริยาคายความร้อน, exothermic)`,
      highlights: [
        {
          id: 'hl-chem-1',
          text: 'limiting reactant',
          color: 'amber',
          createdAt: NOW,
        },
      ],
      tickedVocabLines: [],
      updatedAt: NOW,
    },
    'math-sub-tangents': {
      nodeId: 'math-sub-tangents',
      sourceType: 'text',
      rawText: `การหาอนุพันธ์จากนิยาม เส้นสัมผัส และเส้นตั้งฉาก (First Principles, Tangents & Normals)

ความชันของเส้นโค้ง y = f(x) ที่จุด P(x, f(x)) นิยามจากลิมิตของความชันเส้นตัด (chord) เมื่อระยะห่างแนวนอน h เข้าใกล้ศูนย์:
f'(x) = lim(h->0) [f(x + h) - f(x)] / h

ที่จุด (x₁, y₁) บนเส้นโค้ง เส้นสัมผัส (tangent) มีความชัน m_T = f'(x₁) ส่วนเส้นตั้งฉาก (normal) จะตั้งฉากกับเส้นสัมผัส จึงมีความชัน m_N = -1 / f'(x₁) (เมื่อ f'(x₁) ≠ 0)

จุดวิกฤตหรือจุดคงตัว (stationary points) เกิดขึ้นเมื่อ dy/dx = 0 การจำแนกลักษณะจุดให้ทดสอบด้วยอนุพันธ์อันดับสอง d²y/dx²: ถ้า d²y/dx² > 0 จะเป็นจุดต่ำสุดสัมพัทธ์, ถ้า d²y/dx² < 0 จะเป็นจุดสูงสุดสัมพัทธ์ และถ้า d²y/dx² = 0 ต้องตรวจสอบเครื่องหมายของ dy/dx ก่อนและหลังจุดนั้นเสมอ`,
      highlights: [],
      tickedVocabLines: [],
      updatedAt: NOW,
    },
    'eng-sub-passage': {
      nodeId: 'eng-sub-passage',
      sourceType: 'text',
      rawText: `บทความฝึกอ่านวิเคราะห์เชิงลึก (Close Reading) — "The Architecture of Urban Solitude"

At dusk, the glass-walled atrium becomes an amphitheatre of quiet alienation. Commuters move with brisk, perfunctory courtesy, their eyes fixed on glowing rectangles rather than the ephemeral amber light spilling across the limestone concourse. Though physically juxtaposed in dense proximity, the crowd exudes an unmistakable detachment—a paradoxical intimacy of strangers.

Yet beneath this veneer of stoic reserve lies a latent yearning for connection. A single unscripted smile or candid remark can fracture the ubiquitous silence, revealing how precarious our carefully curated indifference truly is.

รายการคำศัพท์สำคัญจากบทความ (Key Vocab Checklist — คลิกขวาหรือไฮไลต์เพื่อสร้างการ์ดทวนศัพท์):
- perfunctory (adj): ทำพอเป็นพิธี / ทำแบบขอไปที (carried out with minimum effort or reflection)
- ephemeral (adj): ชั่วคราว / แสนสั้นไม่จีรัง (lasting for a very short time)
- juxtaposed (verb): วางเคียงคู่กันเพื่อเปรียบต่าง (placed side by side for contrasting effect)
- ubiquitous (adj): มีอยู่ทั่วไปทุกหนทุกแห่ง (present, appearing, or found everywhere)
- precarious (adj): ไม่มั่นคง / ล่อแหลมเปราะบาง (not securely held; dangerously likely to fall or collapse)`,
      highlights: [
        {
          id: 'hl-eng-1',
          text: 'ephemeral',
          color: 'rose',
          createdAt: NOW,
        },
        {
          id: 'hl-eng-2',
          text: 'perfunctory',
          color: 'amber',
          createdAt: NOW,
        },
      ],
      tickedVocabLines: ['ephemeral', 'perfunctory'],
      updatedAt: NOW,
    },
    ...BIO_CURRICULUM_SOURCES,
    ...CHEM_CURRICULUM_SOURCES,
    ...PHYS_CURRICULUM_SOURCES,
    ...MATH_CURRICULUM_SOURCES,
    [P2033_NODE.id]: P2033_SOURCE,
    ...P2033_CHAPTER_SOURCES,
    [P2033_PASSAGES_NODE.id]: P2033_PASSAGES_SOURCE,
    ...UPSKILL_SOURCES,
  };

  const summaries: Record<string, StructuredSummary> = {
    'bio-sub-xylem': {
      nodeId: 'bio-sub-xylem',
      bigPicture:
        'การลำเลียงน้ำในพืชมีท่อลำเลียงเชื่อมโยงตั้งแต่การดูดซึมแบบออสโมซิสที่รากไปจนถึงการคายน้ำที่ใบอย่างต่อเนื่อง: น้ำเคลื่อนผ่านชั้นคอร์เทกซ์ (ทั้งทาง Apoplast และ Symplast) แล้วถูกคัดกรองที่แถบ Casparian strip ก่อนถูกลำเลียงขึ้นท่อไซเลม (Xylem) ที่ตายแล้วด้วยกลไกแรงดึงโคฮีชัน (Cohesion-Tension)',
      subtopicOutline: [
        {
          id: 'out-bio-1',
          title: '1. เส้นทางลำเลียงในชั้นคอร์เทกซ์ราก (Root Cortex Pathways)',
          summary: 'Apoplast เคลื่อนที่เร็วผ่านผนังเซลล์และช่องว่างระหว่างเซลล์ ส่วน Symplast ผ่านไซโทพลาซึมทาง Plasmodesmata',
        },
        {
          id: 'out-bio-2',
          title: '2. ชั้น Endodermis และแถบ Casparian Strip',
          summary: 'แถบซูเบอริน (Suberin) กันน้ำปิดกั้น Apoplast บังคับให้น้ำและแร่ธาตุผ่านเยื่อหุ้มเซลล์เข้า Symplast เพื่อคัดกรองไอออน',
          figureKey: 'svg/bio-casparian',
          figureCaption: 'Apoplast (ผ่านผนังเซลล์) vs Symplast (เข้าไซโทพลาซึมที่แถบ Casparian)',
        },
        {
          id: 'out-bio-3',
          title: '3. แรงดึงจากการคายน้ำและโคฮีชัน (Cohesion-Tension Ascent)',
          summary: 'การคายน้ำทางปากใบสร้างแรงดันลบ (Tension) ดึงสายน้ำที่มีพันธะไฮโดรเจนยึดเหนี่ยวกัน (Cohesion) ขึ้นตามท่อ Xylem',
        },
      ],
      whatsNext: [
        {
          id: 'next-bio-1',
          label: 'Phloem Mass Flow',
          targetNodeId: 'bio-sub-phloem',
          rationale: 'เปรียบเทียบแรงดึง Passive ของ Xylem กับการลำเลียงซูโครสแบบใช้พลังงาน (Active ATP Loading) ใน Phloem',
        },
        {
          id: 'next-bio-2',
          label: 'Light-Dependent Reaction',
          targetNodeId: 'bio-sub-light',
          rationale: 'ดูต่อว่าน้ำที่ส่งขึ้นมาถึงเนื้อเยื่อใบถูกใช้แยกเป็นอิเล็กตรอนในปฏิกิริยา Photolysis อย่างไร',
        },
      ],
      takeaways: [
        {
          id: 'tk-bio-1',
          text: 'แถบ Casparian strip ปิดกั้นทางเดิน Apoplast ที่ชั้น Endodermis ทำให้พืชคัดกรองและควบคุมการดูดแร่ธาตุแบบ Active Transport ได้',
          pinned: true,
        },
        {
          id: 'tk-bio-2',
          text: 'แรงดึงจากการคายน้ำอาศัย 3 ปัจจัยร่วมกัน: Tension (แรงดันลบจากปากใบ), Cohesion (พันธะ H ระหว่างน้ำ) และ Adhesion (แรงยึดเกาะกับผนังลิกนิน)',
          pinned: true,
        },
        {
          id: 'tk-bio-3',
          text: 'ท่อ Xylem เป็นเซลล์ตายที่กลวงและไม่มีผนังกั้นหัวท้าย เพื่อลดแรงเสียดทานและให้สายน้ำไหลต่อเนื่อง',
          pinned: false,
        },
      ],
      processFlows: [
        {
          id: 'pf-bio-1',
          title: 'ลำดับขั้นตอนการลำเลียงน้ำจากรากสู่ใบ (Root-to-Leaf Pathway)',
          steps: [
            {
              id: 'pfs-1',
              label: 'ออสโมซิสเข้าขนราก (Root Hair)',
              detail: 'น้ำเข้าเซลล์ขนรากตามชลศักย์ (ψ gradient) ส่วนแร่ธาตุถูกสูบเข้าแบบ Active Transport',
            },
            {
              id: 'pfs-2',
              label: 'ผ่านชั้น Cortex (Apoplast + Symplast)',
              detail: 'เดินทางผ่านผนังเซลล์ (Apoplast) หรือไซโทพลาซึมผ่าน Plasmodesmata (Symplast)',
            },
            {
              id: 'pfs-3',
              label: 'จุดตรวจที่แถบ Casparian Strip',
              detail: 'สาร Suberin บังคับให้น้ำทุกส่วนต้องข้ามเยื่อหุ้มเซลล์เข้าไซโทพลาซึมของชั้น Endodermis',
            },
            {
              id: 'pfs-4',
              label: 'ไต่ขึ้นท่อ Xylem (Cohesion-Tension)',
              detail: 'แรงตึงจากการคายน้ำดึงสายน้ำที่เชื่อมด้วยพันธะไฮโดรเจนขึ้นตามท่อลิกนินอย่างต่อเนื่อง',
            },
            {
              id: 'pfs-5',
              label: 'ระเหยที่ใบและออกทางปากใบ (Stomata)',
              detail: 'น้ำระเหยจากผนังเซลล์ Spongy Mesophyll แล้วแพร่สู่บรรยากาศผ่านปากใบ',
            },
          ],
        },
      ],
      comparisonTables: [
        {
          id: 'ct-bio-1',
          title: 'เปรียบเทียบท่อลำเลียงน้ำ (Xylem) กับท่อลำเลียงอาหาร (Phloem)',
          columns: ['หัวข้อเปรียบเทียบ', 'Xylem Vessels', 'Phloem Sieve Tubes'],
          rows: [
            ['สารที่ลำเลียง', 'น้ำและไอออนแร่ธาตุ', 'ซูโครสและกรดอะมิโน (Assimilates)'],
            ['ทิศทางการไหล', 'ทิศทางเดียว (ราก → ใบ)', 'สองทิศทาง (Source ↔ Sink)'],
            ['สภาพเซลล์', 'เซลล์ตาย กลวง ไม่มีไซโทพลาซึม/ออร์แกเนลล์', 'เซลล์มีชีวิต (Sieve tube) + Companion cells'],
            ['โครงสร้างผนังเซลล์', 'หนาและเสริมด้วยสารกันน้ำ Lignin', 'ผนังเซลลูโลส มีแผ่นตะแกรง (Sieve plates)'],
            ['กลไกขับเคลื่อน', 'Passive: แรงดึงคายน้ำ (Cohesion-Tension)', 'Active: H⁺ co-transport และ Hydrostatic mass flow'],
          ],
        },
      ],
      updatedAt: NOW,
    },
    'phys-sub-inclined': {
      nodeId: 'phys-sub-inclined',
      bigPicture:
        'การเคลื่อนที่ 2 มิติที่ซับซ้อนจะแก้โจทย์ได้ง่ายเมื่อแตกเวกเตอร์ออกเป็น 2 แกนตั้งฉากที่อิสระต่อกัน — เช่น แกนขนาน/ตั้งฉากพื้นเอียง หรือแกนราบความเร็วคงที่คู่กับแกนดิ่งภายใต้แรงโน้มถ่วงคงที่',
      subtopicOutline: [
        {
          id: 'out-phys-1',
          title: '1. การแตกเวกเตอร์แรงตั้งฉาก (Orthogonal Resolution)',
          summary: 'แตกน้ำหนัก mg เป็น mg sin θ (ขนานพื้นเอียง) และ mg cos θ (ตั้งฉากพื้นเอียง)',
        },
        {
          id: 'out-phys-2',
          title: '2. ความเป็นอิสระของแกนโพรเจกไทล์',
          summary: 'ความเร็วแนวราบ u cos θ คงที่ตลอดทาง ส่วนแนวดิ่งใช้สูตร SUVAT ภายใต้ความเร่ง -g',
        },
      ],
      whatsNext: [
        {
          id: 'next-phys-1',
          label: 'Constant Acceleration & Pulleys',
          targetNodeId: 'math-sub-suvat',
          rationale: 'นำหลักการแตกแรงแบบเดียวกันไปประยุกต์ใช้กับระบบมวลติดรอกในวิชา Applied Math 1',
        },
        {
          id: 'next-phys-2',
          label: 'DC Circuits & Potential Dividers',
          targetNodeId: 'phys-sub-circuits',
          rationale: 'เชื่อมโยงจากกฎอนุรักษ์พลังงานเชิงกลไปสู่การอนุรักษ์พลังงานและประจุในวงจรไฟฟ้า',
        },
      ],
      takeaways: [
        {
          id: 'tk-phys-1',
          text: 'ที่จุดสูงสุดของโพรเจกไทล์ ความเร็วแนวดิ่ง v_y = 0 แต่ความเร็วแนวราบ v_x = u cos θ ยังไม่เป็นศูนย์',
          pinned: true,
        },
        {
          id: 'tk-phys-2',
          text: 'เช็กให้แน่ใจทุกครั้งว่าโจทย์ให้มุม θ วัดเทียบกับ "แนวระดับ" หรือ "แนวดิ่ง" ก่อนเลือกใช้ sin กับ cos',
          pinned: true,
        },
      ],
      updatedAt: NOW,
    },
    'chem-sub-calorimetry': {
      nodeId: 'chem-sub-calorimetry',
      bigPicture:
        'แคลอรีเมตรีเชื่อมโยงผลวัดการเปลี่ยนอุณหภูมิระดับมหภาค (q = mcΔT) เข้ากับการเปลี่ยนแปลงพลังงานพันธะระดับโมเลกุล (ΔH) ต่อโมลของสารกำหนดปริมาณภายใต้สภาวะมาตรฐาน',
      subtopicOutline: [
        {
          id: 'out-chem-1',
          title: '1. พลังงานความร้อนที่ถ่ายโอน (q)',
          summary: 'คำนวณความร้อนที่น้ำหรือสารละลายดูด/คาย โดยใช้มวลรวมของสารละลาย ไม่ใช่มวลตัวถูกละลายเดี่ยวๆ',
        },
        {
          id: 'out-chem-2',
          title: '2. การเทียบต่อโมลและการกำหนดเครื่องหมาย',
          summary: 'แปลง q เป็น kJ หารด้วยโมลสารกำหนดปริมาณ n และใส่ลบ (−) สำหรับคายความร้อน หรือบวก (+) สำหรับดูดความร้อน',
        },
      ],
      whatsNext: [
        {
          id: 'next-chem-1',
          label: 'Activation Energy & Rate Laws',
          targetNodeId: 'chem-sub-arrhenius',
          rationale: 'เชื่อมโยงผลต่างพลังงาน ΔH (เทอร์โมไดนามิกส์) เข้ากับเนินพลังงานกระตุ้น Ea (จลนพลศาสตร์)',
        },
      ],
      takeaways: [
        {
          id: 'tk-chem-1',
          text: 'ปฏิกิริยาสะเทินในสารละลาย ค่า m ใน q = mcΔT คือมวลรวมของสารละลายทั้งสองชนิด (V₁ + V₂ cm³ ≈ g) ห้ามใช้แต่มวลเกลือ',
          pinned: true,
        },
        {
          id: 'tk-chem-2',
          text: 'ต้องหารด้วยโมลของสารกำหนดปริมาณ (Limiting reactant) และแปลง J เป็น kJ (÷1000) ก่อนตอบ ΔH เสมอ',
          pinned: true,
        },
      ],
      updatedAt: NOW,
    },
    'math-sub-tangents': {
      nodeId: 'math-sub-tangents',
      bigPicture:
        'การหาอนุพันธ์จับอัตราการเปลี่ยนแปลงชั่วขณะด้วยการหดระยะห่าง h ของคอร์ดเข้าใกล้ศูนย์ ช่วยให้หาความชันเส้นสัมผัส เส้นตั้งฉาก และวิเคราะห์ค่าสูงสุด/ต่ำสุดด้วยอนุพันธ์อันดับสองได้อย่างแม่นยำ',
      subtopicOutline: [
        {
          id: 'out-math-1',
          title: '1. นิยามอนุพันธ์จากหลักการพื้นฐาน (First Principles)',
          summary: 'ความชันคอร์ด [f(x+h) - f(x)]/h ลู่เข้าสู่ความชันเส้นสัมผัส f′(x) เมื่อ h → 0',
        },
        {
          id: 'out-math-2',
          title: '2. เส้นตั้งฉากและจุดคงตัว (Normal & Turning Points)',
          summary: 'ความชันเส้นตั้งฉากคือ -1/f′(x₁) และจุดคงตัวเกิดเมื่อ dy/dx = 0',
        },
      ],
      whatsNext: [
        {
          id: 'next-math-1',
          label: 'Constant Acceleration & Pulleys',
          targetNodeId: 'math-sub-suvat',
          rationale: 'ต่อยอดดูความสัมพันธ์ ds/dt = v และ dv/dt = a ที่เชื่อมแคลคูลัสกับจลนศาสตร์โดยตรง',
        },
      ],
      takeaways: [
        {
          id: 'tk-math-1',
          text: 'ถ้าได้ d²y/dx² = 0 ที่จุดคงตัว ห้ามสรุปทันทีว่าเป็นจุดเปลี่ยนเว้า (Inflection point) ต้องเช็กเครื่องหมาย dy/dx ซ้าย-ขวาก่อนเสมอ',
          pinned: true,
        },
      ],
      updatedAt: NOW,
    },
    'eng-sub-passage': {
      nodeId: 'eng-sub-passage',
      bigPicture:
        'บทความสร้างความย้อนแย้งหลัก (Paradox) ระหว่างความแออัดทางกายภาพกับความแปลกแยกทางอารมณ์ โดยใช้คำเปรียบเปรยเชิงสถาปัตยกรรม ("amphitheatre", "limestone") คู่กับคำศัพท์ภาษาละตินชั้นสูง ("perfunctory", "ephemeral") ก่อนจะพลิกโทนอารมณ์ไปสู่ความหวังอันเปราะบางในย่อหน้าสุดท้าย',
      subtopicOutline: [
        {
          id: 'out-eng-1',
          title: '1. โครงสร้างภาพความโดดเดี่ยวเชิงพื้นที่ (Spatial Isolation Motif)',
          summary: 'เปรียบต่างความหมายระหว่าง "glass-walled atrium" / "dense proximity" กับภาวะ "quiet alienation"',
        },
        {
          id: 'out-eng-2',
          title: '2. จุดเปลี่ยนโทนเรื่องในย่อหน้าที่ 2 (Volta / Shift)',
          summary: 'วลี "Yet beneath this veneer…" เผยให้เห็นความเปราะบาง ("precarious") ของเกราะความเฉยชาที่คนเมืองสร้างขึ้น',
        },
      ],
      whatsNext: [
        {
          id: 'next-eng-1',
          label: 'Academic & Literary Lexicon',
          targetNodeId: 'eng-ch-vocab',
          rationale: 'ฝึกนำคำศัพท์ระดับสูงและโทนภาษาเชิงวิชาการไปใช้เขียนวิเคราะห์บทความในข้อสอบจับเวลา',
        },
      ],
      takeaways: [
        {
          id: 'tk-eng-1',
          text: 'เวลาวิเคราะห์บทความพรรณนา ให้จับคู่การเลือกใช้คำ ("veneer", "curated indifference") เข้ากับจุดเปลี่ยนอารมณ์ (Tone shift) เสมอ',
          pinned: true,
        },
      ],
      updatedAt: NOW,
    },
    ...BIO_CURRICULUM_SUMMARIES,
    ...CHEM_CURRICULUM_SUMMARIES,
    ...PHYS_CURRICULUM_SUMMARIES,
    ...MATH_CURRICULUM_SUMMARIES,
    [P2033_NODE.id]: P2033_SUMMARY,
    ...P2033_CHAPTER_SUMMARIES,
    [P2033_PASSAGES_NODE.id]: P2033_PASSAGES_SUMMARY,
    ...UPSKILL_SUMMARIES,
  };

  const formulas: FormulaEntry[] = [
    {
      id: 'fm-phys-1',
      nodeId: 'phys-sub-inclined',
      subject: 'physics',
      title: 'องค์ประกอบน้ำหนักขนานพื้นเอียง (Inclined Plane Component)',
      latex: 'F_{\\parallel} = m g \\sin\\theta',
      variables: [
        { symbol: 'F_{\\parallel}', name: 'แรงโน้มถ่วงทิศลงขนานพื้นเอียง', unit: 'N' },
        { symbol: 'm', name: 'มวลของวัตถุ', unit: 'kg' },
        { symbol: 'g', name: 'ความเข้มสนามโน้มถ่วง (9.81)', unit: 'm s⁻²' },
        { symbol: '\\theta', name: 'มุมเอียงวัดเทียบกับแนวระดับ', unit: '° หรือ rad' },
      ],
      derivationSteps: [
        {
          step: 'น้ำหนักของวัตถุมีทิศพุ่งลงในแนวดิ่งเสมอด้วยขนาด W = mg',
          latex: 'W = m g',
        },
        {
          step: 'จากสามเหลี่ยมคล้าย มุมระหว่างแนวดิ่งของน้ำหนักกับแนวตั้งฉากพื้นเอียงมีค่าเท่ากับมุมเอียง θ พอดี',
        },
        {
          step: 'องค์ประกอบด้านตรงข้ามมุม θ คือแนวขนานพื้นเอียง จึงคูณด้วย sin θ ส่วนแรงกดตั้งฉากพื้นใช้ cos θ',
          latex: 'F_{\\parallel} = W \\sin\\theta = m g \\sin\\theta, \\quad R = m g \\cos\\theta',
        },
      ],
      conditionsAndTraps: [
        {
          condition: 'ใช้ได้บนพื้นเอียงเรียบตรงเมื่อ θ วัดเทียบกับ "แนวระดับ"',
          examTrap: 'ถ้าโจทย์หลอกให้มุมเทียบกับ "แนวดิ่ง/กำแพง" ค่า sin กับ cos จะสลับกันทันที และระวังแรงปฏิกิริยาตั้งฉาก R จะลดลงต่ำกว่า mg cos θ หากมีแรงดึงเฉียงขึ้นมากระทำร่วมด้วย',
        },
      ],
      createdAt: NOW,
    },
    {
      id: 'fm-phys-2',
      nodeId: 'phys-sub-inclined',
      subject: 'physics',
      title: 'การกระจัดแนวดิ่งของโพรเจกไทล์ (Projectile Vertical Displacement)',
      latex: 'y = (u \\sin\\theta) t - \\frac{1}{2} g t^2',
      variables: [
        { symbol: 'y', name: 'การกระจัดแนวดิ่งเทียบระดับจุดยิง', unit: 'm' },
        { symbol: 'u', name: 'อัตราเร็วต้นตอนยิง', unit: 'm s⁻¹' },
        { symbol: '\\theta', name: 'มุมเงยที่ยิงเทียบแนวระดับ', unit: '° หรือ rad' },
        { symbol: 't', name: 'เวลาที่เคลื่อนที่', unit: 's' },
        { symbol: 'g', name: 'ความเร่งโน้มถ่วงโลก', unit: 'm s⁻²' },
      ],
      derivationSteps: [
        {
          step: 'แตกเวกเตอร์ความเร็วต้นเข้าแกนดิ่ง (กำหนดทิศขึ้นเป็นบวก):',
          latex: 'u_y = u \\sin\\theta',
        },
        {
          step: 'อินทิเกรตความเร่งคงที่ในแนวดิ่ง a_y = -g สองครั้งเทียบเวลา หรือใช้สูตร s = ut + ½at²',
          latex: 'v_y = u \\sin\\theta - g t \\implies y = \\int_0^t v_y \\, dt = (u\\sin\\theta)t - \\frac{1}{2}gt^2',
        },
      ],
      conditionsAndTraps: [
        {
          condition: 'ใช้เมื่อความโน้มถ่วงสม่ำเสมอและไม่คิดแรงต้านอากาศ',
          examTrap: 'ห้ามแทนค่าความเร็วรวม u ลงในสมการแกนดิ่งโดยไม่คูณ sin θ เด็ดขาด! และถ้าวัตถุตกต่ำกว่าระดับจุดยิง (เช่น ยิงจากหน้าผา) การกระจัด y ต้องใส่เครื่องหมายลบ',
        },
      ],
      createdAt: NOW,
    },
    {
      id: 'fm-chem-1',
      nodeId: 'chem-sub-calorimetry',
      subject: 'chemistry',
      title: 'การเปลี่ยนแปลงเอนทาลปีจากแคลอรีเมตรี (Solution Calorimetry)',
      latex: '\\Delta H = -\\frac{m c \\Delta T}{1000 \\cdot n_{\\text{lim}}}',
      variables: [
        { symbol: '\\Delta H', name: 'การเปลี่ยนแปลงเอนทาลปีต่อโมล', unit: 'kJ mol⁻¹' },
        { symbol: 'm', name: 'มวลรวมของน้ำหรือสารละลายที่ร้อนขึ้น', unit: 'g' },
        { symbol: 'c', name: 'ความจุความร้อนจำเพาะของน้ำ (4.18)', unit: 'J g⁻¹ K⁻¹' },
        { symbol: '\\Delta T', name: 'อุณหภูมิที่เปลี่ยนไป (T_final − T_initial)', unit: 'K หรือ °C' },
        { symbol: 'n_{\\text{lim}}', name: 'จำนวนโมลของสารกำหนดปริมาณ (Limiting reactant)', unit: 'mol' },
      ],
      derivationSteps: [
        {
          step: 'ความร้อนที่สิ่งแวดล้อม (น้ำ/สารละลาย) ดูดซับไว้คำนวณจาก q = mcΔT ในหน่วยจูล (J)',
          latex: 'q = m c \\Delta T',
        },
        {
          step: 'ตามกฎอนุรักษ์พลังงาน เอนทาลปีของระบบเคมีจะตรงข้ามกับความร้อนที่ปล่อยออกมา (−q เพราะคายความร้อนทำให้น้ำร้อนขึ้น ΔH < 0)',
          latex: '\\Delta H_{\\text{total}} = -q',
        },
        {
          step: 'แปลงจูลเป็นกิโลจูล (÷1000) แล้วหารเทียบต่อ 1 โมลของสารกำหนดปริมาณ',
          latex: '\\Delta H = \\frac{-m c \\Delta T}{1000 \\cdot n_{\\text{lim}}}',
        },
      ],
      conditionsAndTraps: [
        {
          condition: 'สมมติให้ความหนาแน่นสารละลาย = 1.00 g cm⁻³, ความจุความร้อนจำเพาะ = 4.18 J g⁻¹ K⁻¹ และไม่สูญเสียความร้อนให้สิ่งแวดล้อม',
          examTrap: 'ข้อสอบมักหลอกให้ลืมบวกปริมาตรสารละลายทั้ง 2 ชนิดเข้าด้วยกันเป็นมวล m หรือเผลอหารด้วยโมลของสารที่เหลือเกินพอแทนสารกำหนดปริมาณ',
        },
      ],
      createdAt: NOW,
    },
    {
      id: 'fm-math-1',
      nodeId: 'math-sub-tangents',
      subject: 'math1',
      title: 'อนุพันธ์จากนิยามและสมการเส้นตั้งฉาก (First Principles & Normal)',
      latex: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}, \\qquad y - y_1 = -\\frac{1}{f'(x_1)}(x - x_1)",
      variables: [
        { symbol: "f'(x)", name: 'ฟังก์ชันความชันชั่วขณะ (อนุพันธ์)', unit: 'ไม่มีหน่วย (dimensionless)' },
        { symbol: 'h', name: 'ระยะขยับแนวนอนที่เข้าใกล้ศูนย์', unit: 'หน่วยของ x' },
        { symbol: '(x_1, y_1)', name: 'จุดสัมผัสบนเส้นโค้ง', unit: 'พิกัด' },
      ],
      derivationSteps: [
        {
          step: 'สร้างความชันของคอร์ดที่เชื่อมจุด (x, f(x)) กับ (x+h, f(x+h)):',
          latex: 'm_{\\text{chord}} = \\frac{f(x+h) - f(x)}{(x+h) - x} = \\frac{f(x+h) - f(x)}{h}',
        },
        {
          step: 'กระจายตัวเศษ แยกตัวประกอบตัด h ออกก่อน แล้วจึงเทคลิมิต h → 0 เพื่อให้ได้ความชันเส้นสัมผัส m_T',
        },
        {
          step: 'เส้นตรง 2 เส้นที่ไม่ตั้งฉากแกนจะตั้งฉากกันเมื่อ m_T · m_N = -1 จึงได้ความชันเส้นปกติ m_N = -1/f′(x₁)',
          latex: 'm_N = -\\frac{1}{m_T}',
        },
      ],
      conditionsAndTraps: [
        {
          condition: 'f ต้องต่อเนื่องและหาอนุพันธ์ได้ที่ x₁ และสูตรเส้นตั้งฉากใช้ได้เมื่อ f′(x₁) ≠ 0',
          examTrap: 'ในข้อสอบพิสูจน์ "Differentiate from first principles" การแทน h = 0 ก่อนตัด h ทิ้งจะโดนหักคะแนนเต็มบทพิสูจน์ ต้องเขียน lim(h→0) กำกับจนถึงบรรทัดสุดท้าย และถ้า f′(x₁) = 0 เส้นตั้งฉากจะเป็นเส้นตรงแนวดิ่ง x = x₁',
        },
      ],
      createdAt: NOW,
    },
    ...CHEM_CURRICULUM_FORMULAS,
    ...PHYS_CURRICULUM_FORMULAS,
    ...MATH_CURRICULUM_FORMULAS,
  ];

  const flashcards: Flashcard[] = [
    {
      id: 'fc-eng-1',
      nodeId: 'eng-sub-passage',
      word: 'perfunctory',
      context: 'Commuters move with brisk, perfunctory courtesy, their eyes fixed on glowing rectangles.',
      meaning: 'ทำพอเป็นพิธี / ทำแบบขอไปที — (adj.) Carried out merely as a routine duty, with minimal effort, warmth, or genuine reflection.',
      synonyms: ['mechanical', 'cursory', 'token', 'desultory'],
      nuance: 'Formal/literary register; implies emotional emptiness behind polite outward action.',
      status: 'still_learning',
      reviewCount: 1,
      createdAt: NOW,
    },
    {
      id: 'fc-eng-2',
      nodeId: 'eng-sub-passage',
      word: 'ephemeral',
      context: '…rather than the ephemeral amber light spilling across the limestone concourse.',
      meaning: 'ชั่วคราว / แสนสั้นไม่จีรัง — (adj.) Lasting for only a brief, fleeting moment in time.',
      synonyms: ['transitory', 'evanescent', 'fleeting', 'momentary'],
      nuance: 'Poetic/aesthetic tone; often conveys fragile beauty rather than mere shortness.',
      status: 'still_learning',
      reviewCount: 0,
      createdAt: NOW,
    },
    {
      id: 'fc-eng-3',
      nodeId: 'eng-sub-passage',
      word: 'precarious',
      context: '…revealing how precarious our carefully curated indifference truly is.',
      meaning: 'ไม่มั่นคง / ล่อแหลมเปราะบาง — (adj.) Uncertain, unstable, or dangerously liable to collapse at any moment.',
      synonyms: ['tenuous', 'fragile', 'unsteady', 'perilous'],
      nuance: 'Emphasizes hidden vulnerability beneath an apparently stable surface.',
      status: 'mastered',
      reviewCount: 3,
      createdAt: NOW,
    },
    {
      id: 'fc-eng-4',
      nodeId: 'eng-sub-passage',
      word: 'ubiquitous',
      context: 'A single unscripted smile or candid remark can fracture the ubiquitous silence.',
      meaning: 'มีอยู่ทั่วไปทุกหนทุกแห่ง — (adj.) Seeming to be present everywhere simultaneously.',
      synonyms: ['omnipresent', 'pervasive', 'universal'],
      nuance: 'High-utility academic essay adjective for describing pervasive atmosphere or social norms.',
      status: 'still_learning',
      reviewCount: 0,
      createdAt: NOW,
    },
    ...P2033_FLASHCARDS,
    ...UPSKILL_FLASHCARDS,
  ];

  const visuals: Record<string, VisualAid[]> = {
    'bio-sub-xylem': [
      {
        id: 'vis-bio-1',
        nodeId: 'bio-sub-xylem',
        sectionKey: 'overview',
        title: 'เส้นทางลำเลียงน้ำในรากและแถบ Casparian Strip',
        caption: 'จุดสังเกตในภาพ: ไล่ดูเส้นทาง Apoplast (ผ่านผนังเซลล์) ที่ถูกปิดกั้นด้วยแถบ Suberin (Casparian strip) ที่ชั้น Endodermis เพื่อบังคับให้น้ำเข้าสู่ Symplast ก่อนขึ้นท่อ Xylem',
        sourceType: 'svg_generated',
        svgPresetId: 'bio-casparian',
        attribution: 'Synapse Diagram Engine • กายวิภาคพืช',
        pinned: true,
        queryUsed: 'Casparian strip apoplast symplast xylem',
        variantIndex: 0,
        updatedAt: NOW,
      },
    ],
    'phys-sub-inclined': [
      {
        id: 'vis-phys-1',
        nodeId: 'phys-sub-inclined',
        sectionKey: 'overview',
        title: 'แผนภาพวัตถุอิสระบนพื้นเอียง (Inclined Plane FBD)',
        caption: 'จุดสังเกตในภาพ: ดูวิธีแตกน้ำหนัก mg ออกเป็น mg sin θ (ขนานพื้นเอียง) และ mg cos θ (ตั้งฉากพื้นเอียงสมดุลกับแรง N/R)',
        sourceType: 'svg_generated',
        svgPresetId: 'phys-inclined',
        attribution: 'Synapse Diagram Engine • กลศาสตร์คลาสสิก',
        pinned: true,
        queryUsed: 'inclined plane free body diagram mg sin theta',
        variantIndex: 0,
        updatedAt: NOW,
      },
    ],
    'chem-sub-calorimetry': [
      {
        id: 'vis-chem-1',
        nodeId: 'chem-sub-calorimetry',
        sectionKey: 'overview',
        title: 'กราฟพลังงานปฏิกิริยาคาย/ดูดความร้อน (Enthalpy Profile)',
        caption: 'จุดสังเกตในภาพ: เปรียบเทียบระดับพลังงานสารตั้งต้นกับผลิตภัณฑ์ (ΔH < 0 เมื่อคายความร้อน) และดูความสูงเนินพลังงานกระตุ้น Ea จนถึงสถานะแทรนซิชัน',
        sourceType: 'svg_generated',
        svgPresetId: 'chem-enthalpy',
        attribution: 'Synapse Diagram Engine • พลังงานเคมี',
        pinned: true,
        queryUsed: 'exothermic enthalpy profile activation energy',
        variantIndex: 0,
        updatedAt: NOW,
      },
    ],
    'math-sub-tangents': [
      {
        id: 'vis-math-1',
        nodeId: 'math-sub-tangents',
        sectionKey: 'overview',
        title: 'กราฟเส้นสัมผัส เส้นตั้งฉาก และลิมิตของคอร์ด',
        caption: 'จุดสังเกตในภาพ: เมื่อระยะ h → 0 เส้นตัดคอร์ดจะหมุนแนบชิดเป็นเส้นสัมผัสที่จุด P(x₁, y₁) ส่วนเส้นตั้งฉากทำมุม 90° ด้วยความชัน −1/f′(x₁)',
        sourceType: 'svg_generated',
        svgPresetId: 'math-tangent',
        attribution: 'Synapse Diagram Engine • แคลคูลัสเชิงเรขาคณิต',
        pinned: true,
        queryUsed: 'tangent normal curve derivative plot',
        variantIndex: 0,
        updatedAt: NOW,
      },
    ],
    'eng-sub-passage': [
      {
        id: 'vis-eng-1',
        nodeId: 'eng-sub-passage',
        sectionKey: 'overview',
        title: 'แผนภาพโครงสร้างโทนอารมณ์และความตึงเครียดของบทความ',
        caption: 'จุดสังเกตในภาพ: ติดตามการเปลี่ยนน้ำเสียงจากความห่างเหินเยือกเย็นในเมืองใหญ่ ("perfunctory", "alienation") ผ่านจุดพลิกผัน ("Yet beneath…") ไปสู่ความเปราะบางของความเป็นมนุษย์',
        sourceType: 'svg_generated',
        svgPresetId: 'eng-rhetoric',
        attribution: 'Synapse Diagram Engine • การวิเคราะห์วรรณกรรม',
        pinned: true,
        queryUsed: 'rhetorical tone tension arc literary analysis',
        variantIndex: 0,
        updatedAt: NOW,
      },
    ],
    ...BIO_CURRICULUM_VISUALS,
    ...CHEM_CURRICULUM_VISUALS,
    ...PHYS_CURRICULUM_VISUALS,
    ...MATH_CURRICULUM_VISUALS,
    [P2033_NODE.id]: [P2033_VISUAL],
    ...P2033_CHAPTER_VISUALS,
    [P2033_PASSAGES_NODE.id]: [P2033_PASSAGES_VISUAL],
    ...UPSKILL_VISUALS,
  };

  return {
    nodes,
    sources,
    summaries,
    formulas,
    flashcards,
    mistakes: [],
    visuals,
    settings: {
      theme: 'dark',
      handwriting: {
        enabled: false,
        activeSource: 'preset',
        presetName: 'caveat',
        drawnGlyphsCount: 0,
        fontScale: 1.18,
      },
      splitRatio: 48,
      examDates: DEFAULT_EXAM_DATES,
      dailyNewVocabLimit: 20,
    },
  };
}
