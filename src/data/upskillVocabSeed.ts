import type {
  Flashcard,
  NodeSourceMaterial,
  StructuredSummary,
  StudyNode,
  SubtopicOutlineItem,
  VisualAid,
} from '../types/study';
import {
  UPSKILL_TEST1_SECTIONS,
  UPSKILL_TEST2_SECTIONS,
  UPSKILL_TEST3_SECTIONS,
  type UpskillSectionSpec,
} from './upskillTestsPart1';
import {
  UPSKILL_TEST4_SECTIONS,
  UPSKILL_TEST5_SECTIONS,
} from './upskillTestsPart2';

const NOW = 1766950000000;

export const UPSKILL_NODE_IDS = {
  parent: 'eng-ch-upskill',
  test1: 'eng-upskill-test1',
  test2: 'eng-upskill-test2',
  test3: 'eng-upskill-test3',
  test4: 'eng-upskill-test4',
  test5: 'eng-upskill-test5',
} as const;

interface UpskillTestConfig {
  testNum: 1 | 2 | 3 | 4 | 5;
  nodeId: string;
  nextNodeId: string;
  nextLabel: string;
  nextRationale: string;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  bigPicture: string;
  keyTakeaway: string;
  sections: readonly UpskillSectionSpec[];
}

const TEST_CONFIGS: readonly UpskillTestConfig[] = [
  {
    testNum: 1,
    nodeId: UPSKILL_NODE_IDS.test1,
    nextNodeId: UPSKILL_NODE_IDS.test2,
    nextLabel: 'Upskill Test 2: Scenic Ads & Reading',
    nextRationale: 'ฝึกต่อชุดที่ 2 (นอร์เวย์–Mazda, สะพานถล่ม, วิกฤตข้าวสาลี และปรัชญาจริยธรรม)',
    title: 'Upskill Test 1: Conv, Climate & Logic',
    subtitle: '5 parts • Conversation, Ads, News, Climate & Writing',
    x: -1620,
    y: 630,
    bigPicture:
      'Upskill Test 1 รวมคลังศัพท์ A-Level 5 พาร์ทเต็มรูปแบบ ตั้งแต่สำนวนโต้ตอบในชีวิตประจำวัน–ความเครียด โฆษณาอาหารเสริม–การเงิน ข่าวกฎหมายยึดทรัพย์–มาตรการคุมโรค ไปจนถึงบทความโลกร้อน vs ข่าวลือ (Consensus/Debunk) และจิตวิทยาความสัมพันธ์',
    keyTakeaway:
      'คำแยกคะแนนสูงสุดใน Test 1: on the fence / toe the line (บทสนทนา), alleviate / reputable (โฆษณา-สุขภาพ), confiscate / refrain from (ข่าวกฎหมาย), consensus / debunk / undermine (Climate) และ gaslighting / comprise (Writing)',
    sections: UPSKILL_TEST1_SECTIONS,
  },
  {
    testNum: 2,
    nodeId: UPSKILL_NODE_IDS.test2,
    nextNodeId: UPSKILL_NODE_IDS.test3,
    nextLabel: 'Upskill Test 3: Collections 01–05',
    nextRationale: 'ต่อยอดชุดที่ 3 รวมศัพท์เชิงระบบ การวิเคราะห์ข้อมูลกราฟ จิตวิทยาสมอง และจริยธรรม',
    title: 'Upskill Test 2: Scenic Ads & Articles',
    subtitle: '5 parts • Scenic, Grief/Dental, Wheat Crisis & Philosophy',
    x: -1620,
    y: 775,
    bigPicture:
      'Upskill Test 2 เด่นเรื่องชุดคำพรรณนาวิว–รีวิวสินค้า (Fjord, Mazda MX-5), ข่าวภัยพิบัติและระยะความโศกเศร้า/โรคฟันผุ, บทความวิกฤตข้าวสาลีสงครามกับทวีปที่ 8 Zealandia และปรัชญาอำนาจ–วรรณกรรม (Dryden, Tabula rasa, Coercive)',
    keyTakeaway:
      'ระวังคำความหมายหลอกใน Test 2: painstaking (ต้องใช้ความพยายามสูง ไม่ใช่เจ็บปวด), weather (ทนทานต่อสภาพ), adamant (ยืนกราน), misnomer (ชื่อผิดความหมาย) และ multifaceted (หลายแง่มุม)',
    sections: UPSKILL_TEST2_SECTIONS,
  },
  {
    testNum: 3,
    nodeId: UPSKILL_NODE_IDS.test3,
    nextNodeId: UPSKILL_NODE_IDS.test4,
    nextLabel: 'Upskill Test 4: Service, Flood, Culture & AI',
    nextRationale: 'ก้าวสู่ชุดที่ 4 แนวสื่อดิจิทัล Deepfake, ภัยพิบัติน้ำท่วม และ Cross-cultural communication',
    title: 'Upskill Test 3: Collections 01–05',
    subtitle: '5 collections • Psychology, Trends, Work Skills & Ethics',
    x: -1620,
    y: 920,
    bigPicture:
      'Upskill Test 3 จัดระบบคำศัพท์เป็น 5 Collections (209 คำเต็ม) เจาะลึก 5 แกนหลักข้อสอบยุคใหม่: ภาษากายและจิตวิทยา (01), เทคโนโลยี–กราฟแนวโน้ม (02), สุขภาพโลก–ทักษะการทำงาน (03), Executive function–ภาวะหมดไฟ (04) และจริยธรรมความซื่อสัตย์–พลังงานยั่งยืน (05)',
    keyTakeaway:
      'จุดเก็บคะแนน Test 3: กราฟ fluctuate / peak / significantly vs slightly (Collection 02), คำเชื่อมเหตุผล translate to / stem from / contribute to (Collection 04) และ discreet (รอบคอบ) vs unethical / resort to (Collection 05)',
    sections: UPSKILL_TEST3_SECTIONS,
  },
  {
    testNum: 4,
    nodeId: UPSKILL_NODE_IDS.test4,
    nextNodeId: UPSKILL_NODE_IDS.test5,
    nextLabel: 'Upskill Test 5: Review, Drought, Surf & Fashion',
    nextRationale: 'ฝึกต่อชุดสุดท้าย Test 5 บทความ Surfskating, Gender Fluidity และ Epigenetics',
    title: 'Upskill Test 4: Service, Flood, Culture & AI',
    subtitle: '6 parts • Idioms, Flash Flood, Intercultural & Deepfake',
    x: -1620,
    y: 1065,
    bigPicture:
      'Upskill Test 4 ครอบคลุม 6 หมวดเข้มข้น: สำนวนสนทนาบริการลูกค้า, โฆษณาสมาร์ทโฮมและรีวิวเดลิเวอรี, ข่าวน้ำท่วมฉับพลันและข้อมูลกลุ่มตัวอย่าง, การสื่อสารข้ามวัฒนธรรม (Gait/Cue), สื่อปลอมจาก AI (Disinformation/Fakery) และบทความทวิภาษา–ขยะแฟชั่นเร็ว',
    keyTakeaway:
      'ห้ามสับสน Test 4: I’m all ears (ตั้งใจฟัง) vs up to my ears (งานท่วมหัว), off guard (ไม่ทันตั้งตัว), rush to judgment (ด่วนตัดสิน), nefarious / phony (ปลอมมีเจตนาร้าย) และ biodegradable / repurpose (สิ่งแวดล้อม)',
    sections: UPSKILL_TEST4_SECTIONS,
  },
  {
    testNum: 5,
    nodeId: UPSKILL_NODE_IDS.test5,
    nextNodeId: 'eng-sub-p2033-passages',
    nextLabel: 'P2033 Test 2: Full Passages',
    nextRationale: 'นำศัพท์ทั้งหมดไปฝึกอ่านในบทความยาวเต็มรูปแบบพร้อมลากคลุมเก็บการ์ดเพิ่ม',
    title: 'Upskill Test 5: Drought, Surf & Genetics',
    subtitle: '7 parts • Ads, Review, Drought, Fashion & Epigenetics',
    x: -1620,
    y: 1210,
    bigPicture:
      'Upskill Test 5 จัดเต็ม 7 หมวด: บทสนทนาประเด็นสังคม–ความสัมพันธ์, โฆษณางานและสกินแคร์, รีวิวรีสอร์ต, ข่าวภัยแล้ง–ความเหลื่อมล้ำ, บทความกระแส Surfskating, บทความแฟชั่นไร้กรอบเพศ และบทความ Epigenetics / ธารน้ำแข็ง / จีโนมไวรัส',
    keyTakeaway:
      'ศัพท์ระดับ C1 เด่นใน Test 5: give a pass / no-brainer (สนทนา), indispensable / ingest (โฆษณา), plunge / dwindling (ข่าวภัยแล้ง), account for / proliferate (Surfskating), stratification / dismantle (Fashion) และ usher in / shed light on (Writing)',
    sections: UPSKILL_TEST5_SECTIONS,
  },
];

