import type {
  Flashcard,
  NodeSourceMaterial,
  StructuredSummary,
  StudyNode,
  VisualAid,
} from '../types/study';

const NOW = 1766771000000;

export const P2033_CH_IDS = {
  parent: 'eng-sub-p2033-test2',
  ch1Speaking: 'eng-p2033-ch1-speaking',
  ch2ReadingNews: 'eng-p2033-ch2-reading-news',
  ch3Articles: 'eng-p2033-ch3-articles',
  ch4Writing: 'eng-p2033-ch4-writing',
} as const;

export const P2033_NODE: StudyNode = {
  id: P2033_CH_IDS.parent,
  parentId: 'eng-ch-vocab',
  subject: 'english',
  kind: 'chapter',
  title: 'P2033 Test 2 Vocab (By Unit)',
  subtitle: '4 chapters • 65 A-Level 82 cards',
  mastery: 'reviewing',
  x: -1170,
  y: 270,
  collapsed: false,
  order: 0,
  createdAt: NOW,
  updatedAt: NOW,
};

export const P2033_CHAPTER_NODES: StudyNode[] = [
  {
    id: P2033_CH_IDS.ch1Speaking,
    parentId: P2033_CH_IDS.parent,
    subject: 'english',
    kind: 'subtopic',
    title: 'Unit 1: Speaking Idioms & Phrasal Verbs',
    subtitle: 'Pages 38–44 • 11 high-yield cards',
    mastery: 'not_started',
    x: -1490,
    y: 165,
    collapsed: false,
    order: 0,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: P2033_CH_IDS.ch2ReadingNews,
    parentId: P2033_CH_IDS.parent,
    subject: 'english',
    kind: 'subtopic',
    title: 'Unit 2: Ads, Car Review & Bridge News',
    subtitle: 'Pages 45–57 • 19 cards & tone traps',
    mastery: 'not_started',
    x: -1490,
    y: 265,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: P2033_CH_IDS.ch3Articles,
    parentId: P2033_CH_IDS.parent,
    subject: 'english',
    kind: 'subtopic',
    title: 'Unit 3: Wheat Crisis & Zealandia',
    subtitle: 'Pages 58–66 • 25 C1/C2 reading cards',
    mastery: 'not_started',
    x: -1490,
    y: 365,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: P2033_CH_IDS.ch4Writing,
    parentId: P2033_CH_IDS.parent,
    subject: 'english',
    kind: 'subtopic',
    title: 'Unit 4: Writing & Academic Logic',
    subtitle: 'Pages 67–73 • 10 writing & tone cards',
    mastery: 'not_started',
    x: -1490,
    y: 465,
    collapsed: false,
    order: 3,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const P2033_PASSAGES_NODE: StudyNode = {
  id: 'eng-sub-p2033-passages',
  parentId: 'eng-ch-rhetoric',
  subject: 'english',
  kind: 'subtopic',
  title: 'P2033 Test 2: Full Passages',
  subtitle: 'Highlight any word → Save to Flashcards',
  mastery: 'reviewing',
  x: -1170,
  y: 120,
  collapsed: false,
  order: 1,
  createdAt: NOW,
  updatedAt: NOW,
};

export const P2033_PASSAGES_SOURCE: NodeSourceMaterial = {
  nodeId: 'eng-sub-p2033-passages',
  sourceType: 'text',
  fileName: 'ตำรา P2033 ID Book - Practice Test 2 (Transcribed Passages)',
  rawText: `A-Level 82 English — Practice Test 2 (Full Highlightable Texts)
💡 ลากคลุมคำศัพท์ใดก็ได้ในบทอ่านด้านล่างแล้วกด "Save to Flashcards" เพื่อดึงความหมายและบันทึกลง Deck ทันที

[SECTION I: DIALOGUES]
Dialogue 1 (Extrovert vs Introvert):
Ronan: Nina, are you more of an extrovert or an introvert?
Nina: It's hard to tell for me, but I think that I'm an introvert. As I get older, I feel I don't think I'm like that anymore. What about you?
Ronan: I think sometimes I'm an introvert, and other times I can be an extrovert. But maybe the reverse of what you said. I feel like the older I get, the more irritated I feel / extroverted I become.
Nina: And do you think people can change? Maybe people seem to want to become more extroverted. It appears that society has this idea that extroverted people are often successful.
Ronan: An introverted individual can be outgoing at times, so it's as if they change, maybe for a few hours or the occasion. Yes, you can pretend and then go back.

Dialogue 2 (Job Vacancy):
Tony: I'm ringing to ask about the job vacancy advertised. I'd like to find out more details, if I may.
Lee: Oh, of course. How may I address you? / What sort of work is it? Is it a bell attendant? Yes, the number of hours for each day is flexible, but it needs to add up to ten hours a week.

Long Conversation (Generational Communication):
Jen: Nowadays, I have a look at it all the time because I have so many emails coming from my company. If you asked me two months ago, I would say I hardly check my emails because all the conversations I have are on Facebook or social media. I can't take it for granted / I make the most of them.
Todd: My generation was the fingers generation, so we used our fingers to type. As for the younger generation, you use your thumbs. And to me, it's really slow and just painstaking to communicate with your thumbs on the phone.

[SECTION II: READING]
Advertisement 1 (Classic Norway Cruise):
Explore the scenic coastline of Norway amidst the magnificent fjords in a Steffen Coastal Cruise trip from Trondheim to Bergen. Admire the ultra-modern architecture of the capital city Oslo and stroll around the European city of culture, Bergen. Experience one of the most scenic and steepest train journeys in the world, the Flam Railway.
Norway is a place that came straight out of an artist's imagination; with breathtaking fjords, stunning mountain ranges, and rugged coastline, this scenic place will surely take your breath away. Your astonishment wouldn't cease here; wait till you experience breathtaking vistas among the vast fjords. Both nature enthusiasts and urbanites will enjoy this excursion.

Review (Mazda MX-5 ND):
Beginning with build quality, the MX-5 ND's build is put together with great accuracy and a lot of plastic. That means there aren't any luxurious trims to be wary of when it starts to rain with the roof down, and it can weather those harsh Aussie UV rays in summer.
However, what really transforms the driving experience is the ability to quickly unlock the roof and throw it behind you at any given moment. You open up the light and remove the feeling of claustrophobia that the closed roof can bring. If you value the driving experience above all else, there's a reason why the MX-5 ND will be regarded as the holy grail of pure sports car experience.

News Report (Gujarat Bridge Collapse):
Nine people have been arrested over the collapse of a suspension bridge in India's western Gujarat state that killed at least 134 people. The suspects are all associated with Oreva, a Gujarat-based electrical appliances manufacturer that performed maintenance on the 230-meter-long bridge. The suspects are being investigated for culpable homicide not amounting to murder. Photos from the scene showed people gathering on the bank of the river beside the mangled metal walkway. Search efforts involving hundreds of personnel from disaster relief teams are set to resume. Families of the deceased will receive compensation. Officials expressed condolences after the tragedy.

Visuals (Stages of Grief & Caries Development):
Grief stages: Denial (Avoidance, confusion, elation, shock, fear) -> Anger (Frustration, irritation, anxiety) -> Bargaining (Struggling to find meaning) -> Depression (Overwhelmed, helplessness, hostility, flight) -> Acceptance.
Tooth decay: It is in the first stage of tooth decay that you can actually take measures to reverse the progression of the disease. Crucial is the first stage of decay when white spots appear on the enamel.

Article 1 (War & Global Wheat Supply):
In October 1914, the Ottoman Empire blockaded the Dardanelles Strait, the only route for Russian wheat to Britain and France. Losing over 20% of the global traded supply overnight set food markets ablaze. Wheat prices in Chicago, the international benchmark, leapt by another 45%.
Today after several poor harvests, frantic buying during the pandemic, and supply-chain issues, global stocks are 31% below average. It is the threat of embargoes from the West that has lit a bonfire to them.
The fallout from the war will be felt in three ways: disruption to current grain shipments, low or inaccessible future harvests, and withered production elsewhere. Planting would normally start imminently, yet lack of fertiliser and pesticides lowers yields. Sanctions imposed on Belarus as it cracked down on dissidents also hurt potash supply. As the war ravages the world's breadbasket, a calamity looms.

Article 2 (Zealandia — The Hidden 8th Continent):
In 1642, Abel Tasman had an unshakeable belief that there must be a large land mass in the southern hemisphere—pre-emptively named Terra Australis. His first encounter with the local Maori people did not go well: four Europeans died. Tasman named the fateful location Moordenaers (Murderers) Bay, with little sense of irony. Evidently it was hardly the commercial utopia he had envisaged.
In 2017, geologists announced their discovery of Zealandia. Though encyclopaedias had been adamant that there are just seven continents, there are eight after all. The catch is that 94% of it is underwater, thrusting out from oceanic depths. It had been hiding in plain sight all along. Continental crust is thicker than oceanic crust, but strained Zealandia stretched until the wafer-thin continent sank and became submerged under the sea. This enigmatic continent made Moordenaers Bay a misnomer, perplexing even geologists.

[SECTION III: WRITING & PARAGRAPH ORGANIZATION]
Amou Haji lived completely isolated from everyone in a small, dilapidated hut. Annus mirabilis refers to a year of especially significant events, commemorating two disparate events: naval victories and the Great Fire of London. Dryden's verse gained traction among the public, securing his appointment as poet laureate; he became a dominant figure. Reading is a cognitive, multifaceted process that stimulates the brain to function properly and foster ideas.
Taylor Swift removed a brief scene after accusations of being "fatphobic", sparking controversy and prompting its removal; some saw it as a miscalculation. Philosophers debate whether traits are inborn (nature) or shaped by nurture—Locke's tabula rasa. In the US, students may be penalized for skipping class, whereas European students take one comprehensive examination. Althusser distinguishes between repressive state apparatus (coercive brute force) and ideological state apparatus (subtle implicit beliefs absorbed unawares).`,
  highlights: [
    { id: 'hl-pass-1', text: 'be wary of', color: 'amber', createdAt: NOW },
    { id: 'hl-pass-2', text: 'weather those harsh Aussie UV rays', color: 'sky', createdAt: NOW },
    { id: 'hl-pass-3', text: 'hiding in plain sight', color: 'emerald', createdAt: NOW },
    { id: 'hl-pass-4', text: 'gain traction', color: 'rose', createdAt: NOW },
  ],
  tickedVocabLines: [],
  updatedAt: NOW,
};

export const P2033_PASSAGES_SUMMARY: StructuredSummary = {
  nodeId: 'eng-sub-p2033-passages',
  bigPicture:
    'บทอ่านจริงทั้งหมดของข้อสอบ Practice Test 2 (P2033) ถูกถอดข้อความไว้ครบเพื่อให้คุณลากคลุมคำที่ไม่รู้จักและกด "Save to Flashcards" ได้โดยตรงจากเนื้อเรื่อง พร้อมระบบค้นหาคำแปลและ Synonyms อัตโนมัติ',
  subtopicOutline: [
    {
      id: 'out-p2p-1',
      title: '1. Dialogues & Everyday Idioms',
      summary: 'บทสนทนาเรื่องบุคลิกภาพ (extrovert/introvert), การสมัครงาน (vacancy/address), และการสื่อสารข้ามรุ่น',
    },
    {
      id: 'out-p2p-2',
      title: '2. Ads, Reviews, News & Articles',
      summary: 'โฆษณาล่องเรือนอร์เวย์, รีวิว Mazda MX-5, ข่าวสะพานถล่มอินเดีย, วิกฤตข้าวสาลีโลก และทวีปที่ 8 Zealandia',
    },
    {
      id: 'out-p2p-3',
      title: '3. Academic & Writing Passages',
      summary: 'บทความ John Dryden, ประโยชน์ของการอ่าน, ปมถกเถียง nature vs nurture และแนวคิด Althusser',
    },
  ],
  whatsNext: [
    {
      id: 'next-p2p-1',
      label: 'P2033 Test 2: High-Yield Vocab',
      targetNodeId: 'eng-sub-p2033-test2',
      rationale: 'ไปหน้าทบทวน 65 Flashcards ที่คัดไว้ให้แล้วพร้อมโหมด Flip Card',
    },
  ],
  takeaways: [
    {
      id: 'tk-p2p-1',
      text: 'วิธีใช้งานเร็วที่สุด: ลากคลุมคำศัพท์ใดก็ได้ในฝั่งซ้าย → กด "Save to Flashcards" แอปจะดึงความหมายและ Synonyms จาก Dictionary ให้อัตโนมัติ',
      pinned: true,
    },
    {
      id: 'tk-p2p-2',
      text: 'ถ้าอยากจดคำศัพท์ระหว่างเขียน GoodNotes: สลับไปแท็บ GoodNotes Pad แล้วพิมพ์คำศัพท์ในช่อง Quick Vocab ด้านบนเพื่อเพิ่มการ์ดพร้อมวางลงบนกระดาษทันที',
      pinned: true,
    },
  ],
  updatedAt: NOW,
};

export const P2033_PASSAGES_VISUAL: VisualAid = {
  id: 'vis-eng-p2033-passages',
  nodeId: 'eng-sub-p2033-passages',
  sectionKey: 'overview',
  title: 'P2033 Test 2 — Reading & Inference Flow',
  caption:
    'What to look for: จับ Main Idea, คำบอก Attitude (wary / condemnatory), และคำที่ถูกนำมา paraphrase ในคำถาม (เช่น mysterious → enigmatic)',
  sourceType: 'svg_generated',
  svgPresetId: 'eng-rhetoric',
  attribution: 'Curated from ตำรา P2033 ID Book (Test 2)',
  pinned: true,
  queryUsed: 'P2033 Reading Passages Analysis',
  variantIndex: 0,
  updatedAt: NOW,
};

export const P2033_SOURCE: NodeSourceMaterial = {
  nodeId: 'eng-sub-p2033-test2',
  sourceType: 'text',
  fileName: 'ตำรา P2033 ID Book - Practice Test 2.pdf',
  rawText: `A-Level 82 English — Practice Test 2 (P2033) Vocabulary Digest (65 Words & Traps)

SECTION I: SPEAKING, PHRASAL VERBS & IDIOMS (Pages 38–44)
- extrovert / introvert (n): คนเปิดเผยชอบเข้าสังคม / คนเก็บตัวชอบอยู่กับตัวเอง
- irritated (adj): หงุดหงิด, รำคาญใจ
- vacancy (n): ตำแหน่งงานว่าง ("ask about the job vacancy advertised")
- address (v): เรียกชื่อ/ขานนาม หรือจัดการปัญหา ("How may I address you?")
- add up to (phr v): รวมแล้วเท่ากับ ("needs to add up to ten hours a week")
- make up for (phr v): ชดเชยสิ่งที่ขาดหายไป
- put across (phr v): สื่อสารความคิดให้คนอื่นเข้าใจชัดเจน
- a blessing in disguise (idiom): โชคร้ายที่กลายเป็นโชคดีภายหลัง
- get out of hand (idiom): เกินการควบคุม
- pull one's leg (idiom): อำเล่น, ล้อเล่น
- bring up (phr v): หยิบยกประเด็นขึ้นมาพูด ("I brought that up because...")
- take as read (idiom): ถือว่าเข้าใจตรงกันแล้วโดยไม่ต้องอธิบายซ้ำ
- take for granted (idiom): มองข้ามคุณค่า คิดว่าต้องได้เสมอ
- painstaking (adj): ที่ต้องใช้ความละเอียดรอบคอบและความพยายามสูง
- You can say that again (idiom): เห็นด้วยสุด ๆ (พูดอีกก็ถูกอีก)

SECTION II: REVIEWS, NEWS & ARTICLES (Pages 45–66)
- amidst (prep): ท่ามกลาง
- scenic / astonishment (adj/n): ทิวทัศน์งดงาม / ความประหลาดใจอย่างยิ่ง
- cease (v): หยุดลง, ยุติ ("Your astonishment wouldn't cease here")
- architectural / legacy (adj/n): เกี่ยวกับสถาปัตยกรรม / มรดกตกทอด
- urbanites (n): ชาวเมือง, คนเมือง
- excursion (n): การเดินทางท่องเที่ยวระยะสั้น
- deteriorate (v): เสื่อมโทรม, แย่ลง
- wary (adj): ระมัดระวัง, ระแวง ("nothing to be wary of" / attitude = Wary)
- weather (v): ทนทาน/ฝ่าฟันสภาพเลวร้าย ("weather those harsh Aussie UV rays")
- claustrophobia (n): อาการกลัวที่แคบ
- manufacturer / personnel (n): บริษัทผู้ผลิต / บุคลากร
- culpable homicide (n): การทำให้ผู้อื่นถึงแก่ความตายโดยไม่เจตนาไตร่ตรอง (ต่างจาก murder)
- mangled (adj): บิดเบี้ยวยับเยิน ("mangled metal walkway")
- aftermath (n): ผลพวงที่ตามมาหลังเหตุร้าย/ภัยพิบัติ
- compensation (n): ค่าชดเชย/เงินเยียวยา
- sabotage (v): ก่อวินาศกรรม, แอบทำลาย
- condolences (n): คำแสดงความเสียใจ/ไว้อาลัย
- deceased / perished (adj/v): ผู้เสียชีวิต / ล้มตายจากภัยพิบัติ
- pondering / consoling / reassuring (adj): ครุ่นคิด / ปลอบใจ / ทำให้คลายกังวล
- avoidance / frustration / anxiety (n): การหลีกเลี่ยง / ความคับข้องใจ / ความวิตกกังวล
- hostility / elation (n): ความเป็นปรปักษ์ / ความปีติยินดี
- progression / reverse (n/v): การลุกลาม / ย้อนกลับหรือยับยั้ง
- set ablaze (idiom): จุดไฟเผา หรือทำให้ปั่นป่วนพุ่งกระฉูด ("set food markets ablaze")
- blockade / benchmark (v/n): ปิดล้อมเส้นทาง / มาตรฐานอ้างอิง
- frantic / disruption / inaccessible (adj/n): ตื่นตระหนกเร่งรีบ / การหยุดชะงัก / เข้าถึงไม่ได้
- embargoes / sanctions (n): การคว่ำบาตร/มาตรการลงโทษทางเศรษฐกิจ
- fallout (n): ผลกระทบด้านลบที่ตามมา ("fallout from the war")
- withered (adj): เหี่ยวเฉา, ทรุดลง ("withered production")
- imminently (adv): ในไม่ช้า, จวนจะเกิดขึ้น
- dissidents (n): ผู้เห็นต่างทางการเมือง
- ravages / calamity / looms (literary): ทำลายล้าง / มหันตภัย / คืบคลานใกล้เข้ามา
- besieged (v): ถูกล้อมโจมตี/ปิดล้อม
- detrimental (adj): เป็นอันตราย, ส่งผลเสีย ("detrimental to global farming")
- condemnatory (adj): ที่ประณามตำหนิอย่างรุนแรง
- pre-emptively (adv): ล่วงหน้า, ชิงตั้งชื่อ/ลงมือก่อน
- envisaged (v): จินตนาการ/คาดภาพไว้ ("utopia he had envisaged")
- adamant (adj): ยืนกรานแน่วแน่ไม่ยอมเปลี่ยน ("adamant that there are just seven continents")
- submerged (adj): จมอยู่ใต้น้ำ
- hiding in plain sight (idiom): ซ่อนอยู่ตรงหน้าชัดเจนแต่ไม่มีใครสังเกต
- enigmatic (adj): ลึกลับชวนพิศวง
- misnomer (n): ชื่อเรียกที่ตั้งผิดไปจากความจริง
- perplexing (adj): ชวนสับสนงุนงง
- brutality / casualty / ensuing / aboriginal: ความโหดร้าย / ผู้บาดเจ็บเสียชีวิต / ที่ตามมา / ชนพื้นเมืองดั้งเดิม

SECTION III: WRITING & PARAGRAPH ORG (Pages 67–73)
- abnormal / dilapidated / devastated (adj): ผิดปกติ / ทรุดโทรมผุพัง / แตกสลายพังพินาศ
- epidemic / commemorates / subsequent (n/v/adj): โรคระบาด / รำลึกถึง / ที่เกิดตามมาภายหลัง
- disparate (adj): แตกต่างกันอย่างสิ้นเชิง ("two disparate events")
- single out (phr v): คัดเลือกให้โดดเด่นออกมาเป็นพิเศษ
- gain traction (idiom): เริ่มได้รับความนิยม/แรงสนับสนุน
- dominant (adj): มีอิทธิพลโดดเด่นเหนือใคร
- beneficial / cognitive / multifaceted / stimulate / foster: เป็นประโยชน์ / เกี่ยวกับกระบวนการคิด / หลายแง่มุม / กระตุ้น / บ่มเพาะ
- accusations / controversy / prompting / miscalculation: ข้อกล่าวหา / ประเด็นโต้แย้ง / กระตุ้นให้เกิด / การประเมินพลาด
- inborn / tabula rasa (adj/n): ติดตัวมาแต่กำเนิด / กระดานชนวนว่างเปล่า
- comprehensive / penalized (adj/v): ครอบคลุมรอบด้าน / ถูกลงโทษปรับ
- repressive / coercive / subtle / implicit / unawares: กดขี่บังคับ / บีบบังคับขู่เข็ญ / แยบยลลึกซึ้ง / โดยนัย / โดยไม่รู้ตัว`,
  highlights: [
    { id: 'hl-p2033-1', text: 'You can say that again', color: 'rose', createdAt: NOW },
    { id: 'hl-p2033-2', text: 'weather', color: 'amber', createdAt: NOW },
    { id: 'hl-p2033-3', text: 'adamant', color: 'sky', createdAt: NOW },
    { id: 'hl-p2033-4', text: 'gain traction', color: 'emerald', createdAt: NOW },
  ],
  tickedVocabLines: ['adamant', 'You can say that again', 'culpable homicide', 'misnomer'],
  updatedAt: NOW,
};

export const P2033_SUMMARY: StructuredSummary = {
  nodeId: 'eng-sub-p2033-test2',
  bigPicture:
    'ชุดข้อสอบ Practice Test 2 (P2033) เน้นคำศัพท์กับดักที่ความหมายต่างจากที่ใช้ในชีวิตประจำวัน (เช่น weather ที่เป็นกริยา = ทนทาน, address = เรียกขาน, You can say that again = เห็นด้วยมาก) ควบคู่กับศัพท์ข่าวระดับ C1/C2 และคำบอกน้ำเสียงผู้เขียน (Tone/Attitude) อย่าง wary, condemnatory, enigmatic, misnomer และ subtle',
  subtopicOutline: [
    {
      id: 'out-p2033-1',
      title: '1. Speaking Idioms & Phrasal Verbs (ข้อ 1–20)',
      summary: 'กับดักสำนวนสนทนา: take for granted, take as read, a blessing in disguise, get out of hand, bring up และ put across',
    },
    {
      id: 'out-p2033-2',
      title: '2. News & Academic C1/C2 Lexis (ข้อ 21–60)',
      summary: 'ศัพท์ข่าวและบทความสงคราม/ธรณีวิทยา: embargoes, fallout, ravages, calamity, looms, adamant, submerged, enigmatic, misnomer',
    },
    {
      id: 'out-p2033-3',
      title: '3. Writing Collocations & Tone Adjectives (ข้อ 61–80)',
      summary: 'ศัพท์บทความวิชาการและการเรียงย่อหน้า: disparate, gain traction, single out, multifaceted, dilapidated, coercive, subtle',
    },
  ],
  whatsNext: [
    {
      id: 'next-p2033-u1',
      label: 'Unit 1: Speaking Idioms & Phrasal Verbs',
      targetNodeId: P2033_CH_IDS.ch1Speaking,
      rationale: 'แยกท่องเฉพาะ 11 คำจาก Section I Speaking (หน้า 38–44)',
    },
    {
      id: 'next-p2033-u2',
      label: 'Unit 2: Ads, Car Review & Bridge News',
      targetNodeId: P2033_CH_IDS.ch2ReadingNews,
      rationale: 'แยกท่อง 19 คำจากโฆษณานอร์เวย์ รีวิว Mazda MX-5 และข่าวสะพานอินเดีย',
    },
    {
      id: 'next-p2033-u3',
      label: 'Unit 3: Wheat Crisis & Zealandia',
      targetNodeId: P2033_CH_IDS.ch3Articles,
      rationale: 'แยกท่อง 25 ศัพท์ C1/C2 จากบทความสงครามข้าวสาลีและทวีป Zealandia',
    },
    {
      id: 'next-p2033-u4',
      label: 'Unit 4: Writing & Academic Logic',
      targetNodeId: P2033_CH_IDS.ch4Writing,
      rationale: 'แยกท่อง 10 คำพบบ่อยในข้อสอบ Cloze & Paragraph Organization',
    },
    {
      id: 'next-p2033-1',
      label: 'P2033 Test 2: Full Passages',
      targetNodeId: 'eng-sub-p2033-passages',
      rationale: 'อ่านบทความเต็มทุกหน้าแล้วลากคลุมคำศัพท์ใหม่ ๆ เข้า Flashcards ได้ทันที',
    },
  ],
  takeaways: [
    {
      id: 'tk-p2033-1',
      text: 'ระวังคำหน้าตาคุ้นแต่เป็นคนละ Part of Speech ในข้อสอบ: weather (v) = ทนทาน/ฝ่าฟัน, address (v) = เรียกชื่อ/แก้ไข, fallout (n) = ผลพวงทางลบ',
      pinned: true,
    },
    {
      id: 'tk-p2033-2',
      text: 'กลุ่ม Attitude/Tone ที่ออกบ่อยในข้อ 37 & 52: wary (ระแวดระวัง), condemnatory (ประณาม), pondering (ครุ่นคิด), reassuring (ปลอบใจให้มั่นใจ)',
      pinned: true,
    },
    {
      id: 'tk-p2033-3',
      text: 'สำนวน Speaking ที่แปลตรงตัวไม่ได้เด็ดขาด: "You can say that again" = เห็นด้วยอย่างยิ่ง, "take that as read" = ถือว่าเข้าใจตรงกันแล้ว',
      pinned: true,
    },
  ],
  updatedAt: NOW,
};

export const P2033_VISUAL: VisualAid = {
  id: 'vis-eng-p2033',
  nodeId: 'eng-sub-p2033-test2',
  sectionKey: 'overview',
  title: 'P2033 Test 2 — Vocab & Exam Trap Map',
  caption:
    'What to look for: แยกกลุ่มคำศัพท์ออกเป็น 4 หมวดที่ออกสอบ A-Level 82 บ่อยที่สุด (1) Idioms/Phrasal Verbs (2) Dual-Meaning Words (3) News/Geopolitics C1 Words และ (4) Tone & Attitude Adjectives',
  sourceType: 'svg_generated',
  svgPresetId: 'dynamic-concept',
  attribution: 'Curated from ตำรา P2033 ID Book (Test 2)',
  pinned: true,
  queryUsed: 'P2033 Test 2 A-Level English Vocabulary',
  variantIndex: 0,
  updatedAt: NOW,
};

export const P2033_CHAPTER_SOURCES: Record<string, NodeSourceMaterial> = {
  [P2033_CH_IDS.ch1Speaking]: {
    nodeId: P2033_CH_IDS.ch1Speaking,
    sourceType: 'text',
    fileName: 'P2033 Test 2 • Unit 1: Speaking (pp.38–44)',
    rawText: `Unit 1: Speaking Idioms, Phrasal Verbs & Conversation Traps (Pages 38–44)
- extrovert / introvert (n): คนเปิดเผยชอบเข้าสังคม / คนเก็บตัวชอบอยู่กับตัวเอง
- vacancy (n): ตำแหน่งงานว่าง ("ask about the job vacancy advertised")
- address (v): เรียกชื่อ/ขานนาม หรือจัดการปัญหา ("How may I address you?")
- add up to (phr v): รวมแล้วเท่ากับ ("needs to add up to ten hours a week")
- make up for (phr v): ชดเชยสิ่งที่ขาดหายไป/ผิดพลาด
- put across (phr v): สื่อสารความคิดให้ผู้ฟังเข้าใจชัดเจน
- a blessing in disguise (idiom): เรื่องที่ดูเหมือนโชคร้ายแต่กลายเป็นดีภายหลัง
- take as read (idiom): ถือว่าเข้าใจตรงกันแล้วโดยไม่ต้องอธิบายซ้ำ
- take for granted (idiom): มองข้ามคุณค่า คิดว่าต้องได้อยู่เสมอ
- painstaking (adj): ที่ต้องใช้ความละเอียดรอบคอบและความพยายามสูง (ไม่ใช่เจ็บปวด!)
- You can say that again (idiom): เห็นด้วยอย่างยิ่ง (พูดอีกก็ถูกอีก!)`,
    highlights: [
      { id: 'hl-ch1-1', text: 'You can say that again', color: 'rose', createdAt: NOW },
      { id: 'hl-ch1-2', text: 'painstaking', color: 'amber', createdAt: NOW },
    ],
    tickedVocabLines: ['You can say that again', 'take as read', 'painstaking'],
    updatedAt: NOW,
  },
  [P2033_CH_IDS.ch2ReadingNews]: {
    nodeId: P2033_CH_IDS.ch2ReadingNews,
    sourceType: 'text',
    fileName: 'P2033 Test 2 • Unit 2: Ads, Review & News (pp.45–57)',
    rawText: `Unit 2: Ads, Mazda MX-5 Review, Visuals & Gujarat Bridge News (Pages 45–57)
- amidst / scenic / astonishment / cease: ท่ามกลาง / ทิวทัศน์งดงาม / ความทึ่ง / หยุดลง
- urbanites (n): ชาวเมือง, คนที่ใช้ชีวิตในเมืองใหญ่
- deteriorate (v): เสื่อมโทรมลง, แย่ลงเรื่อย ๆ
- be wary of (adj): ระมัดระวัง, ไม่ไว้วางใจเต็มที่ (คำตอบ Attitude ข้อ 52!)
- weather (v): ทนทานต่อ/ฝ่าฟันสภาพเลวร้าย ("weather those harsh Aussie UV rays")
- claustrophobia (n): อาการกลัวหรืออึดอัดในที่แคบ
- culpable homicide (n): การทำให้ผู้อื่นเสียชีวิตโดยมีเหตุรับผิด (ต่างจาก murder)
- mangled / aftermath / sabotage: บิดเบี้ยวยับเยิน / ผลพวงหลังภัยพิบัติ / ก่อวินาศกรรม
- legacy / personnel / compensation / condolences: มรดกตกทอด / บุคลากร / ค่าชดเชย / คำแสดงความอาลัย
- deceased / perished: ผู้เสียชีวิต / ล้มตายจากภัยพิบัติ
- pondering / consoling / reassuring: ครุ่นคิด / ปลอบประโลม / ทำให้คลายกังวล
- hostility / elation: ความเป็นปรปักษ์ / ความปีติยินดี`,
    highlights: [
      { id: 'hl-ch2-1', text: 'weather', color: 'amber', createdAt: NOW },
      { id: 'hl-ch2-2', text: 'culpable homicide', color: 'rose', createdAt: NOW },
    ],
    tickedVocabLines: ['be wary of', 'weather', 'culpable homicide'],
    updatedAt: NOW,
  },
  [P2033_CH_IDS.ch3Articles]: {
    nodeId: P2033_CH_IDS.ch3Articles,
    sourceType: 'text',
    fileName: 'P2033 Test 2 • Unit 3: Wheat & Zealandia Articles (pp.58–66)',
    rawText: `Unit 3: Global Wheat Crisis & Zealandia Articles (Pages 58–66)
- set ablaze / blockade / benchmark: ทำให้ปั่นป่วนพุ่งกระฉูด / ปิดล้อม / มาตรฐานอ้างอิง
- frantic / disruption / inaccessible: ตื่นตระหนกอลหม่าน / การหยุดชะงัก / เข้าถึงไม่ได้
- embargoes / sanctions / fallout: การคว่ำบาตรทางการค้า / ผลพวงด้านลบจากสงคราม
- withered / imminently / dissidents: เหี่ยวเฉาทรุดลง / ในไม่ช้า / ผู้เห็นต่างทางการเมือง
- ravages / calamity / looms: ทำลายล้าง / มหันตภัย / คืบคลานใกล้เข้ามา
- detrimental / condemnatory: ส่งผลเสียหายร้ายแรง / น้ำเสียงประณามตำหนิ
- pre-emptively / envisaged / adamant: ชิงตั้งไว้ล่วงหน้า / วาดภาพคาดการณ์ / ยืนกรานแน่วแน่
- hiding in plain sight (idiom): อยู่ตรงหน้าชัดเจนแต่ไม่มีใครสังเกตพบ
- enigmatic / misnomer: ลึกลับชวนพิศวง / ชื่อเรียกที่ตั้งผิดไปจากความจริง
- parallels / brutality / casualty / ensuing / aboriginal / indebted: คล้ายคลึงกัน / ความโหดร้าย / ผู้เสียชีวิต / ที่ตามมาติด ๆ / พื้นเมืองดั้งเดิม / เป็นหนี้บุญคุณ`,
    highlights: [
      { id: 'hl-ch3-1', text: 'adamant', color: 'sky', createdAt: NOW },
      { id: 'hl-ch3-2', text: 'misnomer', color: 'rose', createdAt: NOW },
    ],
    tickedVocabLines: ['adamant', 'misnomer', 'calamity'],
    updatedAt: NOW,
  },
  [P2033_CH_IDS.ch4Writing]: {
    nodeId: P2033_CH_IDS.ch4Writing,
    sourceType: 'text',
    fileName: 'P2033 Test 2 • Unit 4: Writing & Philosophy (pp.67–73)',
    rawText: `Unit 4: Writing, Cloze & Paragraph Organization (Pages 67–73)
- dilapidated / disparate / gain traction / subtle: ทรุดโทรมผุพัง / ต่างกันสุดขั้ว / เริ่มได้รับความนิยม / แยบยลลึกซึ้ง
- epidemic / commemorates / subsequent: โรคระบาด / รำลึกเชิดชู / ที่เกิดตามมาภายหลัง
- cognitive / multifaceted / stimulate / foster: เกี่ยวกับการรู้จำ / หลายมิติรอบด้าน / กระตุ้น / บ่มเพาะส่งเสริม
- controversy / prompting: ประเด็นโต้แย้งอื้อฉาว / กระตุ้นให้รีบดำเนินการ
- inborn / nurture: ติดตัวมาแต่กำเนิด (nature) / การเลี้ยงดูสภาพแวดล้อม (nurture)
- comprehensive / penalized: ครอบคลุมรอบด้าน / ถูกลงโทษปรับ
- coercive / implicit / unawares: บังคับขู่เข็ญ / แฝงเร้นโดยนัย / โดยไม่รู้ตัว`,
    highlights: [
      { id: 'hl-ch4-1', text: 'gain traction', color: 'emerald', createdAt: NOW },
      { id: 'hl-ch4-2', text: 'coercive', color: 'amber', createdAt: NOW },
    ],
    tickedVocabLines: ['disparate', 'gain traction', 'coercive'],
    updatedAt: NOW,
  },
};

export const P2033_CHAPTER_SUMMARIES: Record<string, StructuredSummary> = {
  [P2033_CH_IDS.ch1Speaking]: {
    nodeId: P2033_CH_IDS.ch1Speaking,
    bigPicture: 'รวมคำศัพท์และสำนวนกับดักจาก Section I Speaking (หน้า 38–44) ที่แปลตรงตัวไม่ได้ เช่น You can say that again, take as read, painstaking และ address',
    subtopicOutline: [
      { id: 'u1-o1', title: '1. Social & Work Dialogue Lexis', summary: 'extrovert/introvert, vacancy, address (ขานเรียกอย่างสุภาพ)' },
      { id: 'u1-o2', title: '2. Phrasal Verbs & Spoken Idioms', summary: 'add up to vs make up for vs put across; You can say that again' },
    ],
    whatsNext: [
      { id: 'u1-n1', label: 'Unit 2: Ads, Car Review & Bridge News', targetNodeId: P2033_CH_IDS.ch2ReadingNews, rationale: 'ต่อบทที่ 2 สำหรับศัพท์อ่านข่าวและ Tone/Attitude' },
    ],
    takeaways: [
      { id: 'u1-t1', text: 'painstaking = ใช้ความละเอียดอดทนสูง (อย่าแปลว่าเจ็บปวด!) และ take as read = รู้กันอยู่แล้วโดยไม่ต้องพูดซ้ำ', pinned: true },
    ],
    updatedAt: NOW,
  },
  [P2033_CH_IDS.ch2ReadingNews]: {
    nodeId: P2033_CH_IDS.ch2ReadingNews,
    bigPicture: 'คำศัพท์จากโฆษณาล่องเรือนอร์เวย์ รีวิวรถ Mazda MX-5 ข่าวสะพานอินเดียถล่ม และแผนภาพจิตวิทยา (หน้า 45–57) เน้นคำสองหน้าที่และคำบอกน้ำเสียง',
    subtopicOutline: [
      { id: 'u2-o1', title: '1. Descriptive & Review Verbs', summary: 'weather (ทนทาน), amidst, cease, urbanites, claustrophobia' },
      { id: 'u2-o2', title: '2. News Reporting & Legal Terms', summary: 'culpable homicide, mangled, aftermath, sabotage, condolences, perished' },
    ],
    whatsNext: [
      { id: 'u2-n1', label: 'Unit 3: Wheat Crisis & Zealandia', targetNodeId: P2033_CH_IDS.ch3Articles, rationale: 'ไปต่อบทที่ 3 สำหรับบทความยาว C1/C2' },
    ],
    takeaways: [
      { id: 'u2-t1', text: 'สังเกต culpable homicide not amounting to murder ในข่าว ช่วยตัด choice หลอกข้อ 34 ได้ทันที', pinned: true },
    ],
    updatedAt: NOW,
  },
  [P2033_CH_IDS.ch3Articles]: {
    nodeId: P2033_CH_IDS.ch3Articles,
    bigPicture: 'ศัพท์ระดับ C1/C2 จากบทความวิกฤตข้าวสาลีโลกและการค้นพบทวีปที่ 8 Zealandia (หน้า 58–66) ที่ออกข้อสอบ Paraphrase และ Tone ถี่ที่สุด',
    subtopicOutline: [
      { id: 'u3-o1', title: '1. War, Trade & Crisis Imagery', summary: 'set ablaze, embargoes, sanctions, fallout, withered, ravages, calamity, looms' },
      { id: 'u3-o2', title: '2. Exploration & Academic Inference', summary: 'pre-emptively, envisaged, adamant, hiding in plain sight, enigmatic, misnomer' },
    ],
    whatsNext: [
      { id: 'u3-n1', label: 'Unit 4: Writing & Academic Logic', targetNodeId: P2033_CH_IDS.ch4Writing, rationale: 'ปิดท้ายด้วยบทที่ 4 ศัพท์ Writing & Philosophy' },
    ],
    takeaways: [
      { id: 'u3-t1', text: 'detrimental ต้องตามด้วย "to" และ condemnatory = ประณาม vs wary = ระแวดระวัง', pinned: true },
    ],
    updatedAt: NOW,
  },
  [P2033_CH_IDS.ch4Writing]: {
    nodeId: P2033_CH_IDS.ch4Writing,
    bigPicture: 'รวมคำศัพท์เชิงวิชาการ ตรรกะ และ collocation จาก Section III Writing & Paragraph Organization (หน้า 67–73) สำหรับตัดช้อยส์เร็ว',
    subtopicOutline: [
      { id: 'u4-o1', title: '1. High-Frequency Writing Collocations', summary: 'gain traction, spark controversy, prompt action, multifaceted, foster ideas' },
      { id: 'u4-o2', title: '2. Philosophy & Social Theory', summary: 'inborn vs nurture, comprehensive vs penalized, coercive, implicit, unawares' },
    ],
    whatsNext: [
      { id: 'u4-n1', label: 'Unit 1: Speaking Idioms & Phrasal Verbs', targetNodeId: P2033_CH_IDS.ch1Speaking, rationale: 'วนกลับไปทบทวน Unit 1 เพื่อรอบถัดไป' },
    ],
    takeaways: [
      { id: 'u4-t1', text: 'แยก comprehensive (ครอบคลุมรอบด้าน) ออกจาก comprehensible (เข้าใจได้) เสมอใน Writing', pinned: true },
    ],
    updatedAt: NOW,
  },
};

export const P2033_CHAPTER_VISUALS: Record<string, VisualAid[]> = {
  [P2033_CH_IDS.ch1Speaking]: [
    {
      id: 'vis-p2033-ch1',
      nodeId: P2033_CH_IDS.ch1Speaking,
      sectionKey: 'overview',
      title: 'Unit 1 — Speaking Idioms & Phrasal Trap Contrast',
      caption: 'What to look for: จับคู่เปรียบเทียบ take as read vs take for granted และ add up to vs make up for',
      sourceType: 'svg_generated',
      svgPresetId: 'eng-rhetoric',
      attribution: 'P2033 Unit 1 • Speaking',
      pinned: true,
      queryUsed: 'Unit 1 Speaking idioms contrast',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  [P2033_CH_IDS.ch2ReadingNews]: [
    {
      id: 'vis-p2033-ch2',
      nodeId: P2033_CH_IDS.ch2ReadingNews,
      sectionKey: 'overview',
      title: 'Unit 2 — Tone & News Vocabulary Polarity',
      caption: 'What to look for: แยกกลุ่มคำบอกอารมณ์/ท่าที (wary, pondering, consoling, hostility, elation)',
      sourceType: 'svg_generated',
      svgPresetId: 'eng-rhetoric',
      attribution: 'P2033 Unit 2 • Reading & News',
      pinned: true,
      queryUsed: 'Unit 2 Tone news attitude vocabulary',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  [P2033_CH_IDS.ch3Articles]: [
    {
      id: 'vis-p2033-ch3',
      nodeId: P2033_CH_IDS.ch3Articles,
      sectionKey: 'overview',
      title: 'Unit 3 — Crisis Cause-Effect & Paraphrase Map',
      caption: 'What to look for: เชื่อมคำอุปมาวิกฤต (set ablaze → fallout → calamity) และคำ Paraphrase ในข้อสอบจริง',
      sourceType: 'svg_generated',
      svgPresetId: 'dynamic-concept',
      attribution: 'P2033 Unit 3 • C1/C2 Articles',
      pinned: true,
      queryUsed: 'Unit 3 Wheat crisis Zealandia paraphrase',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  [P2033_CH_IDS.ch4Writing]: [
    {
      id: 'vis-p2033-ch4',
      nodeId: P2033_CH_IDS.ch4Writing,
      sectionKey: 'overview',
      title: 'Unit 4 — Academic Argument & Contrast Framework',
      caption: 'What to look for: โครงสร้างเปรียบเทียบ Inborn (Nature) vs Nurture และ Coercive vs Implicit Control',
      sourceType: 'svg_generated',
      svgPresetId: 'eng-rhetoric',
      attribution: 'P2033 Unit 4 • Writing & Logic',
      pinned: true,
      queryUsed: 'Unit 4 Academic writing collocations contrast',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
};

function mkCard(
  id: string,
  nodeId: string,
  word: string,
  context: string,
  meaning: string,
  synonyms: string[],
  nuance: string
): Flashcard {
  return {
    id,
    nodeId,
    word,
    context,
    meaning,
    synonyms,
    nuance,
    status: 'still_learning',
    reviewCount: 0,
    createdAt: NOW,
  };
}

export const P2033_FLASHCARDS: Flashcard[] = [
  mkCard('fc-p2033-01', P2033_CH_IDS.ch1Speaking, 'vacancy', "I'm ringing to ask about the job vacancy advertised. (Dialogue 2, p.39)", 'ตำแหน่งงานว่าง / ห้องว่างที่เปิดรับ (noun)', ['opening', 'available position', 'post'], 'ระวังสับสนกับคำว่า vacation (วันหยุด) — vacancy มาจาก vacant (ว่าง)'),
  mkCard('fc-p2033-02', P2033_CH_IDS.ch1Speaking, 'address (someone)', 'How may I address you? — Tony. (Q5, p.40)', 'เรียกชื่อหรือขานนามอย่างสุภาพ (หรือใช้แปลว่า จัดการแก้ไขปัญหา ก็ได้)', ['call', 'refer to', 'tackle'], 'ใน Part 1 Speaking แปลว่า "จะให้เรียกคุณว่าอะไรดี" ไม่ได้แปลว่าที่อยู่'),
  mkCard('fc-p2033-03', P2033_CH_IDS.ch1Speaking, 'add up to', 'Yes, the number of hours for each day is flexible, but it needs to add up to ten hours a week. (Q8, p.40)', 'รวมยอดแล้วได้เท่ากับ / คิดเป็นทั้งหมด (phrasal verb)', ['total', 'amount to', 'come to'], 'เทียบกับ choice หลอก: make up for (ชดเชย), put across (สื่อสารให้เข้าใจ)'),
  mkCard('fc-p2033-04', P2033_CH_IDS.ch1Speaking, 'make up for', 'Phrasal verb distractor in Q8 (p.40)', 'ชดเชยหรือทดแทนสิ่งที่ขาดหายไป/ผิดพลาด', ['compensate for', 'offset', 'atone for'], 'ใช้บ่อยมากใน Conversation และ Cloze Test ของ A-Level'),
  mkCard('fc-p2033-05', P2033_CH_IDS.ch1Speaking, 'put (something) across', 'Phrasal verb distractor in Q8 (p.40)', 'สื่อสารหรือถ่ายทอดความคิดให้ผู้ฟังเข้าใจอย่างชัดเจน', ['convey', 'communicate', 'get across'], 'มักเจอคู่กับ ideas, message หรือ point'),
  mkCard('fc-p2033-06', P2033_CH_IDS.ch1Speaking, 'a blessing in disguise', 'Idiom option in Q11 (p.41)', 'เรื่องที่ตอนแรกดูเหมือนโชคร้าย แต่กลับส่งผลดีในภายหลัง', ['silver lining', 'hidden advantage'], 'สำนวนมาตรฐาน A-Level — contrast กับ get out of hand (คุมไม่อยู่) และ pull our legs (ล้อเล่น)'),
  mkCard('fc-p2033-07', P2033_CH_IDS.ch1Speaking, 'take (something) as read', 'Idiom option in Q14 (p.43)', 'ถือว่าทุกคนรู้/เห็นพ้องต้องกันอยู่แล้วโดยไม่ต้องอธิบายซ้ำ', ['assume', 'accept without question'], 'สำนวนค่อนข้างยากและเจอในข้อสอบสาย British/A-Level ต่างจาก take for granted'),
  mkCard('fc-p2033-08', P2033_CH_IDS.ch1Speaking, 'take (something) for granted', "I can't take it for granted. (Q15, p.43)", 'มองข้ามคุณค่า หรือทึกทักว่าสิ่งนั้นจะอยู่กับเราตลอดไปโดยไม่ต้องรักษา', ['undervalue', 'presume', 'expect automatically'], 'ระวังความต่าง: take as read (รู้กันอยู่แล้ว) vs take for granted (ไม่เห็นคุณค่า)'),
  mkCard('fc-p2033-09', P2033_CH_IDS.ch1Speaking, 'painstaking', "And to me, it's really slow and just painstaking to communicate with your thumbs on the phone. (p.43)", 'ที่ต้องใช้ความพยายาม ความอดทน และความละเอียดอย่างมาก (ไม่ได้แปลว่า "เจ็บปวด")', ['meticulous', 'tedious', 'laborious'], 'กับดักคำหน้าตาเหมือน pain! แปลว่า "ต้องบรรจงทำอย่างเหน็ดเหนื่อย"'),
  mkCard('fc-p2033-10', P2033_CH_IDS.ch1Speaking, 'You can say that again', 'Correct idiom response option in Q20 (p.44)', 'เห็นด้วยอย่างยิ่ง / พูดอีกก็ถูกอีก!', ['I completely agree', 'definitely', 'absolutely'], 'กับดักคลาสสิก! ห้ามแปลตรงตัวว่า "พูดซ้ำอีกรอบสิ"'),
  mkCard('fc-p2033-11', P2033_CH_IDS.ch2ReadingNews, 'amidst', 'Explore the scenic coastline of Norway amidst the magnificent fjords. (Adv 1, p.45)', 'ท่ามกลาง (ภาษาเขียนที่เป็นทางการหรือสละสลวยกว่า among)', ['among', 'surrounded by', 'in the middle of'], 'พบบ่อยในโฆษณาท่องเที่ยวและบทความพรรณนา'),
  mkCard('fc-p2033-12', P2033_CH_IDS.ch2ReadingNews, 'cease', "Your astonishment wouldn't cease here; wait till you experience... (Adv 1, p.45)", 'หยุดลง, ยุติ, สิ้นสุด (verb)', ['stop', 'end', 'halt', 'terminate'], 'Tone ทางการกว่า stop — เช่น cease to exist'),
  mkCard('fc-p2033-13', P2033_CH_IDS.ch2ReadingNews, 'urbanites', 'Both nature enthusiasts and urbanites will enjoy this tour package. (Q23, p.46)', 'ชาวเมือง, คนที่ใช้ชีวิตในเมืองใหญ่', ['city dwellers', 'metropolitans'], 'รากศัพท์ urban (เมือง) + -ite (ผู้คน/สมาชิก)'),
  mkCard('fc-p2033-14', P2033_CH_IDS.ch2ReadingNews, 'deteriorate', "Pets' health significantly deteriorates after the consumption of gluten. (Q26, p.48)", 'เสื่อมโทรมลง, แย่ลงเรื่อย ๆ', ['worsen', 'decline', 'degrade'], 'ใช้ได้ทั้งกับสุขภาพ สภาพแวดล้อม และความสัมพันธ์'),
  mkCard('fc-p2033-15', P2033_CH_IDS.ch2ReadingNews, 'be wary of', "There aren't any luxurious trims to be wary of when it starts to rain. (Review, p.49 / Q52)", 'ระมัดระวัง, ระแวง, ไม่ไว้วางใจเต็มที่', ['cautious', 'guarded', 'suspicious', 'vigilant'], 'เป็นคำตอบ Attitude ยอดฮิตใน A-Level (ข้อ 52 ก็มีคำนี้!)'),
  mkCard('fc-p2033-16', P2033_CH_IDS.ch2ReadingNews, 'weather (a storm / UV rays)', '…and it can weather those harsh Aussie UV rays in summer. (Review, p.49)', 'ทนทานต่อ, ฝ่าฟัน, ยืนหยัดผ่านพ้น (verb)', ['withstand', 'endure', 'survive', 'resist'], 'กับดัก Part of Speech! หลัง can ต้องเป็น Verb แปลว่า "ทนทานต่อ"'),
  mkCard('fc-p2033-17', P2033_CH_IDS.ch2ReadingNews, 'claustrophobia', 'You open up the light and remove the feeling of claustrophobia that the closed roof can bring. (Review, p.49)', 'อาการกลัวหรืออึดอัดในที่แคบ (adj: claustrophobic ใน Q29)', ['fear of confined spaces'], 'รากศัพท์ Latin claustrum (พื้นที่ปิด) + phobia (ความกลัว)'),
  mkCard('fc-p2033-18', P2033_CH_IDS.ch2ReadingNews, 'culpable homicide', 'The suspects are being investigated for culpable homicide not amounting to murder. (News, p.52)', 'การทำให้ผู้อื่นเสียชีวิตโดยมีเหตุให้ต้องรับผิด (แต่ยังไม่ถึงขั้นฆาตกรรมโดยเจตนาไตร่ตรอง)', ['manslaughter', 'unlawful killing'], 'ตัวช่วยตัด choice ข้อ 34 ที่หลอกว่า equal to committing murder!'),
  mkCard('fc-p2033-19', P2033_CH_IDS.ch2ReadingNews, 'mangled', '…people gathering on the bank of the river beside the mangled metal walkway. (News, p.52)', 'บิดเบี้ยว ยับเยิน พังเสียหายจนเสียรูปทรง', ['twisted', 'crushed', 'distorted', 'wrecked'], 'ภาพจำข่าวอุบัติเหตุ/โครงสร้างพัง'),
  mkCard('fc-p2033-20', P2033_CH_IDS.ch2ReadingNews, 'aftermath', 'The aftermath of the Gujarat Bridge collapse. (Q33, p.53)', 'ผลพวงหรือสถานการณ์ที่ตามมาหลังเหตุการณ์ร้ายแรง/ภัยพิบัติ', ['consequences', 'repercussions', 'wake'], 'มักเป็น Main Idea ของข่าวที่เล่าเหตุการณ์หลังเกิดภัยพิบัติ'),
  mkCard('fc-p2033-21', P2033_CH_IDS.ch2ReadingNews, 'sabotage', 'They were tasked by Oreva to sabotage the suspension bridge. (Q34, p.53)', 'ก่อวินาศกรรม หรือจงใจทำลายลับหลัง (verb/noun)', ['wreck', 'undermine', 'vandalize'], 'Choice หลอกใน Q34 เพราะความจริงเกิดจากความบกพร่องของการซ่อมบำรุง'),
  mkCard('fc-p2033-22', P2033_CH_IDS.ch2ReadingNews, 'condolences', 'I express my condolences to the families of the citizens who lost their lives. (News, p.53)', 'คำแสดงความเสียใจ/ความอาลัยต่อการสูญเสีย (มักใช้รูปพหูพจน์)', ['sympathy', 'commiseration', 'compassion'], 'ใช้คู่กับ verb express / offer / send condolences to...'),
  mkCard('fc-p2033-23', P2033_CH_IDS.ch2ReadingNews, 'deceased / perished', '…per family of the deceased (p.53) / Of the people perished on Sunday… (Q38, p.54)', 'deceased = ผู้วายชนม์ (ทางการ); perish = ล้มตาย/สูญเสียชีวิต', ['late', 'departed', 'died', 'succumbed'], 'ศัพท์ข่าวระดับ C1 ที่แทนคำว่า dead / died'),
  mkCard('fc-p2033-24', P2033_CH_IDS.ch2ReadingNews, 'pondering / consoling / reassuring', 'Words characterizing Narendra Modi toward the disaster EXCEPT… (Q37, p.54)', 'pondering = ครุ่นคิดไตร่ตรอง | consoling = ปลอบประโลม | reassuring = ทำให้คลายกังวล', ['contemplating', 'comforting', 'encouraging'], 'ข้อสอบ Tone/Attitude ชอบเอาคำกริยาเติม -ing มาถามข้อไหน NOT/EXCEPT'),
  mkCard('fc-p2033-25', P2033_CH_IDS.ch3Articles, 'set (something) ablaze', '…losing over 20% of the global traded supply of the crop overnight set food markets ablaze. (Art 1, p.58)', 'จุดไฟเผา หรือเปรียบเปรยว่า "ทำให้ปั่นป่วน/ราคาพุ่งกระฉูดรุนแรง"', ['ignite', 'trigger turmoil', 'skyrocket'], 'คำอุปมาต่อเนื่องในย่อหน้า 2: "lit a bonfire" และ "the flames are higher"'),
  mkCard('fc-p2033-26', P2033_CH_IDS.ch3Articles, 'embargoes', 'But this time it is the threat of embargoes from the West that has lit a bonfire… (Art 1, p.58)', 'มาตรการคว่ำบาตรหรือคำสั่งห้ามค้าขาย/ส่งออกสินค้ากับประเทศใดประเทศหนึ่ง', ['trade bans', 'sanctions', 'blockades'], 'ใช้คู่กับ sanctions ในบริบทข่าวเศรษฐกิจและการเมือง'),
  mkCard('fc-p2033-27', P2033_CH_IDS.ch3Articles, 'fallout', 'The fallout from the war will be felt in three ways… (Art 1, p.58)', 'ผลกระทบด้านลบที่ตามมาอย่างรุนแรง', ['repercussions', 'aftermath', 'consequences'], 'นิยมใช้ในข่าวเศรษฐกิจ การเมือง และวิกฤตการณ์'),
  mkCard('fc-p2033-28', P2033_CH_IDS.ch3Articles, 'withered', '…and withered production in other parts of the world. (Art 1, p.58)', 'เหี่ยวเฉา, หดตัว, ซบเซา/ลดลงอย่างมาก', ['shrunken', 'diminished', 'dwindled'], 'ใช้ได้ทั้งกับพืชที่เหี่ยวเฉาและผลผลิต/เศรษฐกิจที่หดตัว'),
  mkCard('fc-p2033-29', P2033_CH_IDS.ch3Articles, 'imminently', 'Spring crops… the planting of which would normally start imminently… (Art 1, p.59)', 'ในอีกไม่ช้า, จวนเจียนจะเกิดขึ้นเต็มที', ['shortly', 'soon', 'impendingly'], 'adj: imminent (ที่ใกล้จะเกิด เช่น imminent danger)'),
  mkCard('fc-p2033-30', P2033_CH_IDS.ch3Articles, 'dissidents', '…sanctions imposed in 2021 on Belarus… as it cracked down on dissidents. (Art 1, p.59)', 'ผู้เห็นต่างทางการเมืองหรือผู้ต่อต้านนโยบายรัฐ', ['protesters', 'dissenters', 'opposition critics'], 'มักเจอคู่กับ crack down on (ปราบปราม)'),
  mkCard('fc-p2033-31', P2033_CH_IDS.ch3Articles, 'ravages / calamity / looms', "As it ravages the world's breadbasket, a calamity looms. (Art 1, p.59)", 'ravage = ทำลายล้างยับเยิน | breadbasket = แหล่งปลูกธัญพืชสำคัญ | calamity = มหันตภัย | loom = คืบคลานเข้ามาคุกคาม', ['devastates', 'catastrophe', 'impends'], 'ประโยคปิดระดับ C2! อัดแน่นด้วยคำศัพท์ 4 คำรวดในประโยคเดียว'),
  mkCard('fc-p2033-32', P2033_CH_IDS.ch3Articles, 'detrimental', "How a hike in fertilizers' price is detrimental to global farming sector. (Q51, p.61)", 'ที่เป็นอันตรายหรือส่งผลเสียหายอย่างมาก (ตามด้วย preposition "to")', ['harmful', 'damaging', 'adverse'], 'คำคู่บุญข้อสอบ: detrimental to + N.'),
  mkCard('fc-p2033-33', P2033_CH_IDS.ch3Articles, 'condemnatory', 'Attitude option in Q52 (p.61)', 'ที่มีน้ำเสียงตำหนิ ประณาม หรือกล่าวโทษอย่างรุนแรง', ['disapproving', 'censorious', 'denouncing'], 'รากศัพท์ condemn (ประณาม) — แยกให้ออกระหว่าง Wary กับ Condemnatory'),
  mkCard('fc-p2033-34', P2033_CH_IDS.ch3Articles, 'pre-emptively', '…pre-emptively named Terra Australis—to balance out their own continent in the North. (Art 2, p.62)', 'ไว้ล่วงหน้า, ชิงลงมือก่อนที่จะเกิดขึ้นจริง', ['proactively', 'in advance', 'beforehand'], 'adj: pre-emptive (เช่น pre-emptive strike / measure)'),
  mkCard('fc-p2033-35', P2033_CH_IDS.ch3Articles, 'envisaged', '…evidently it was hardly the commercial utopia he had envisaged. (Art 2, p.62)', 'วาดภาพในใจ, จินตนาการถึงความเป็นไปได้ในอนาคต', ['envisioned', 'imagined', 'anticipated', 'foreseen'], 'เป็น verb ทางการที่ใช้บ่อยในบทความประวัติศาสตร์และนโยบาย'),
  mkCard('fc-p2033-36', P2033_CH_IDS.ch3Articles, 'adamant', "Though the world's encyclopaedias, maps, and search engines had been adamant that there are just seven continents… (Art 2, p.62)", 'ยืนกรานแน่วแน่ ไม่ยอมเปลี่ยนใจหรือยอมถอย', ['insistent', 'resolute', 'unyielding', 'steadfast'], 'มักตามด้วย that + clause หรือ about + N.'),
  mkCard('fc-p2033-37', P2033_CH_IDS.ch3Articles, 'hiding in plain sight', 'It had been hiding in plain sight all along. (Art 2, p.63 / Q57)', 'อยู่ตรงหน้าชัดเจนให้เห็นตลอดเวลา แต่กลับไม่มีใครสังเกตพบ', ['obvious yet overlooked', 'right under our noses'], 'สำนวนที่นำมาถามซ้ำใน Q57!'),
  mkCard('fc-p2033-38', P2033_CH_IDS.ch3Articles, 'enigmatic', 'The enigmatic southern continent of the world had yet to be discovered before Tasman’s voyage. (Q53, p.64)', 'ลึกลับ, ชวนพิศวง, ยากจะหยั่งรู้คำตอบ', ['mysterious', 'cryptic', 'puzzling'], 'n: enigma (ปริศนา) — ใช้ paraphrase คำว่า "largely mysterious" ในย่อหน้า 1'),
  mkCard('fc-p2033-39', P2033_CH_IDS.ch3Articles, 'misnomer', 'The name so-called Moordenaers (Murderers) Bay is a misnomer… (Q55, p.64)', 'ชื่อเรียกหรือฉายาที่ตั้งผิดหรือไม่ตรงกับความเป็นจริง', ['inaccurate name', 'wrong label'], 'สังเกต prefix mis- (ผิด) + nom- (ชื่อ เช่น nominal/nominate)'),
  mkCard('fc-p2033-40', P2033_CH_IDS.ch4Writing, 'dilapidated / disparate / gain traction / subtle', 'dilapidated hut (p.67), two disparate events (p.68), gained traction (Q68), subtle way (Q80)', 'dilapidated = ผุพัง | disparate = ต่างกันสุดขั้ว | gain traction = เริ่มเป็นที่ยอมรับ/มาแรง | subtle = แยบยล', ['rundown', 'distinct', 'gain momentum', 'nuanced'], '4 คำเด็ดจาก Section III Writing ที่ออกทั้ง Cloze และ Paragraph Organization'),
  // Extended B1-C1 pack from Test 2
  mkCard('fc-p2033-41', P2033_CH_IDS.ch1Speaking, 'extrovert / introvert', 'Are you more of an extrovert or an introvert? (Dialogue 1, p.38)', 'extrovert = คนเปิดเผยชอบเข้าสังคม | introvert = คนเก็บตัวชอบอยู่กับตัวเอง', ['outgoing person', 'reserved person'], 'คำพื้นฐานทางจิตวิทยาที่ออกสอบบ่อยทั้ง Speaking & Reading'),
  mkCard('fc-p2033-42', P2033_CH_IDS.ch2ReadingNews, 'scenic / astonishment', 'Explore the scenic coastline… Your astonishment wouldn’t cease here. (Adv 1, p.45)', 'scenic = ที่มีทิวทัศน์สวยงาม | astonishment = ความประหลาดใจอย่างยิ่ง', ['picturesque', 'amazement', 'wonder'], 'astonishment มีรากเดียวกับ astonish (ทำให้ทึ่ง)'),
  mkCard('fc-p2033-43', P2033_CH_IDS.ch2ReadingNews, 'legacy', '…a town that still carries the architectural legacy of British rule. (News, p.52)', 'มรดกตกทอด (ทางวัฒนธรรม สถาปัตยกรรม หรือประวัติศาสตร์)', ['heritage', 'inheritance', 'tradition'], 'ไม่ใช่มรดกเงินทองอย่างเดียว มักใช้กับผลพวงจากอดีต'),
  mkCard('fc-p2033-44', P2033_CH_IDS.ch2ReadingNews, 'personnel', 'Search efforts involving hundreds of personnel from state and national disaster relief teams. (News, p.52)', 'บุคลากร, เจ้าหน้าที่ (noun พหูพจน์เสมอ ไม่เติม -s)', ['staff', 'workforce', 'crew'], 'ระวังสับสนกับ personal (ส่วนตัว)'),
  mkCard('fc-p2033-45', P2033_CH_IDS.ch2ReadingNews, 'compensation', 'The families of the victims will receive compensation from the Relief Fund. (News, p.53)', 'เงินชดเชย, ค่าสินไหมทดแทน, การเยียวยา', ['reimbursement', 'reparation', 'indemnity'], 'v: compensate (ชดเชย)'),
  mkCard('fc-p2033-46', P2033_CH_IDS.ch2ReadingNews, 'hostility / elation', 'Denial: confusion, elation… Depression: helplessness, hostility. (Visual 1, p.55)', 'hostility = ความเป็นปรปักษ์/ก้าวร้าว | elation = ความดีใจลิงโลด', ['antagonism', 'euphoria', 'joy'], 'คู่คำศัพท์อารมณ์ในแผนภาพ Stages of Grief'),
  mkCard('fc-p2033-47', P2033_CH_IDS.ch3Articles, 'blockade', 'The Ottoman Empire blockaded the Dardanelles Strait. (Art 1, p.58)', 'ปิดล้อม (ทางเรือ/ทางบก) เพื่อตัดเส้นทางลำเลียง (verb/noun)', ['besiege', 'seal off', 'barricade'], 'เชื่อมโยงกับคำว่า besieged ในคำถามข้อ 46!'),
  mkCard('fc-p2033-48', P2033_CH_IDS.ch3Articles, 'benchmark', '…wheat prices in Chicago, the international benchmark… (Art 1, p.58)', 'เกณฑ์มาตรฐานอ้างอิงในการวัดผลหรือราคา', ['standard', 'yardstick', 'reference point'], 'ใช้บ่อยทั้งในข่าวเศรษฐกิจและการวิเคราะห์ข้อมูล'),
  mkCard('fc-p2033-49', P2033_CH_IDS.ch3Articles, 'frantic', '…frantic buying during the pandemic… (Art 1, p.58)', 'อย่างตื่นตระหนก, อลหม่าน, วุ่นวายเร่งรีบ', ['panicked', 'frenzied', 'desperate'], 'frantic buying = การแห่ซื้อกักตุนอย่างแตกตื่น'),
  mkCard('fc-p2033-50', P2033_CH_IDS.ch3Articles, 'disruption', '…disruption to current grain shipments… (Art 1, p.58)', 'การหยุดชะงัก, การขัดขวางทำให้ไม่ราบรื่น', ['interruption', 'disturbance', 'breakdown'], 'v: disrupt (ขัดขวาง/ทำให้เปลี่ยนโฉม)'),
  mkCard('fc-p2033-51', P2033_CH_IDS.ch3Articles, 'inaccessible', '…low or inaccessible future harvests… (Art 1, p.58)', 'ที่ไม่สามารถเข้าถึงได้หรือนำออกมาใช้งานไม่ได้', ['unreachable', 'unobtainable', 'cut off'], 'in- (ไม่) + access (เข้าถึง) + -ible'),
  mkCard('fc-p2033-52', P2033_CH_IDS.ch3Articles, 'sanctions', '…sanctions imposed in 2021 on Belarus… (Art 1, p.59)', 'มาตรการลงโทษ/คว่ำบาตรระหว่างประเทศ (หรือแปลว่า "อนุมัติ" ในบริบทกฎหมาย)', ['penalties', 'embargoes', 'restrictions'], 'ใช้คู่กับ verb impose (บังคับใช้) — impose sanctions on...'),
  mkCard('fc-p2033-53', P2033_CH_IDS.ch3Articles, 'parallels', '…the determination to locate Terra Australis by Tasman parallels the Ancient Romans’ expedition. (Q53, p.64)', 'คล้ายคลึงกัน, สอดคล้องเทียบเคียงกันได้ (verb/noun)', ['resembles', 'matches', 'mirrors'], 'ถ้าเป็น Verb แปลว่า "คู่ขนานหรือเหมือนกับ"'),
  mkCard('fc-p2033-54', P2033_CH_IDS.ch3Articles, 'brutality / casualty / ensuing', 'after facing brutality (Q54), casualty ensuing after the clash (Q55, p.64)', 'brutality = ความโหดร้ายทารุณ | casualty = ผู้บาดเจ็บ/เสียชีวิต | ensuing = ที่เกิดตามมาติด ๆ', ['cruelty', 'fatality', 'subsequent'], '3 คำยอดฮิตใน choice ข้อสอบ Reading ระดับ A-Level'),
  mkCard('fc-p2033-55', P2033_CH_IDS.ch3Articles, 'aboriginal', '…after the clash with the aboriginal people there. (Q55, p.64)', 'พื้นเมืองดั้งเดิม (ที่อาศัยอยู่ในดินแดนนั้นมาแต่โบราณ)', ['indigenous', 'native', 'original'], 'ใช้ paraphrase คำว่า local Maori people ในบทความ'),
  mkCard('fc-p2033-56', P2033_CH_IDS.ch3Articles, 'indebted', '…discusses how future discovery is indebted to it. (Q60, p.66)', 'เป็นหนี้บุญคุณ, เกิดขึ้นได้เพราะได้รับผล/ความช่วยเหลือจากสิ่งนั้น', ['owing to', 'grateful to', 'attributable to'], 'be indebted to + N.'),
  mkCard('fc-p2033-57', P2033_CH_IDS.ch4Writing, 'epidemic', 'In 1665, the bubonic epidemic known as the Great Plague broke out… (Passage 2, p.68)', 'โรคระบาดในวงกว้าง (เล็กกว่า pandemic ที่ระบาดทั่วโลก)', ['outbreak', 'plague', 'pestilence'], 'n/adj คู่กับ outbreak (การปะทุขึ้นของโรค)'),
  mkCard('fc-p2033-58', P2033_CH_IDS.ch4Writing, 'commemorates', '…his 1667 historical poem Annus Mirabilis, which commemorates two disparate events… (Passage 2, p.68)', 'ระลึกถึง, เชิดชูความทรงจำของเหตุการณ์หรือบุคคลสำคัญ', ['honors', 'memorializes', 'celebrates'], 'com- (ร่วม) + memor (ความจำ)'),
  mkCard('fc-p2033-59', P2033_CH_IDS.ch4Writing, 'subsequent', '…helped secure his subsequent appointments as poet laureate… (Passage 2, p.68)', 'ที่เกิดขึ้นตามมาในภายหลัง', ['following', 'later', 'ensuing'], 'adv: subsequently (ต่อมาภายหลัง)'),
  mkCard('fc-p2033-60', P2033_CH_IDS.ch4Writing, 'cognitive / multifaceted', 'Reading is a cognitive, multifaceted process… (Passage 3, p.70)', 'cognitive = เกี่ยวกับกระบวนการคิด/การรู้จำ | multifaceted = มีหลายมิติรอบด้าน', ['mental', 'intellectual', 'complex', 'versatile'], 'คำศัพท์วิชาการพบบ่อยในบทความจิตวิทยาและการศึกษา'),
  mkCard('fc-p2033-61', P2033_CH_IDS.ch4Writing, 'stimulate / foster', 'Our brain needs to be stimulated to function properly and foster ideas. (Passage 3 & Q74, p.70–71)', 'stimulate = กระตุ้นให้ตื่นตัว | foster = บ่มเพาะ/ส่งเสริมให้เติบโต', ['activate', 'encourage', 'nurture', 'cultivate'], 'foster ใช้บ่อยกับ ideas, innovation, creativity'),
  mkCard('fc-p2033-62', P2033_CH_IDS.ch4Writing, 'controversy / prompting', '…sparked controversy, prompting its removal from the clip… (Q76, p.71)', 'controversy = ข้อถกเถียง/เรื่องอื้อฉาว | prompt = กระตุ้นให้รีบดำเนินการ', ['dispute', 'debate', 'triggering', 'provoking'], 'spark controversy + prompt action เป็น collocation ข่าว'),
  mkCard('fc-p2033-63', P2033_CH_IDS.ch4Writing, 'inborn / nurture', '…certain traits are inborn… old argument over whether nature or nurture plays greater roles… (Q78, p.72)', 'inborn = ติดตัวมาแต่กำเนิด | nurture = การเลี้ยงดู/สภาพแวดล้อม', ['innate', 'hereditary', 'upbringing'], 'nature (พันธุกรรม) vs nurture (การเลี้ยงดู)'),
  mkCard('fc-p2033-64', P2033_CH_IDS.ch4Writing, 'comprehensive / penalized', '…comprehensive examination… may be penalized if they do not attend. (Q79, p.73)', 'comprehensive = ครอบคลุมรอบด้าน | penalize = ลงโทษ/หักคะแนน/ปรับ', ['thorough', 'all-inclusive', 'punish', 'discipline'], 'ระวังสับสน comprehensive กับ comprehensible (ที่เข้าใจได้)'),
  mkCard('fc-p2033-65', P2033_CH_IDS.ch4Writing, 'coercive / implicit / unawares', 'stronger in coercive force… implicit method, citizens absorb beliefs unawares. (Q80, p.73)', 'coercive = บังคับขู่เข็ญ | implicit = แฝงเร้นโดยนัย | unawares = โดยไม่รู้ตัว', ['forceful', 'implied', 'subconsciously'], '3 ศัพท์ปรัชญาการเมืองระดับ C1/C2 ในข้อสุดท้ายของข้อสอบ'),
];

export const P2033_CARD_CHAPTER_MAP: Record<string, string> = Object.fromEntries(
  P2033_FLASHCARDS.map((card) => [card.id, card.nodeId])
);