function buildTestSourceText(cfg: UpskillTestConfig): string {
  const totalWords = cfg.sections.reduce((acc, s) => acc + s.rows.length, 0);
  const blocks: string[] = [
    `UPSKILL A-LEVEL ENG | TEST ${cfg.testNum} — คลังคำศัพท์แยกบท (By P'Nanni)`,
    `สรุปรวม ${cfg.sections.length} พาร์ท • ${totalWords} คำและสำนวน (ลากคลุมคำใดก็ได้เพื่อกด Save to Flashcards เพิ่มหรือทบทวนฝั่งขวาได้ทันที)`,
    `[[fig:svg/eng-rhetoric|แผนภาพวิเคราะห์โทนคำศัพท์และจุดเปลี่ยนโครงสร้างของ Upskill Test ${cfg.testNum}]]`,
  ];

  cfg.sections.forEach((sec, secIdx) => {
    const lines = sec.rows.map(
      ([vocab, pos, meaning, example]) => `- ${vocab} (${pos}): ${meaning} — "${example}"`
    );
    blocks.push(
      `=== พาร์ทที่ ${secIdx + 1}: ${sec.sectionName} (${sec.rows.length} คำ) ===\n` +
        `ภาพรวมพาร์ท: ${sec.thaiSummary}\n` +
        `จุดระวังข้อสอบ: ${sec.trapTip}\n` +
        lines.join('\n')
    );
  });

  return blocks.join('\n\n');
}

function buildTestSummary(cfg: UpskillTestConfig): StructuredSummary {
  const outline: SubtopicOutlineItem[] = cfg.sections.map((sec, idx) => {
    const sampleVocab = sec.rows
      .slice(0, 6)
      .map(([v]) => v)
      .join(', ');
    return {
      id: `up-t${cfg.testNum}-${sec.id}`,
      title: `${idx + 1}. ${sec.sectionName} (${sec.rows.length} คำ)`,
      summary: `${sec.thaiSummary} | คำเด่น: ${sampleVocab} — ${sec.trapTip}`,
    };
  });

  return {
    nodeId: cfg.nodeId,
    bigPicture: cfg.bigPicture,
    subtopicOutline: outline,
    whatsNext: [
      {
        id: `next-up-t${cfg.testNum}`,
        label: cfg.nextLabel,
        targetNodeId: cfg.nextNodeId,
        rationale: cfg.nextRationale,
      },
    ],
    takeaways: [
      {
        id: `tk-up-t${cfg.testNum}`,
        text: cfg.keyTakeaway,
        pinned: true,
      },
    ],
    updatedAt: NOW,
  };
}

function buildTestFlashcards(cfg: UpskillTestConfig): Flashcard[] {
  const cards: Flashcard[] = [];
  let seq = 1;
  for (const sec of cfg.sections) {
    for (const [vocab, pos, meaning, example] of sec.rows) {
      cards.push({
        id: `fc-upskill-t${cfg.testNum}-${seq++}`,
        nodeId: cfg.nodeId,
        section: sec.sectionName,
        word: vocab,
        context: example,
        meaning: `(${pos}) ${meaning}`,
        synonyms: [pos, sec.sectionName],
        nuance: `[Test ${cfg.testNum} • ${sec.sectionName}] ${sec.trapTip}`,
        status: 'still_learning',
        reviewCount: 0,
        createdAt: NOW,
      });
    }
  }
  return cards;
}

export const UPSKILL_FLASHCARDS: Flashcard[] = TEST_CONFIGS.flatMap(buildTestFlashcards);

export const UPSKILL_CHAPTER_NODE: StudyNode = {
  id: UPSKILL_NODE_IDS.parent,
  parentId: 'subj-english',
  subject: 'english',
  kind: 'chapter',
  title: "Upskill A-Level Eng | Test 1–5 (P'Nanni)",
  subtitle: `5 Tests • ${UPSKILL_FLASHCARDS.length} คำศัพท์แยกตามบท`,
  mastery: 'reviewing',
  x: -1280,
  y: 620,
  collapsed: false,
  order: 2,
  createdAt: NOW,
  updatedAt: NOW,
};

export const UPSKILL_SUBTOPIC_NODES: StudyNode[] = TEST_CONFIGS.map((cfg, idx) => {
  const count = cfg.sections.reduce((acc, s) => acc + s.rows.length, 0);
  return {
    id: cfg.nodeId,
    parentId: UPSKILL_NODE_IDS.parent,
    subject: 'english',
    kind: 'subtopic',
    title: cfg.title,
    subtitle: `${count} คำ • ${cfg.subtitle}`,
    mastery: 'not_started',
    x: cfg.x,
    y: cfg.y,
    collapsed: false,
    order: idx,
    createdAt: NOW,
    updatedAt: NOW,
  };
});

export const UPSKILL_SOURCES: Record<string, NodeSourceMaterial> = {
  [UPSKILL_NODE_IDS.parent]: {
    nodeId: UPSKILL_NODE_IDS.parent,
    sourceType: 'text',
    fileName: "UPSKILL A-LEVEL ENG | TEST 1–5 (By P'Nanni)",
    rawText: [
      `UPSKILL A-LEVEL ENG | TEST 1–5 — สรุปรวมแยกบท (รวม ${UPSKILL_FLASHCARDS.length} คำ)`,
      `[[fig:svg/eng-rhetoric|โครงสร้างคลังศัพท์ Upskill Test 1–5 แยกตามพาร์ทข้อสอบ A-Level 82]]`,
      TEST_CONFIGS.map((cfg) => {
        const count = cfg.sections.reduce((a, s) => a + s.rows.length, 0);
        const secList = cfg.sections.map((s) => `${s.sectionName} (${s.rows.length})`).join(', ');
        return `• Test ${cfg.testNum} — ${cfg.title} (${count} คำ)\n  พาร์ทในชุด: ${secList}`;
      }).join('\n\n'),
      `วิธีใช้ที่มีประสิทธิภาพ: กดเข้าไปในแต่ละ Test ที่ต้องการ จากนั้นใช้แท็บ Flashcards ด้านขวาเลือกกรอง "เฉพาะพาร์ท" (เช่น CONVERSATION / READING ARTICLES / WRITING & LOGIC) เพื่อท่องทีละหมวดได้ทันที!`,
    ].join('\n\n'),
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  ...Object.fromEntries(
    TEST_CONFIGS.map((cfg) => [
      cfg.nodeId,
      {
        nodeId: cfg.nodeId,
        sourceType: 'text' as const,
        fileName: `UPSKILL A-LEVEL ENG | TEST ${cfg.testNum} (By P'Nanni)`,
        rawText: buildTestSourceText(cfg),
        highlights: [],
        tickedVocabLines: [],
        updatedAt: NOW,
      },
    ])
  ),
};

export const UPSKILL_SUMMARIES: Record<string, StructuredSummary> = {
  [UPSKILL_NODE_IDS.parent]: {
    nodeId: UPSKILL_NODE_IDS.parent,
    bigPicture: `คลังศัพท์และสำนวนฉบับสมบูรณ์จากชีท Upskill A-Level Eng | Test 1–5 (By P'Nanni) จำนวน ${UPSKILL_FLASHCARDS.length} คำ แยกหมวดชัดทั้ง Conversation, Ads & Review, News & Data, Reading Articles และ Writing & Logic`,
    subtopicOutline: TEST_CONFIGS.map((cfg) => {
      const count = cfg.sections.reduce((a, s) => a + s.rows.length, 0);
      return {
        id: `up-root-t${cfg.testNum}`,
        title: `Test ${cfg.testNum}: ${cfg.sections.map((s) => s.sectionName).join(' / ')} (${count} คำ)`,
        summary: cfg.bigPicture,
        linkedNodeId: cfg.nodeId,
      };
    }),
    whatsNext: [
      {
        id: 'next-up-start',
        label: 'เริ่มที่ Upskill Test 1',
        targetNodeId: UPSKILL_NODE_IDS.test1,
        rationale: 'เริ่มท่องบทที่ 1 แบบแยกพาร์ท Conversation / Ads / News / Climate / Writing',
      },
    ],
    takeaways: [
      {
        id: 'tk-up-root',
        text: 'คลิกเข้าไปที่ Test 1–5 แต่ละบทเพื่อกรอง Flashcards แยกรายพาร์ท (เช่น เฉพาะ CONVERSATION หรือ WRITING & LOGIC) หรือทบทวนรวมทั้ง 5 ชุดจากหน้านี้ได้เลย',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },
  ...Object.fromEntries(TEST_CONFIGS.map((cfg) => [cfg.nodeId, buildTestSummary(cfg)])),
};

export const UPSKILL_VISUALS: Record<string, VisualAid[]> = {
  [UPSKILL_NODE_IDS.parent]: [
    {
      id: 'vis-upskill-root',
      nodeId: UPSKILL_NODE_IDS.parent,
      sectionKey: 'vocab',
      title: 'Upskill Test 1–5 • Vocabulary Map & Register Shift',
      caption: 'What to look for: แบ่งโทนคำศัพท์จากบทสนทนา-สำนวน → ภาษาโฆษณา-รีวิว → ภาษาข่าว-ข้อมูลสถิติ → คำวิชาการใน Reading และ Writing',
      sourceType: 'svg_generated',
      svgPresetId: 'eng-rhetoric',
      attribution: "Upskill A-Level Eng • P'Nanni Test 1–5",
      pinned: true,
      queryUsed: 'rhetoric tone register english exam vocab',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  ...Object.fromEntries(
    TEST_CONFIGS.map((cfg) => [
      cfg.nodeId,
      [
        {
          id: `vis-upskill-t${cfg.testNum}`,
          nodeId: cfg.nodeId,
          sectionKey: 'vocab' as const,
          title: `Upskill Test ${cfg.testNum} — Section Register & Tone Guide`,
          caption: `What to look for: ใช้ตัวกรอง Section ด้านล่างเพื่อฝึกจำศัพท์แยกตาม ${cfg.sections.map((s) => s.sectionName).join(' • ')}`,
          sourceType: 'svg_generated' as const,
          svgPresetId: 'eng-rhetoric',
          attribution: `Upskill Test ${cfg.testNum} • By P'Nanni`,
          pinned: true,
          queryUsed: `upskill test ${cfg.testNum} english vocab register`,
          variantIndex: 0,
          updatedAt: NOW,
        },
      ],
    ])
  ),
};
