import type {
  NodeSourceMaterial,
  StructuredSummary,
  StudyNode,
  VisualAid,
} from '../types/study';

export const BIO_LEGACY_SEED_TIMESTAMPS = new Set([1766840000000, 1766840000001]);
const NOW = 1766840000002;

export const BIO_EXTRA_CHAPTER_NODES: StudyNode[] = [
  {
    id: 'bio-ch-cell-energy',
    parentId: 'subj-biology',
    subject: 'biology',
    kind: 'chapter',
    title: 'บทที่ 1–4: ชีวโมเลกุล เซลล์ & พลังงาน',
    subtitle: 'Biomolecules, Transport, Division & Respiration',
    mastery: 'not_started',
    x: -990,
    y: -690,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'bio-ch-physiology',
    parentId: 'subj-biology',
    subject: 'biology',
    kind: 'chapter',
    title: 'บทที่ 7–10: สรีรวิทยามนุษย์และสัตว์',
    subtitle: 'Circulation, Immunity, Excretion, Nervous & Muscle',
    mastery: 'not_started',
    x: -490,
    y: -670,
    collapsed: false,
    order: 3,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'bio-ch-genetics-eco',
    parentId: 'subj-biology',
    subject: 'biology',
    kind: 'chapter',
    title: 'บทที่ 11–13: พันธุศาสตร์ วิวัฒนาการ & นิเวศ',
    subtitle: 'Mendel, Central Dogma, HWE, Speciation & Biomes',
    mastery: 'not_started',
    x: -150,
    y: -630,
    collapsed: false,
    order: 4,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const BIO_SUBTOPIC_NODES: StudyNode[] = [
  // UNIT 1: CELLULAR & MOLECULAR
  {
    id: 'bio-sub-biomolecules',
    parentId: 'bio-ch-cell-energy',
    subject: 'biology',
    kind: 'subtopic',
    title: '1. สารชีวโมเลกุล & เอนไซม์',
    subtitle: 'Macromolecules, Bonding, Km/Vmax & Inhibition',
    mastery: 'not_started',
    x: -1340,
    y: -980,
    collapsed: false,
    order: 0,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'bio-sub-cell-transport',
    parentId: 'bio-ch-cell-energy',
    subject: 'biology',
    kind: 'subtopic',
    title: '2. โครงสร้างเซลล์ & การลำเลียงผ่านเยื่อหุ้ม',
    subtitle: 'Organelles, Fluid Mosaic & Active/Bulk Flow',
    mastery: 'not_started',
    x: -1040,
    y: -980,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'bio-sub-cell-division',
    parentId: 'bio-ch-cell-energy',
    subject: 'biology',
    kind: 'subtopic',
    title: '3. วัฏจักรเซลล์ Mitosis & Meiosis',
    subtitle: 'G1-S-G2 Checkpoints, DNA 2C→4C & Crossing Over',
    mastery: 'not_started',
    x: -1340,
    y: -830,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'bio-sub-respiration',
    parentId: 'bio-ch-cell-energy',
    subject: 'biology',
    kind: 'subtopic',
    title: '4. การหายใจระดับเซลล์ (Respiration)',
    subtitle: 'Glycolysis, Krebs Cycle, ETC & Fermentation',
    mastery: 'not_started',
    x: -1040,
    y: -830,
    collapsed: false,
    order: 3,
    createdAt: NOW,
    updatedAt: NOW,
  },

  // UNIT 2 EXTENSIONS: PLANT BIOLOGY
  {
    id: 'bio-sub-plant-repro',
    parentId: 'bio-ch-transport',
    subject: 'biology',
    kind: 'subtopic',
    title: '5.3 การสืบพันธุ์พืชดอก & ฮอร์โมนพืช',
    subtitle: 'Double Fertilization 2n/3n & 5 Plant Hormones',
    mastery: 'not_started',
    x: -1390,
    y: -500,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'bio-sub-calvin-c4cam',
    parentId: 'bio-ch-photosynth',
    subject: 'biology',
    kind: 'subtopic',
    title: '6.2 Calvin Cycle & พืช C3 / C4 / CAM',
    subtitle: 'RuBisCO, Photorespiration & Carbon Adaptation',
    mastery: 'not_started',
    x: -1390,
    y: -240,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },

  // UNIT 3: HUMAN PHYSIOLOGY
  {
    id: 'bio-sub-digestion-circ-resp',
    parentId: 'bio-ch-physiology',
    subject: 'biology',
    kind: 'subtopic',
    title: '7. ย่อยอาหาร หมุนเวียนเลือด & หายใจ',
    subtitle: 'Enzymes, Cardiac ECG, Bohr Shift & Gas Transport',
    mastery: 'not_started',
    x: -720,
    y: -980,
    collapsed: false,
    order: 0,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'bio-sub-immune-excretion',
    parentId: 'bio-ch-physiology',
    subject: 'biology',
    kind: 'subtopic',
    title: '8. ระบบภูมิคุ้มกัน & ระบบขับถ่าย (ไต)',
    subtitle: 'B/T-Cell Memory, Nephron Countercurrent & ADH',
    mastery: 'not_started',
    x: -420,
    y: -980,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'bio-sub-nervous-endocrine',
    parentId: 'bio-ch-physiology',
    subject: 'biology',
    kind: 'subtopic',
    title: '9. ระบบประสาท สัมผัส พฤติกรรม & ต่อมไร้ท่อ',
    subtitle: 'Action Potential, Behavior & Homeostasis',
    mastery: 'not_started',
    x: -720,
    y: -830,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'bio-sub-muscle-repro',
    parentId: 'bio-ch-physiology',
    subject: 'biology',
    kind: 'subtopic',
    title: '10. การเคลื่อนที่ & ระบบสืบพันธุ์มนุษย์',
    subtitle: 'Sarcomere Sliding Filament, Gametogenesis & Cycle',
    mastery: 'not_started',
    x: -420,
    y: -830,
    collapsed: false,
    order: 3,
    createdAt: NOW,
    updatedAt: NOW,
  },

  // UNIT 4: GENETICS, EVOLUTION & ECOLOGY
  {
    id: 'bio-sub-genetics',
    parentId: 'bio-ch-genetics-eco',
    subject: 'biology',
    kind: 'subtopic',
    title: '11. พันธุศาสตร์ อณูพันธุศาสตร์ & ไบโอเทค',
    subtitle: 'Mendel Extensions, Central Dogma, Lac Operon & HWE',
    mastery: 'not_started',
    x: -110,
    y: -980,
    collapsed: false,
    order: 0,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'bio-sub-evolution-biodiv',
    parentId: 'bio-ch-genetics-eco',
    subject: 'biology',
    kind: 'subtopic',
    title: '12. วิวัฒนาการ & ความหลากหลายทางชีวภาพ',
    subtitle: 'Natural Selection, Speciation, Cladistics & Phyla',
    mastery: 'not_started',
    x: 180,
    y: -980,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'bio-sub-ecology',
    parentId: 'bio-ch-genetics-eco',
    subject: 'biology',
    kind: 'subtopic',
    title: '13. นิเวศวิทยา & พลวัตประชากร',
    subtitle: '10% Energy Pyramid, N-Cycle, Biomes & S/J Curves',
    mastery: 'not_started',
    x: 40,
    y: -830,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const BIO_CURRICULUM_SOURCES: Record<string, NodeSourceMaterial> = {
  'bio-ch-cell-energy': {
    nodeId: 'bio-ch-cell-energy',
    sourceType: 'text',
    rawText: `หน่วยที่ 1: พื้นฐานชีวเคมี เซลล์ และการสร้างพลังงาน (A-Level Biology บทที่ 1–4)

ภาพรวมโครงสร้างบทเรียน:
1. สารชีวโมเลกุล & เอนไซม์ → พันธะเคมีหลักของสิ่งมีชีวิต (Glycosidic, Peptide, Ester, Phosphodiester) และจลนศาสตร์ของเอนไซม์
2. โครงสร้างเซลล์ & เยื่อหุ้มเซลล์ → บทบาทออร์แกเนลล์เดี่ยว/คู่/ไร้เยื่อหุ้ม และกลไกผ่านเข้าออกเยื่อหุ้มแบบใช้/ไม่ใช้ ATP
3. วัฏจักรเซลล์ & การแบ่งเซลล์ → Checkpoints, S-phase DNA 2C→4C, Mitosis vs Meiosis และความผิดปกติ Nondisjunction
4. การหายใจระดับเซลล์ → การสลายกลูโคสจาก Cytosol สู่ Cristae ไมโทคอนเดรีย (Glycolysis → Link → Krebs → ETC)`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-ch-transport': {
    nodeId: 'bio-ch-transport',
    sourceType: 'text',
    rawText: `หน่วยที่ 2A: เนื้อเยื่อพืช การลำเลียงน้ำ/อาหาร การสืบพันธุ์พืชดอก & ฮอร์โมนพืช

สาระสำคัญ:
- 5.1 Xylem & Cohesion-Tension: โครงสร้างราก ลำต้น ใบ (พืชใบเลี้ยงคู่ vs เดี่ยว), Casparian strip, และแรงดึงจากการคายน้ำ
- 5.2 Phloem Mass Flow: การโหลดซูโครสเข้า Companion cell และ Sieve tube element ด้วย H+ co-transport
- 5.3 การสืบพันธุ์พืชดอก & ฮอร์โมนพืช: การสลับรุ่น (2n Sporophyte ↔ n Gametophyte), ปฏิสนธิซ้อน (2n Zygote + 3n Endosperm), และฮอร์โมนพืช 5 กลุ่มหลัก`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-ch-photosynth': {
    nodeId: 'bio-ch-photosynth',
    sourceType: 'text',
    rawText: `หน่วยที่ 2B: การสังเคราะห์ด้วยแสง (Photosynthesis: Light Reaction & Calvin / C3-C4-CAM)

สาระสำคัญ:
- 6.1 ปฏิกิริยาใช้แสง (Light-Dependent Reaction) บน Thylakoid membrane: Photolysis น้ำ, PSII → ETC → PSI (Non-cyclic สร้าง ATP+NADPH+O2 vs Cyclic สร้างเฉพาะ ATP)
- 6.2 วัฏจักรคัลวิน (Carbon Fixation) ใน Stroma + เปรียบเทียบพืช C3, C4 (Kranz anatomy), และ CAM (เปิดปากใบกลางคืน)`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-ch-physiology': {
    nodeId: 'bio-ch-physiology',
    sourceType: 'text',
    rawText: `หน่วยที่ 3: กายวิภาคและสรีรวิทยาของมนุษย์และสัตว์ (A-Level Biology บทที่ 7–10)

สาระสำคัญ:
- บทที่ 7: การย่อยอาหาร, หัวใจ & วงจรหัวใจ (ECG, ความดันเลือด), การแลกเปลี่ยนแก๊ส & Bohr Shift ของฮีโมโกลบิน
- บทที่ 8: ภูมิคุ้มกัน (Innate vs Adaptive B/T cell) และหน่วยไต (Ultrafiltration, Countercurrent Loop of Henle, ADH)
- บทที่ 9: เซลล์ประสาท & Action Potential (−70 → +30 mV), อวัยวะรับสัมผัส, และฮอร์โมนรักษาดุลยภาพ
- บทที่ 10: การหดตัวกล้ามเนื้อลาย (Sarcomere Sliding Filament), ระบบสืบพันธุ์และรอบเดือน 28 วัน`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-ch-genetics-eco': {
    nodeId: 'bio-ch-genetics-eco',
    sourceType: 'text',
    rawText: `หน่วยที่ 4: พันธุศาสตร์ วิวัฒนาการ ความหลากหลายทางชีวภาพ และนิเวศวิทยา (บทที่ 11–13)

สาระสำคัญ:
- บทที่ 11: กฎเมนเดล, ส่วนขยายยีน, DNA Replication/Transcription/Translation, Lac Operon, ไบโอเทค (PCR/CRISPR), และสมดุล Hardy–Weinberg
- บทที่ 12: การคัดเลือกโดยธรรมชาติ, การเกิดสปีชีส์ใหม่ (Allopatric vs Sympatric), อนุกรมวิธานและ Cladogram
- บทที่ 13: การถ่ายทอดพลังงาน 10%, วัฏจักรคาร์บอน–ไนโตรเจน, ไบโอม, และการเติบโตประชากร J/S Curves`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-biomolecules': {
    nodeId: 'bio-sub-biomolecules',
    sourceType: 'text',
    rawText: `บทที่ 1: สารชีวโมเลกุล (Biological Molecules) และการทำงานของเอนไซม์

1. คาร์โบไฮเดรต (Carbohydrates — พันธะ Glycosidic bond):
- Monosaccharide: Glucose, Fructose, Galactose (C6H12O6) และ Pentose (Ribose/Deoxyribose ใน RNA/DNA)
- Disaccharide: Maltose (Glu+Glu, α-1,4), Sucrose (Glu+Fru — Non-reducing sugar!), Lactose (Glu+Gal, β-1,4)
- Polysaccharide: Starch (Amylose ขดเกลียว α-1,4 + Amylopectin แตกกิ่ง α-1,6), Glycogen (แตกถี่กว่ามาก เก็บในตับ/กล้ามเนื้อสัตว์), Cellulose (β-1,4 glucose พลิกสลับ 180° เป็นเส้นใยแข็งแรง พืชใช้สร้างผนังเซลล์)

2. โปรตีน (Proteins — พันธะ Peptide bond จากหมู่ -COOH + -NH2):
- 4 ระดับโครงสร้าง: Primary (ลำดับกรดอะมิโน พันธะเปปไทด์) → Secondary (α-helix, β-pleated sheet ด้วย H-bond) → Tertiary (พับ 3 มิติด้วย Hydrophobic, Ionic, Disulfide bridge -S-S-, H-bond กำหนดรูปร่าง Active site!) → Quaternary (≥2 Polypeptide จับกัน เช่น Hemoglobin)
- Denaturation: ความร้อน/กรด-เบสจัด ทำลายโครงสร้าง 2°, 3°, 4° (แต่ไม่ทำลาย Primary!)

3. ลิพิด (Lipids — พันธะ Ester bond):
- Triglyceride (Glycerol 1 + Fatty acid 3): ให้พลังงาน ~9 kcal/g; อิ่มตัวไม่มีพันธะคู่ (แข็งที่อุณหภูมิห้อง) vs ไม่อิ่มตัวมี C=C งอสาย
- Phospholipid: มีหัว Hydrophilic (Phosphate) + หาง Hydrophobic (2 Fatty acid) → เกิด Bilayer
- Steroid: วงแหวนคาร์บอน 4 วง (Cholesterol คุมความไหลของเยื่อหุ้ม, ฮอร์โมนเพศ, น้ำดี)

4. กรดนิวคลีอิก (DNA & RNA — พันธะ Phosphodiester bond):
- Nucleotide = Phosphate + น้ำตาล 5C + Nitrogenous base (Purine 2 วง: A, G | Pyrimidine 1 วง: C, T, U)
- กฎ Chargaff ใน DNA สายคู่: A=T (2 H-bonds), C≡G (3 H-bonds), สายวิ่งสวนทิศ Antiparallel (5'→3' กับ 3'→5')

[[fig:svg/bio-illust-biomolecules|รูปที่ 1.1: เปรียบเทียบวงแหวนน้ำตาล α vs β-Glucose, โครงสร้างโปรตีน 4 ระดับ, ฟอสโฟลิพิด และคู่เบส DNA]]

5. เอนไซม์ (Enzymes & Kinetics):
- ลดพลังงานกระตุ้น (Ea) โดยไม่เปลี่ยนแปลง ΔH และไม่ถูกใช้หมดไป; อธิบายด้วย Induced-Fit Model
- Competitive Inhibitor: โครงสร้างคล้ายซับสเตรต แย่งจับ Active site → Km สูงขึ้น (จับแย่ลง) แต่ Vmax เท่าเดิมถ้าเติม [S] มากพอ
- Non-competitive Inhibitor: จับ Allosteric site → เปลี่ยนรูป Active site → Vmax ลดลง แต่ Km เท่าเดิม (เติม [S] เพิ่มก็แก้ไม่ได้)

[[fig:svg/bio-biomolecules-enzyme|รูปที่ 1.2: กราฟอัตราเร็วเอนไซม์เปรียบเทียบ Normal vs Competitive (Km เพิ่ม) vs Non-Competitive (Vmax ลด)]]`,
    highlights: [
      { id: 'hl-bio-mol1', text: 'Sucrose (Glu+Fru — Non-reducing sugar!)', color: 'emerald', createdAt: NOW },
      { id: 'hl-bio-mol2', text: 'Vmax เท่าเดิมถ้าเติม [S] มากพอ', color: 'amber', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-cell-transport': {
    nodeId: 'bio-sub-cell-transport',
    sourceType: 'text',
    rawText: `บทที่ 2: โครงสร้างเซลล์ กล้องจุลทรรศน์ และการลำเลียงสารผ่านเยื่อหุ้มเซลล์

1. กล้องจุลทรรศน์ & การคำนวณ:
- กำลังขยาย (M) = ขนาดภาพ (I) / ขนาดจริง (A); 1 mm = 1,000 μm = 1,000,000 nm
- Light Microscope: ดูเซลล์มีชีวิตได้, Resolution ~200 nm | TEM: ตัดบาง ดูโครงสร้างภายในเซลล์ (~0.2 nm) | SEM: ดูผิว 3 มิติ (ต้องทำให้ตายและเคลือบโลหะ)

2. จำแนกออร์แกเนลล์ตามเยื่อหุ้ม:
- ไม่มีเยื่อหุ้ม: Ribosome (70S ใน Prokaryote/Mitochondria/Chloroplast vs 80S ใน Cytosol Eukaryote), Centrosome (Centriole สร้าง Spindle fiber — พืชชั้นสูงไม่มี!), Cytoskeleton (Microfilament, Intermediate filament, Microtubule 9+2 ใน Cilia/Flagella)
- เยื่อหุ้ม 1 ชั้น: RER (สังเคราะห์โปรตีนส่งออก/เยื่อหุ้ม), SER (สร้างลิพิด/สเตียรอยด์, กำจัดสารพิษตับ, เก็บ Ca2+), Golgi Apparatus (ดัดแปลง-เติมน้ำตาล-แพ็กเวสิเคิล), Lysosome (เอนไซม์ไฮโดรไลติก pH กรด ย่อยเชื้อโรค/Autophagy — พบเด่นในสัตว์), Peroxisome (Catalase สลาย H2O2), Vacuole
- เยื่อหุ้ม 2 ชั้น: Nucleus (มี Nuclear pore + Nucleolus สร้าง rRNA), Mitochondria & Chloroplast (มี Circular DNA + 70S Ribosome → หลักฐาน Endosymbiotic Theory!)

[[fig:img/bio-cell-membrane|รูปที่ 2.1: ภาพตัดขวางเซลล์ยูคาริโอต (RER → Golgi → Vesicle) พร้อมซูมโครงสร้าง Fluid Mosaic Bilayer และ Na⁺/K⁺ Pump]]

3. เยื่อหุ้มเซลล์ & การลำเลียงสาร:
- Fluid Mosaic Model: Phospholipid bilayer แทรกด้วย Protein, Cholesterol (คุม Fluidity), Glycoprotein/Glycolipid (ตัวรับ/ระบุตัวตน)
- Passive Transport (ตามเกรเดียนต์ ไม่ใช้ ATP): Simple Diffusion (O2, CO2, ละลายไขมัน), Facilitated Diffusion (Channel/Carrier เช่น Aquaporin, GLUT), Osmosis (จาก Ψ น้ำสูง/เจือจาง → Ψ ต่ำ/เข้มข้น; เซลล์พืชในสารละลาย Hypertonic จะเกิด Plasmolysis, ใน Hypotonic จะเต่ง Turgid ไม่แตกเพราะมี Cell wall)
- Active Transport (ต้านเกรเดียนต์ ใช้ ATP): เช่น Na+/K+ ATPase ปั๊ม 3 Na+ ออก : 2 K+ เข้า
- Bulk Transport (ใช้ ATP + Vesicle): Phagocytosis ("กิน" ของแข็ง), Pinocytosis ("ดื่ม" ของเหลว), Receptor-mediated endocytosis, Exocytosis (หลั่งสารสื่อประสาท/ฮอร์โมนโปรตีน)

[[fig:svg/bio-membrane-transport|รูปที่ 2.2: สรุป 4 กลไกลำเลียงสารผ่านเยื่อหุ้ม (Passive Diffusion vs Facilitated vs Active Pump vs Vesicle)]]`,
    highlights: [
      { id: 'hl-bio-cell1', text: '70S ใน Prokaryote/Mitochondria/Chloroplast vs 80S ใน Cytosol Eukaryote', color: 'sky', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-cell-division': {
    nodeId: 'bio-sub-cell-division',
    sourceType: 'text',
    rawText: `บทที่ 3: วัฏจักรเซลล์ (Cell Cycle), Mitosis, Meiosis และความแปรผันทางพันธุกรรม

1. Interphase (เตรียมพร้อม 90% ของเวลาทั้งหมด):
- G1 phase: สังเคราะห์โปรตีน-ออร์แกเนลล์, โตเต็มที่ (DNA = 2C), ผ่าน G1 Checkpoint ถ้าไม่แบ่งต่อจะพักใน G0 (เช่น เซลล์ประสาท)
- S phase (Synthesis): จำลอง DNA แบบ Semiconservative (DNA 2C → 4C) และจำลอง Centrosome *ข้อสอบออกบ่อย: จำนวนโครโมโซม (แท่ง/ชุด 2n) ยังเท่าเดิม แต่มียอด Chromatid เพิ่มเป็น 2 เท่า!*
- G2 phase: เตรียมเอนไซม์และโปรตีน Tubulin ก่อนเข้า M phase

2. Mitosis (2n → 2n × 2 เซลล์, เหมือนเดิม 100% — ซ่อมแซม/เติบโต/ไม่อาศัยเพศ):
- Prophase: Chromatin หดตัว, Nuclear envelope สลาย, Spindle ก่อตัว
- Metaphase (จุดเช็ก M Checkpoint): โครโมโซมเรียงเดี่ยวที่ Metaphase plate, Kinetochore จับ Spindle
- Anaphase: Centromere แยก → Sister chromatids ถูกดึงแยกไปขั้ว (ตอนนี้ 1 chromatid นับเป็น 1 chromosome ชั่วคราว!)
- Telophase & Cytokinesis: สัตว์เกิด Cleavage furrow (Actin ring) vs พืชสร้าง Cell plate จาก Golgi vesicle

[[fig:svg/bio-cell-cycle-dna|รูปที่ 3.1: กราฟปริมาณ DNA (2C → 4C) ตลอด G₁–S–G₂ และความต่างของ Mitosis (2n) vs Meiosis (n)]]

3. Meiosis (2n → n × 4 เซลล์, ลดโครโมโซมครึ่งหนึ่ง & สร้างความหลากหลาย):
- Meiosis I (Reduction division): Prophase I เกิด Synapsis จับคู่ Homologous (Bivalent/Tetrad) แล้วเกิด Crossing over ที่ Chiasma; Metaphase I เรียงคู่กลางเซลล์ (Independent Assortment); Anaphase I แยก Homologous chromosomes (Sister chromatids ยังติดกัน!)
- Meiosis II (คล้าย Mitosis): แยก Sister chromatids ใน Anaphase II → ได้ 4 เซลล์ลูก haploid (n, 1C)
- Nondisjunction: แยกผิดพลาดใน Anaphase I (ได้เกมิตผิดปกติทั้งหมด 4 เซลล์: n+1 สอง, n-1 สอง) หรือ Anaphase II (ผิดปกติครึ่งหนึ่ง: n, n, n+1, n-1) → เช่น Trisomy 21 (Down syndrome)

[[fig:svg/bio-illust-mitosis-meiosis|รูปที่ 3.2: กลไก Crossing Over ที่ Chiasma และการแยกโครโมโซมใน Anaphase I vs Anaphase II]]`,
    highlights: [
      { id: 'hl-bio-div1', text: 'DNA 2C → 4C', color: 'amber', createdAt: NOW },
      { id: 'hl-bio-div2', text: 'Independent Assortment', color: 'emerald', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-respiration': {
    nodeId: 'bio-sub-respiration',
    sourceType: 'text',
    rawText: `บทที่ 4: การสลายสารอาหารระดับเซลล์ (Cellular Respiration)

สมการรวม: C6H12O6 + 6 O2 → 6 CO2 + 6 H2O + พลังงาน (~30–32 ATP หรือ 36–38 ATP แบบนับ 3/2)

1. Glycolysis (เกิดที่ Cytosol, ไม่ต้องใช้ O2 — มีทั้งแบบใช้ออกซิเจนและไม่ใช้):
- ลงทุน 2 ATP เติมหมู่ฟอสเฟตให้ Glucose (6C) แตกเป็น G3P (3C × 2) แล้วออกซิไดซ์ได้ 4 ATP + 2 NADH + 2 Pyruvate (3C)
- สุทธิ: 2 Pyruvate + 2 ATP (Substrate-level) + 2 NADH

2. Pyruvate Oxidation / Link Reaction (ใน Mitochondrial Matrix):
- 2 Pyruvate (3C) สูญเสีย 2 CO2 → 2 Acetyl-CoA (2C) + 2 NADH (ไม่สร้าง ATP!)

3. Krebs / Citric Acid Cycle (ใน Mitochondrial Matrix, หมุน 2 รอบต่อ 1 กลูโคส):
- Acetyl-CoA (2C) รวมกับ Oxaloacetate (4C) → Citrate (6C) แล้วถูกสลายปล่อย 2 CO2/รอบ (รวม 4 CO2)
- สุทธิ 2 รอบ: 2 ATP (GTP) + 6 NADH + 2 FADH2 + 4 CO2

4. Electron Transport Chain & Chemiosmosis (บน Inner Membrane / Cristae):
- NADH และ FADH2 ส่ง e- ให้ Complex I–IV เพื่อปั๊ม H+ จาก Matrix ไปสะสมที่ Intermembrane space (สร้าง Proton-motive force)
- H+ ไหลกลับเข้า Matrix ผ่าน ATP Synthase → สร้าง ~26–28 ATP (Oxidative phosphorylation)
- O2 เป็นตัวรับอิเล็กตรอนตัวสุดท้าย (Final electron acceptor) รวมกับ H+ ได้ H2O (ถ้าขาด O2 → ETC หยุด + Krebs หยุดทั้งหมด เหลือแค่ Glycolysis!)

[[fig:img/bio-respiration-mito|รูปที่ 4.1: ภาพตัดขวางไมโทคอนเดรียแสดงทั้ง 4 ขั้น (Glycolysis ใน Cytosol → Matrix Link/Krebs → Cristae ETC + ATP Synthase)]]

5. การหมัก (Anaerobic / Fermentation):
- เป้าหมายที่แท้จริงคือ รีไซเคิล NADH กลับมาเป็น NAD+ เพื่อให้ Glycolysis เดินหน้าต่อได้ (ได้แค่ 2 ATP/กลูโคส!)
- Alcohol Fermentation (ยีสต์/รากพืชจมน้ำ): Pyruvate → Acetaldehyde + CO2 → Ethanol
- Lactic Acid Fermentation (กล้ามเนื้อขาดออกซิเจน/แบคทีเรีย): Pyruvate → Lactate (ไม่ปล่อย CO2!) → ตับแปลงกลับเป็นกลูโคส (Cori cycle)
- หมายเหตุ: ไขมัน β-oxidation เข้าที่ Acetyl-CoA จึงให้ ATP สูงกว่ามาก; โปรตีนดึงหมู่ -NH2 (Deamination → ยูเรีย) ก่อนเข้าวัฏจักร

[[fig:svg/bio-cellular-respiration|รูปที่ 4.2: สรุปสมดุลคาร์บอนและพลังงาน ATP สุทธิต่อ 1 กลูโคส (~30–32 ATP)]]`,
    highlights: [
      { id: 'hl-bio-resp1', text: 'รีไซเคิล NADH กลับมาเป็น NAD+', color: 'rose', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-phloem': {
    nodeId: 'bio-sub-phloem',
    sourceType: 'text',
    rawText: `5.2 การลำเลียงอาหารในท่อโฟลเอ็ม (Phloem Mass Flow / Pressure-Flow Hypothesis)

1. โครงสร้างท่อโฟลเอ็ม (Living vascular tissue):
- Sieve Tube Member: เซลล์มีชีวิตที่สลายนิวเคลียส-แวคิวโอล-ไรโบโซมเพื่อให้ทางน้ำไหลโล่ง มี Sieve plate เป็นรูพรุนเชื่อมหัวท้าย
- Companion Cell: มีนิวเคลียสและไมโทคอนเดรียหนาแน่น ทำหน้าที่ผลิต ATP ให้ Sieve tube และปั๊มซูโครสผ่าน Plasmodesmata

2. กลไก Source-to-Sink (Münch's Mass Flow — แบบสองทิศทาง Bidirectional):
- Source (แหล่งสร้าง เช่น ใบที่สังเคราะห์แสงได้ หรือหัวสะสมอาหารช่วงผลิใบ): Companion cell ใช้ Proton pump (H+-ATPase) ดัน H+ ออก → H+ ไหลกลับเข้าพร้อม Sucrose ผ่าน H+/Sucrose Symporter (Active co-transport) → โหลดเข้า Sieve tube
- พอความเข้มข้นน้ำตาลใน Sieve tube ที่ Source สูง → ค่าชลศักย์ Ψ ลดต่ำลง → น้ำจาก Xylem ข้างเคียงจึงออสโมซิสเข้ามา → เกิดแรงดันเต่งสูง (High Hydrostatic Pressure)
- Sink (แหล่งใช้/สะสม เช่น ราก ผล ยอดอ่อน): ซูโครสถูกลำเลียงออกจาก Sieve tube เพื่อใช้หายใจหรือเปลี่ยนเป็นแป้ง (ซึ่งไม่ละลายน้ำ → Ψ ของน้ำในท่อเพิ่มขึ้น) → น้ำออสโมซิสกลับเข้า Xylem → ความดันลดลง จึงเกิดการไหลแบบมวลรวม (Bulk flow) จาก Source → Sink

[[fig:svg/bio-phloem-massflow|รูปที่ 5.2: กลไก Phloem Mass Flow จาก Source (Leaf) → Companion Cell โหลดซูโครส → ดึงน้ำเข้าจาก Xylem → ไหลสู่ Sink]]`,
    highlights: [
      { id: 'hl-bio-phl1', text: 'H+/Sucrose Symporter (Active co-transport)', color: 'emerald', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-plant-repro': {
    nodeId: 'bio-sub-plant-repro',
    sourceType: 'text',
    rawText: `5.3 การสืบพันธุ์พืชดอก (Double Fertilization) และฮอร์โมนพืช

1. วงจรชีวิตแบบสลับรุ่น (Alternation of Generations) ในพืชดอก:
- ต้นพืชที่เห็น = Sporophyte (2n) สร้าง Microspore (n) ในอับเรณู และ Megaspore (n) ในออวุล
- ละอองเรณูงอก (Pollen = Male gametophyte): Tube nucleus (n) นำทาง + Generative nucleus แบ่ง Mitosis ได้ 2 Sperm nuclei (n, n)
- Embryo sac (Female gametophyte): 7 เซลล์ 8 นิวเคลียส → ได้แก่ Egg (n) 1, Synergid 2, Antipodal 3, และ Central cell ที่มี 2 Polar nuclei (n+n)

2. การปฏิสนธิซ้อน (Double Fertilization — เอกลักษณ์เฉพาะ Angiosperms):
- Sperm 1 (n) + Egg (n) → Zygote (2n) → พัฒนาเป็น Embryo
- Sperm 2 (n) + 2 Polar nuclei (n+n) → Endosperm nucleus (3n) → อาหารเลี้ยงตัวอ่อน (พืชใบเลี้ยงคู่มักดูดเก็บใน Cotyledon ส่วนใบเลี้ยงเดี่ยวเช่นข้าว/ข้าวโพดคงรูป Endosperm ไว้)
- Ovule → Seed | Integument → Seed coat | Ovary → Fruit

[[fig:img/bio-flower-repro|รูปที่ 5.3: ภาคตัดยาวเกสรเพศเมียและ Embryo Sac แสดงปฏิสนธิซ้อน (Sperm₁ + Egg → 2n Zygote, Sperm₂ + 2 Polar → 3n Endosperm)]]

3. ฮอร์โมนพืช 5 ชนิดที่ออกสอบทุกปี:
- Auxin (IAA): สร้างที่ปลายยอด เคลื่อนหนีแสง/ลงล่าง → กระตุ้นการยืดเซลล์ลำต้น (แต่ความเข้มข้นสูงยับยั้งการยืดของราก!), ควบคุม Apical dominance (ยอดข่มตาข้าง), ป้องกันการร่วง, ทำให้ผลไม่มีเมล็ด (Parthenocarpy)
- Gibberellin (GA): ยืดปล้อง (แก้พืชแคระ), กระตุ้นการงอกเมล็ดโดยหลั่ง α-Amylase ย่อยแป้งเป็นมอลโทส, พักตัว
- Cytokinin (CK): สร้างที่ปลายราก กระตุ้น การแบ่งเซลล์, กระตุ้นตาข้าง (ตรงข้าม Auxin!), ชะลอความชราของใบ
- Abscisic Acid (ABA): ฮอร์โมนความเครียด → กระตุ้น ปิดปากใบ (K+ ไหลออกจาก Guard cell เมื่อขาดน้ำ) และ รักษาการพักตัวของเมล็ด (ต้านฤทธิ์ GA)
- Ethylene (แก๊ส C2H4): กระตุ้น การสุกของผลไม้ (กระตุ้นการหายใจ Climacteric) และกระตุ้น การหลุดร่วงของใบ/ดอก/ผล

[[fig:svg/bio-plant-repro|รูปที่ 5.4: กลไก Auxin (IAA) โค้งยอดเข้าหาแสงและสรุปหน้าที่ 5 ฮอร์โมนพืชหลัก]]`,
    highlights: [
      { id: 'hl-bio-pl1', text: 'Endosperm nucleus (3n)', color: 'amber', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-light': {
    nodeId: 'bio-sub-light',
    sourceType: 'text',
    rawText: `6.1 ปฏิกิริยาที่ต้องใช้แสง (Light-Dependent Reaction) บน Thylakoid Membrane

1. คลอโรฟิลล์และระบบแสง (Photosystems):
- คลอโรฟิลล์ a ดูดแสงน้ำเงิน-ม่วงและแดงได้ดีที่สุด (สะท้อนเขียว); Carotenoids ช่วยรับแสงช่วงอื่นและป้องกัน Photo-oxidation
- Photosystem ประกอบด้วย Antenna complex (ส่งต่อพลังงานสั่นพ้อง) → Reaction center: PS II (P680) และ PS I (P700)

2. Non-Cyclic Electron Flow (Z-Scheme — เส้นทางหลัก):
- Photolysis: แสงกระตุ้น PS II ให้จ่าย e- สูงขึ้น → PS II ดึง e- คืนโดยแตกตัวโมเลกุลน้ำ: H2O → 2 H+ + 2 e- + ½ O2 (เกิดใน Thylakoid lumen → O2 เป็นผลพลอยได้จากน้ำ 100% ไม่ใช่จาก CO2!)
- e- วิ่งผ่าน Plastoquinone → Cytochrome b6f (ปั๊ม H+ เข้าใน Lumen!) → Plastocyanin → เติมให้ PS I (P700)
- แสงกระตุ้น PS I → Ferredoxin → NADP+ Reductase รวมกับ H+ ใน Stroma ได้ NADPH
- Chemiosmosis: H+ สะสมหนาแน่นใน Lumen (pH ต่ำมาก) แล้วไหลออกสู่ Stroma ผ่าน ATP Synthase → เกิด Photophosphorylation ได้ ATP

[[fig:img/bio-chloroplast-structure|รูปที่ 6.1: โครงสร้าง Chloroplast แสดง Thylakoid Grana (ปฏิกิริยาแสงผลิต ATP/NADPH) ส่งต่อให้ Calvin Cycle ใน Stroma]]

3. Cyclic Electron Flow (ใช้เฉพาะ PS I):
- เมื่อ ATP ไม่พอต่อวัฏจักรคัลวิน: e- จาก PS I วนกลับผ่าน Ferredoxin → Cytochrome complex → PC → PS I
- ได้เฉพาะ ATP เท่านั้น! ไม่เกิด Photolysis, ไม่ปล่อย O2, และไม่สร้าง NADPH

[[fig:svg/bio-light-reaction|รูปที่ 6.2: ผัง Z-Scheme แสดงการไหลอิเล็กตรอน PS II → ETC ปั๊ม H⁺ เข้า Lumen → PS I → NADPH]]`,
    highlights: [
      { id: 'hl-bio-light1', text: 'O2 เป็นผลพลอยได้จากน้ำ 100%', color: 'emerald', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-calvin-c4cam': {
    nodeId: 'bio-sub-calvin-c4cam',
    sourceType: 'text',
    rawText: `6.2 วัฏจักรคัลวิน (Calvin Cycle), Photorespiration และเปรียบเทียบพืช C3 / C4 / CAM

1. วัฏจักรคัลวิน (เกิดที่ Stroma โดยไม่ใช้แสงโดยตรง แต่ต้องใช้ ATP + NADPH จากปฏิกิริยาแสง):
- ขั้นที่ 1 Carboxylation (ตรึงคาร์บอน): CO2 + RuBP (5C) → 2 PGA / 3-PG (3C) เร่งด้วยเอนไซม์ RuBisCO
- ขั้นที่ 2 Reduction: 2 PGA รับฟอสเฟตจาก ATP และอิเล็กตรอนจาก NADPH → 2 G3P (PGAL, 3C) [ใช้น้ำตาล G3P เพียง 1 ส่วนจาก 6 เพื่อนำไปสร้าง Glucose 6C ต้องตรึง 6 CO2 → ใช้ 18 ATP + 12 NADPH ต่อ 1 Glucose!]
- ขั้นที่ 3 Regeneration: 5 G3P (15C) ใช้ ATP เปลี่ยนกลับเป็น 3 RuBP (15C) เพื่อวนรอบใหม่

[[fig:img/bio-chloroplast-structure|รูปที่ 6.3: การเชื่อม ATP และ NADPH จากเยื่อ Thylakoid เข้าสู่ Calvin Cycle ที่ Stroma]]

2. Photorespiration (การหายใจแสง — จุดอ่อนของพืช C3):
- เมื่ออากาศร้อนจัดและแห้ง พืช C3 ปิดปากใบ → CO2 ลดลง O2 สะสม → RuBisCO ไปจับ O2 แทน CO2 → ได้ Glycolate เสียทั้ง ATP และคาร์บอนโดยไม่สร้างน้ำตาล!

3. กลยุทธ์หนี Photorespiration ของ C4 และ CAM:
- พืช C4 (ข้าวโพด, อ้อย, ข้าวฟ่าง — Kranz Anatomy): แยกพื้นที่
  - เซลล์ Mesophyll: ใช้ PEP Carboxylase (ไม่จับ O2 เลย!) ตรึง CO2 + PEP (3C) → OAA (4C) → Malate (4C)
  - ส่ง Malate เข้าเซลล์ Bundle Sheath Cell (มีคลอโรพลาสต์แบบไม่มี Grana หรือ Grana น้อย) แล้วแตกปล่อย CO2 ความเข้มข้นสูงป้อนให้ Calvin Cycle
- พืช CAM (สับปะรด, กระบองเพชร, ว่านหางจระเข้, กล้วยไม้): แยกเวลา
  - กลางคืน (ปากใบเปิด): PEPcase ตรึง CO2 → Malate เก็บสะสมไว้ใน Vacuole (ใบมีความเป็นกรดสูงขึ้น!)
  - กลางวัน (ปากใบปิดสนิทเพื่อลดการคายน้ำ): ปล่อย CO2 จาก Malate เข้าสู่ Calvin Cycle

[[fig:svg/bio-calvin-c4cam|รูปที่ 6.4: เปรียบเทียบกลไกหนี Photorespiration ของพืช C₃ vs C₄ (แยกเซลล์ Kranz) vs CAM (แยกเวลา กลางคืน/กลางวัน)]]`,
    highlights: [
      { id: 'hl-bio-calvin1', text: '18 ATP + 12 NADPH', color: 'amber', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-digestion-circ-resp': {
    nodeId: 'bio-sub-digestion-circ-resp',
    sourceType: 'text',
    rawText: `บทที่ 7: ระบบย่อยอาหาร ระบบหมุนเวียนเลือด และระบบหายใจ (Animal Physiology)

1. ระบบย่อยอาหาร (Digestion & Absorption):
- ปาก: Salivary Amylase (pH ~7) ย่อย Starch → Maltose
- กระเพาะอาหาร (pH 1.5–2 จาก HCl ของ Parietal cell; Pepsinogen จาก Chief cell): Pepsin ย่อยโปรตีน → Polypeptide
- ลำไส้เล็ก (Duodenum — ตับอ่อนหลั่ง NaHCO3 ปรับ pH ~8):
  - Trypsinogen → Trypsin (กระตุ้นโดย Enterokinase) | Pancreatic Amylase | Lipase (ช่วยโดย Bile salts จากตับ Emulsify ไขมัน — น้ำดีไม่มีเอนไซม์!)
  - ย่อยขั้นสุดท้ายที่ Microvilli (Maltase, Sucrase, Lactase, Dipeptidase) → ดูดซึมน้ำตาล/กรดอะมิโนเข้า Capillary → ตับ; กรดไขมันรวมเป็น Chylomicron เข้า Lacteal (ท่อน้ำเหลือง!)

2. ระบบหมุนเวียนเลือด & หัวใจ (Cardiac Cycle & Vessels):
- หัวใจ 4 ห้อง (สัตว์เลี้ยงลูกด้วยนม-นกแยกสมบูรณ์): Vena cava → RA → Tricuspid → RV → Pulmonary artery → ปอด → Pulmonary vein → LA → Bicuspid (Mitral) → LV (ผนังหนาสุด!) → Aorta
- เสียงหัวใจ "Lub" (AV valves ปิดช่วง Ventricular systole) | "Dub" (Semilunar valves ปิดช่วง Ventricular diastole)
- คลื่นไฟฟ้าหัวใจ ECG: P wave (Atrial depolarization), QRS complex (Ventricular depolarization), T wave (Ventricular repolarization)
- ความดันเลือด: Artery (สูง เร็ว) → Arteriole → Capillary (พื้นที่หน้าตัดรวมสูงสุด → ความเร็วไหลช้าสุดเพื่อให้แลกเปลี่ยนสาร, กรองออกด้วย Hydrostatic pressure vs ดึงกลับด้วย Osmotic pressure โปรตีนพลาสมา → ส่วนเกินเข้า Lymphatic!) → Vein (มีลิ้นกั้น)

[[fig:img/bio-heart-circulation|รูปที่ 7.1: กายวิภาคหัวใจ 4 ห้อง, ลิ้นหัวใจ, จุดนำไฟฟ้า SA/AV และกลไกแลกเปลี่ยนแก๊ส O₂–CO₂ (Chloride Shift) ที่ถุงลมปอด]]

3. การหายใจและการขนส่งแก๊ส:
- สูดเข้า: กล้ามเนื้อกะบังลมหดตัว (แบนลง) + Intercostal นอกหดตัว → ปริมาตรช่องอกเพิ่ม → ความดันลดต่ำกว่าบรรยากาศ
- O2 Transport: 98.5% จับ Heme ของ Hemoglobin (HbO8); Bohr Shift: เมื่อเนื้อเยื่อออกแรงหนัก (CO2 สูง / pH ต่ำ / อุณหภูมิสูง) กราฟ O2 dissociation เลื่อนขวา → Hb ปล่อย O2 ให้เนื้อเยื่อมากขึ้น!
- CO2 Transport: ~7% ละลายพลาสมา, ~23% จับ Hb (Carbaminohemoglobin), ~70% ขนส่งในรูป Bicarbonate ion (HCO3-): ใน RBC มี Carbonic Anhydrase เร่ง CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3- แล้ว Cl- ย้ายเข้าแทน HCO3- ที่ออกสู่พลาสมา (Chloride shift); ศูนย์คุมการหายใจ Medulla oblongata ไวต่อ CO2/H+ ในเลือดเป็นหลัก!

[[fig:svg/bio-heart-bohr|รูปที่ 7.2: กราฟ O₂–Hemoglobin Dissociation แสดงผลของ Bohr Shift (CO₂ สูง/pH ต่ำ ทำให้ปล่อย O₂ ง่ายขึ้น)]]`,
    highlights: [
      { id: 'hl-bio-circ1', text: 'น้ำดีไม่มีเอนไซม์!', color: 'rose', createdAt: NOW },
      { id: 'hl-bio-circ2', text: '70% ขนส่งในรูป Bicarbonate ion (HCO3-)', color: 'sky', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-immune-excretion': {
    nodeId: 'bio-sub-immune-excretion',
    sourceType: 'text',
    rawText: `บทที่ 8: ระบบภูมิคุ้มกัน (Immunity) และระบบขับถ่าย–รักษาดุลยภาพน้ำ (Excretion)

1. ระบบภูมิคุ้มกัน (Innate vs Adaptive Immunity):
- Innate (ไม่จำเพาะเจาะจง): ผิวหนัง/กรดกระเพาะ/Lysozyme, Phagocyte (Neutrophil, Macrophage), Natural Killer (NK) cell, Fever & Inflammation (Histamine จาก Mast cell ขยายหลอดเลือด)
- Adaptive (จำเพาะเจาะจง — มี Memory!): Macrophage/Dendritic cell เป็น APC นำ Antigen เสนอผ่าน MHC ให้:
  - Helper T-cell (CD4+): หลั่ง Cytokines กระตุ้นทั้ง B cell และ Cytotoxic T cell (*เป้าหมายที่เชื้อ HIV ทำลาย!*)
  - Humoral Immunity (B-cell): แบ่งเป็น Plasma cell (หลั่ง Antibody IgM/IgG จัดการเชื้อนอกเซลล์) + Memory B-cell
  - Cell-Mediated Immunity (Cytotoxic T-cell CD8+): หลั่ง Perforin/Granzyme ทำลายเซลล์ติดไวรัสหรือเซลล์มะเร็งโดยตรง
- Active vs Passive: Active (ติดเชื้อเอง หรือ ฉีดวัคซีน — ร่างกายสร้างเอง อยู่ยาว) vs Passive (น้ำนมแม่ Colostrum/IgG ผ่านรก หรือ เซรุ่มแก้พิษงู — ได้แอนติบอดีสำเร็จรูป ออกฤทธิ์ทันทีแต่อยู่ไม่นาน!)

[[fig:svg/bio-illust-immune|รูปที่ 8.1: การทำงานร่วมกันของ Macrophage → Helper T (CD4⁺) → B-Cell (สร้างแอนติบอดี) และ Cytotoxic T (CD8⁺)]]

2. ระบบขับถ่าย & หน่วยไต (Nephron Functions):
- 1. Glomerular Filtration (การกรอง): Afferent arteriole กว้างกว่า Efferent → ความดันสูงกรอง น้ำ, ยูเรีย, กลูโคส, กรดอะมิโน, ไอออน เข้าสู่ Bowman's capsule (*โปรตีนขนาดใหญ่และเม็ดเลือดแดงไม่ผ่าน!*)
- 2. Tubular Reabsorption (การดูดกลับ):
  - PCT (Proximal Convoluted Tubule): ดูดกลับ Glucose & Amino acid 100% (Active/Co-transport), Na+, น้ำ, HCO3-
  - Loop of Henle (Countercurrent Multiplier): Descending limb ยอมให้ น้ำ ออกอย่างเดียว (เข้มข้นขึ้นลงไปสุดยอดก้นห่วง ~1200 mOsm) → Ascending limb ไม่ยอมให้น้ำออก แต่ปั๊ม NaCl ออก → สร้างความเค็มให้ Medulla!
  - DCT & Collecting Duct: คุมโดยฮอร์โมน!
    - ADH (Vasopressin) จากต่อมใต้สมองส่วนหลัง (สร้างจาก Hypothalamus): เมื่อเลือดข้น/ขาดน้ำ → เพิ่มช่องน้ำ Aquaporin ที่ท่อรวม → ดูดน้ำกลับ → ปัสสาวะเข้มข้นปริมาตรน้อย
    - Aldosterone จากต่อมหมวกไตชั้นนอก (กระตุ้นผ่าน RAAS เมื่อความดันเลือดต่ำ): ดูด Na+ และน้ำกลับ + ขับ K+
- สัตว์บกเลี้ยงลูกด้วยนมขับ Urea (ละลายน้ำ พิษกลาง) | ปลาขับ Ammonia (พิษสูง ใช้น้ำมาก) | นก/แมลง/สัตว์เลื้อยคลานขับ Uric acid (พิษต่ำ ไม่ต้องเสียน้ำ)

[[fig:img/bio-nephron-kidney|รูปที่ 8.2: กายวิภาคหน่วยไต (Nephron) จาก Glomerulus → PCT (ดูด 100%) → Loop of Henle (Cortex/Medulla) → ท่อรวมเปิดช่องน้ำ ADH]]`,
    highlights: [
      { id: 'hl-bio-imm1', text: 'Helper T-cell (CD4+)', color: 'rose', createdAt: NOW },
      { id: 'hl-bio-imm2', text: 'Descending limb ยอมให้น้ำ ออกอย่างเดียว', color: 'emerald', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-nervous-endocrine': {
    nodeId: 'bio-sub-nervous-endocrine',
    sourceType: 'text',
    rawText: `บทที่ 9: ระบบประสาท อวัยวะรับสัมผัส และระบบต่อมไร้ท่อ (Coordination & Homeostasis)

1. เซลล์ประสาท & การส่งกระแสประสาท (Action Potential):
- Resting Potential (-70 mV): ภายในเป็นลบกว่าภายนอกเพราะ Na+/K+ ATPase (3 Na+ ออก : 2 K+ เข้า) และโปรตีนประจุลบภายใน + ช่อง K+ leak ออก
- Depolarization: สิ่งเร้าเกิน Threshold (-55 mV) → เปิด Voltage-gated Na+ channel → Na+ ทะลักเข้าในเซลล์ → ศักย์พุ่งสู่ +30 mV (กฎ All-or-None: แรงเร้ามากแค่ไหนความสูงยอดคลื่นเท่าเดิม แต่ ความถี่ การยิงถี่ขึ้น!)
- Repolarization & Hyperpolarization: ปิด Na+ เปิด Voltage-gated K+ → K+ ไหลออก → ลงไปต่ำกว่า -70 mV ชั่วคราว (Refractory period ป้องกันกระแสไหลย้อนกลับ)
- แอกซอนที่มี Myelin sheath (Schwann/Oligodendrocyte) นำสัญญาณแบบ Saltatory conduction (กระโดดข้าม Node of Ranvier → เร็วกว่ามาก!)

2. Synapse (Chemical Synapse):
- Action potential ถึงปลายแอกซอน → เปิด Voltage-gated Ca2+ channel → ถุง Neurotransmitter (เช่น Acetylcholine) เกิด Exocytosis ข้าม Cleft จับ Receptor บน Dendrite ถัดไป (EPSP vs IPSP)

3. สมองและตา/หู:
- Cerebrum (ความคิด-ความจำ-สัมผัส), Cerebellum (ทรงตัว-ประสานกล้ามเนื้อ), Thalamus (ศูนย์คัดกรองสัญญาณประสาททุกชนิดยกเว้นกลิ่น), Hypothalamus (อุณหภูมิ-หิว-อารมณ์-คุมต่อมใต้สมอง), Medulla oblongata (หายใจ-เต้นหัวใจ-ไอ/กลืน)
- ดวงตา: แสงใกล้ → กล้ามเนื้อ Ciliary หดตัว → เอ็นยึดเลนส์หย่อน → เลนส์ป่องนูน; Rod cell (ไวแสง ภาพขาว-ดำ Rhodopsin) vs Cone cell (เห็นสี R/G/B ความละเอียดสูงที่ Fovea)
- หู: เยื่อแก้วหู → กระดูกค้อน-ทั่ง-โกลน → Cochlea (Organ of Corti แปลงความสั่นสะเทือนเป็นกระแสประสาท); ทรงตัวที่ Semicircular canals

4. ระบบต่อมไร้ท่อ (Endocrine System):
- Peptide / Amino-derived hormone (Insulin, ADH, Oxytocin): ละลายน้ำ จับ Receptor นอกเยื่อหุ้ม → กระตุ้น Second messenger (cAMP)
- Steroid & Thyroid hormone (Testosterone, Estrogen, Cortisol, Thyroxine): ผ่านเยื่อหุ้มเข้าในเซลล์ → จับ Receptor ในไซโทพลาซึม/นิวเคลียส → คุมการถอดรหัสยีนโดยตรง
- คู่ปรับ Homeostasis:
  - น้ำตาลเลือด: Insulin (β-cell ตับอ่อน ลดน้ำตาล) vs Glucagon (α-cell ตับอ่อน เพิ่มน้ำตาล)
  - แคลเซียมเลือด: Calcitonin (จากไทรอยด์ ลด Ca2+) vs PTH (จากพาราไทรอยด์ เพิ่ม Ca2+ ในเลือด)
  - Thyroxine (T3/T4 — คุมอัตราเมแทบอลิซึม, ขาดไอโอดีน → TSH พุ่งเกิดคอพอก!) | Adrenaline (ตอบสนอง Fight-or-Flight)

5. พฤติกรรมของสัตว์ (Animal Behavior — Innate vs Learned):
- พฤติกรรมแต่กำเนิด (Innate Behavior):
  - Kinesis: เคลื่อนที่แบบไร้ทิศทาง (เช่น แมลงสาบ/ตัวกะปิวิ่งพล่านเร็วขึ้นในที่แห้งจนกว่าจะไปเจอที่ชื้น)
  - Taxis: เคลื่อนที่เข้าหาหรือหนีสิ่งเร้าอย่างมีทิศทาง (+ Phototaxis แมลงบินเข้าหาหลอดไฟ)
  - Reflex & Fixed Action Pattern (FAP): ถูกกระตุ้นด้วย Sign stimulus เช่น แม่ห่านเขี่ยวัตถุกลมกลับรังไม่หยุดแม้กลิ้งหายไปแล้ว
- พฤติกรรมการเรียนรู้ (Learned Behavior):
  - Habituation: ลดการตอบสนองเมื่อเจอสิ่งเร้าซ้ำ ๆ โดยไร้ผลดี/ร้าย (เช่น อีกาเลิกกลัวหุ่นไล่กา)
  - Imprinting: จดจำสิ่งเร้าในช่วง Critical period หลังฟัก (เช่น ลูกห่านเดินตาม Konrad Lorenz)
  - Classical Conditioning (Pavlov สุนัขน้ำลายไหลเมื่อได้ยินเสียงกระดิ่ง) vs Operant Conditioning (Skinner ลองผิดลองถูกจากรางวัล/ลงโทษ)
  - Insight Learning / Reasoning: แก้ปัญหาใหม่ทันทีโดยไม่ต้องลองผิดลองถูก (เช่น ชิมแปนซีต่อกล่องหยิบกล้วย)`,
    highlights: [
      { id: 'hl-bio-nerv1', text: 'Saltatory conduction', color: 'sky', createdAt: NOW },
      { id: 'hl-bio-nerv2', text: 'เปิด Voltage-gated Ca2+ channel', color: 'amber', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-muscle-repro': {
    nodeId: 'bio-sub-muscle-repro',
    sourceType: 'text',
    rawText: `บทที่ 10: การเคลื่อนที่ (กล้ามเนื้อ) และระบบสืบพันธุ์มนุษย์

1. การเคลื่อนที่และกลไกกล้ามเนื้อลาย (Sliding Filament Theory):
- สิ่งมีชีวิตเซลล์เดียว/สัตว์ไม่มีกระดูกสันหลัง: Pseudopodia (Microfilament), Cilia/Flagella (Microtubule 9+2 + Dynein + ATP), โครงแข็งไฮโดรสแตติก (ไส้เดือนใช้ Circular & Longitudinal ต้านกัน), Exoskeleton (ลอกคราบ Ecdysis)
- โครงสร้าง Sarcomere (จาก Z-line ถึง Z-line):
  - Thin filament = Actin (มี Tropomyosin + Troponin คอยบังตำแหน่งจับ) | Thick filament = Myosin
  - กลไกหดตัว: Action potential สั่ง Sarcoplasmic Reticulum (SR) ปล่อย Ca2+ → Ca2+ จับ Troponin → เลื่อน Tropomyosin เปิดตำแหน่งจับ → หัว Myosin จับ Actin สร้าง Cross-bridge → ดึง Actin เข้าหากัน (Power stroke)
  - หน้าที่ ATP ที่ข้อสอบชอบถาม!: ATP ไม่ได้ใช้แค่ดึงอย่างเดียว แต่จำเป็นต้อง จับหัว Myosin เพื่อทำให้ Myosin หลุดออกจาก Actin! (เมื่อตายไม่มี ATP กล้ามเนื้อจึงแข็งทื่อ = Rigor mortis)
  - ขณะหดตัว: A-band (ความยาว Myosin) คงที่เสมอ! แต่ I-band, H-zone และความยาว Sarcomere แคบลง/สั้นลง!

2. ระบบสืบพันธุ์มนุษย์ & การเจริญเติบโต:
- Spermatogenesis (ตลอดชีวิตตั้งแต่หนุ่ม, 1 Primary spermatocyte 2n → 4 Sperm n เท่ากัน) vs Oogenesis (เริ่มตั้งแต่เป็นทารกในครรภ์ หยุดที่ Metaphase II จนกว่าจะมีสเปิร์มเข้า, 1 Primary oocyte 2n → 1 Ovum ใหญ่ + Polar bodies ที่สลายไป)
- รอบประจำเดือน 28 วัน:
  - Follicular phase (วัน 1–14): Hypothalamus หลั่ง GnRH → ต่อมใต้สมองส่วนหน้าหลั่ง FSH กระตุ้นฟอลลิเคิลโต → ฟอลลิเคิลสร้าง Estrogen เพิ่มขึ้น → ยอด LH Surge วันที่ ~13 กระตุ้น ตกไข่ (Ovulation) วันที่ 14!
  - Luteal phase (วัน 14–28): ฟอลลิเคิลแตกกลายเป็น Corpus luteum หลั่ง Progesterone + Estrogen ทำผนังมดลูกหนาตัวพร้อมฝังตัว; ถ้าไม่ปฏิสนธิ Corpus luteum สลาย → Progesterone ร่วง → ผนังมดลูกหลุดเป็นประจำเดือน!
  - ถุงหุ้มตัวอ่อนสัตว์มีถุงน้ำคร่ำ (Amniotes): Chorion (แลกเปลี่ยนแก๊ส), Amnion (น้ำคร่ำกันกระแทก), Yolk sac (อาหาร/สร้างเลือดเริ่มต้น), Allantois (เก็บของเสีย/สายสะดือ)`,
    highlights: [
      { id: 'hl-bio-mus1', text: 'A-band (ความยาว Myosin) คงที่เสมอ!', color: 'emerald', createdAt: NOW },
      { id: 'hl-bio-mus2', text: 'LH Surge วันที่ ~13 กระตุ้น ตกไข่ (Ovulation) วันที่ 14!', color: 'rose', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-genetics': {
    nodeId: 'bio-sub-genetics',
    sourceType: 'text',
    rawText: `บทที่ 11: พันธุศาสตร์เมนเดล อณูพันธุศาสตร์ เทคโนโลยีชีวภาพ และพันธุศาสตร์ประชากร

1. พันธุศาสตร์เมนเดล & ส่วนขยาย (Transmission Genetics):
- กฎข้อ 1 Segregation (F2 Phenotype 3:1) & กฎข้อ 2 Independent Assortment (9:3:3:1 — ใช้ไม่ได้เมื่อยีนอยู่ Linked genes บนโครโมโซมเดียวกัน!)
- ส่วนขยาย: Incomplete Dominance (1:2:1), Codominance & Multiple Alleles (หมู่เลือด ABO), Polygene (สีผิว-ส่วนสูง: กราฟ Bell curve), Sex-linked (ตาบอดสี/Hemophilia บน X → แม่พาหะถ่ายให้ลูกชาย 50%)

2. อณูพันธุศาสตร์ (Central Dogma: DNA → RNA → Protein):
- DNA Replication (Semiconservative): Helicase คลายเกลียว → Primase วาง RNA primer → DNA Polymerase III สร้างเฉพาะทิศ 5'→3' (อ่านแม่แบบ 3'→5') ทำให้ Leading strand ต่อเนื่อง ส่วน Lagging strand เป็นท่อน Okazaki fragments → DNA Pol I ลบ primer → Ligase เชื่อม
- Transcription: RNA Polymerase ถอดรหัสสาย Template สร้าง mRNA (5'→3'); Eukaryote ต้องตัด Intron ออกเหลือ Exon ต่อกัน (RNA Splicing + 5' Cap + Poly-A tail) ก่อนออกจากนิวเคลียส!
- Translation: Ribosome จับ Start codon AUG (Met), tRNA นำกรดอะมิโนมาจับที่ Codon (ทิศ N→C terminus) จนเจอ Stop codon (UAA, UAG, UGA)
- Lac Operon (ใน E. coli): มี Lactose (Allolactose) จับ Repressor protein → Repressor หลุดจาก Operator → เปิดยีนสร้างเอนไซม์ย่อยแลกโทส (Inducible operon)

[[fig:img/bio-transcription-translation|รูปที่ 11.1: กระบวนการ Transcription สร้าง mRNA ออกจาก Nuclear Pore สู่ Ribosome เพื่อทำ Translation (Codon–Anticodon)]]

3. เทคโนโลยีชีวภาพ: Restriction enzyme (ตัดจำเพาะ Palindrome), PCR (Denature 95°C → Anneal ~55°C → Extend 72°C ด้วย Taq pol), Gel Electrophoresis (DNA ลบวิ่งเข้าขั้วบวก; สั้นวิ่งไว!), CRISPR-Cas9

4. พันธุศาสตร์ประชากร (Hardy–Weinberg Equilibrium):
- ความถี่อัลลีล: p + q = 1 | ความถี่จีโนไทป์: p^2 + 2pq + q^2 = 1
- เงื่อนไข 5 ข้อ: ประชากรใหญ่, ผสมพันธุ์แบบสุ่ม, ไม่กลายพันธุ์, ไม่อพยพ, ไม่มีการคัดเลือก (จำง่าย: 1) สู้หา q2 จากคนเป็นโรคด้อยก่อน → 2) ถอดรากหา q → 3) หา p = 1-q → 4) หาพาหะ 2pq!)

[[fig:svg/bio-genetics-eco|รูปที่ 11.2: ผัง DNA Pol 5'→3' (Leading/Okazaki), โครงสร้าง Lac Operon และสมการ Hardy–Weinberg]]`,
    highlights: [
      { id: 'hl-bio-gen1', text: 'DNA Polymerase III สร้างเฉพาะทิศ 5\'→3\'', color: 'sky', createdAt: NOW },
      { id: 'hl-bio-gen2', text: 'p^2 + 2pq + q^2 = 1', color: 'amber', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-evolution-biodiv': {
    nodeId: 'bio-sub-evolution-biodiv',
    sourceType: 'text',
    rawText: `บทที่ 12: วิวัฒนาการ (Evolution) และความหลากหลายทางชีวภาพ (Taxonomy & 9 Phyla)

1. กลไกวิวัฒนาการ:
- หลักฐาน: ฟอสซิล, Homologous structure (ต้นกำเนิดเดียวกัน แต่หน้าที่ต่าง เช่น แขนคน-ปีกค้างคาว-ครีบวาฬ → Divergent) vs Analogous structure (ต้นกำเนิดต่าง แต่หน้าที่เหมือนกัน เช่น ปีกนก-ปีกแมลง → Convergent), เปรียบเทียบ DNA/กรดอะมิโน (Cytochrome c)
- Natural Selection 3 รูปแบบ: Stabilizing (คัดเลือกค่ากลาง ตัดซ้ายขวา), Directional (ย้ายไปฝั่งใดฝั่งหนึ่ง เช่น แบคทีเรียดื้อยา), Disruptive (คัดทั้งสองขั้วสุดโต่ง เกิดสปีชีส์ใหม่ได้)
- Genetic Drift: Bottleneck effect (ภัยพิบัติเหลือประชากรน้อย) และ Founder effect (อพยพไปตั้งกลุ่มใหม่)
- Speciation: Allopatric (ถูกแยกด้วยภูมิศาสตร์ ภูเขา/แม่น้ำ) vs Sympatric (อยู่ในพื้นที่เดียวกัน แต่เกิด Polyploidy ในพืชหรือแยกพฤติกรรม/ฤดูผสมพันธุ์) + กลไกแยกการสืบพันธุ์ Prezygotic / Postzygotic (ลูกผสมเป็นหมันเช่นล่อ)

2. Cladistics & อาณาจักรสิ่งมีชีวิต (3 Domains, 5/6 Kingdoms):
- Monophyletic group (Clade): รวมบรรพบุรุษร่วม 1 ตัวและลูกหลานทั้งหมดครบ (ต่างจาก Paraphyletic ที่เว้นบางสาย เช่น Reptiles ไม่รวมนก)
- 3 Domains: Bacteria (Peptidoglycan), Archaea (ไม่มี Peptidoglycan, ชอบสภาพสุดขั้ว, ใกล้ชิด Eukarya มากกว่า!), Eukarya
- อาณาจักรเด่น:
  - Protista: หลากหลาย (Amoeba Pseudopodia, Paramecium, สาหร่าย, Diatom)
  - Fungi: ผนังเซลล์ Chitin, เส้นใย Hypha (สร้างสปอร์, ย่อยภายนอกแล้วดูดซึม)
  - Plantae: Bryophyte (มอส — ไม่มีท่อลำเลียง, Gametophyte เด่น) → Pteridophyte (เฟิร์น — มีท่อลำเลียง ไม่มีเมล็ด) → Gymnosperm (สน — เมล็ดเปลือย ไม่มีผล) → Angiosperm (พืชดอก — มีผลหุ้ม+ปฏิสนธิซ้อน)
  - Animalia (ไฟลัมหลัก): Porifera (ฟองน้ำ ไม่มีเนื้อเยื่อแท้), Cnidaria (2 ชั้น, Nematocyst), Platyhelminthes (หนอนตัวแบน Acoelomate), Nematoda (กลม Pseudocoelomate), Annelida (ปล้องแท้ Coelom, ไส้เดือน), Mollusca (หอย/หมึก, Mantle), Arthropoda (มากที่สุด! ขาปล้อง Chitin), Echinodermata (ดาวทะเล สมมาตร 5 แฉก ท่อน้ำ), Chordata (Notochord, Dorsal hollow nerve cord, Pharyngeal slits)`,
    highlights: [
      { id: 'hl-bio-evo1', text: 'Allopatric (ถูกแยกด้วยภูมิศาสตร์ ภูเขา/แม่น้ำ) vs Sympatric', color: 'emerald', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
  'bio-sub-ecology': {
    nodeId: 'bio-sub-ecology',
    sourceType: 'text',
    rawText: `บทที่ 13: นิเวศวิทยา (Ecology), วัฏจักรสาร, ไบโอม และพลวัตประชากร

1. การถ่ายทอดพลังงาน (Energy Flow) vs หมุนเวียนสาร (Biogeochemical Cycles):
- พลังงาน ไหลทางเดียว (Unidirectional) จากแสง → ผู้ผลิต → ผู้บริโภค (ถ่ายทอดต่อได้เพียง ~10% อีก ~90% สูญเสียเป็นการหายใจและความร้อน!) → พีระมิดพลังงานหัวตั้งเสมอ ส่วนพีระมิดจำนวน/มวลชีวภาพหัวกลับได้!
- วัฏจักรไนโตรเจน (ออกสอบบ่อยที่สุด!):
  1. Nitrogen Fixation: N2 (อากาศ) → NH3/NH4+ (โดย Rhizobium ในปมรากถั่ว หรือ Azotobacter)
  2. Nitrification: NH4+ → NO2- (Nitrosomonas) → NO3- (Nitrobacter) (*พืชดูด NO3- และ NH4+ ไปใช้*)
  3. Assimilation → Ammonification (สลายซากเป็น NH4+)
  4. Denitrification: NO3- → N2 กลับอากาศ (โดย Pseudomonas ในดินแฉะขาด O2!)
- Eutrophication: ปุ๋ย N/P ไหลลงน้ำ → สาหร่ายบาน (Algal bloom) บังแสง → ตายทับถม → แบคทีเรียใช้ออกซิเจนย่อยสลายจน DO ต่ำ → ปลาตาย

2. Ecological Succession (การเปลี่ยนแปลงแทนที่) & Biomes:
- Primary succession (บนพื้นที่ไร้ดิน เช่น หินภูเขาไฟใหม่ เริ่มจาก Lichen → มอส → หญ้า → ไม้ใหญ่ Climax community) vs Secondary succession (มีดินเดิมเหลือ เช่น หลังไฟป่า/ไร่ร้าง ฟื้นตัวเร็วกว่า!)
- ไบโอมเด่น: Tundra (Permafrost ไม่มีไม้ใหญ่), Taiga (ป่าสนใหญ่สุด), Temperate deciduous (ผลัดใบ), Tropical rainforest (หลากหลายสูงสุด!), Savanna, Desert

3. ประชากรศาสตร์ (Population Ecology):
- J-curve (Exponential): $dN/dt = rN$ ทรัพยากรไม่จำกัด | S-curve (Logistic): $dN/dt = rN(1 - N/K)$ ชะลอเข้าสู่ Carrying capacity ($K$)
- r-strategist (ลูกดก โตไว ตายง่าย ไม่เลี้ยงดู เช่น แมลง) vs K-strategist (ลูกน้อย โตช้า เลี้ยงดี อยู่ใกล้ K เช่น ช้าง/มนุษย์)
- Capture-Mark-Recapture (คำนวณจำนวนประชากร): $N = (M \times n) / m$ โดย $M$ = จับทำเครื่องหมายรอบแรก, $n$ = จับทั้งหมดรอบสอง, $m$ = ตัวที่มีเครื่องหมายในรอบสอง!`,
    highlights: [
      { id: 'hl-bio-eco1', text: 'N = (M × n) / m', color: 'amber', createdAt: NOW },
      { id: 'hl-bio-eco2', text: 'Denitrification: NO3- → N2 กลับอากาศ', color: 'rose', createdAt: NOW },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
};

export const BIO_CURRICULUM_SUMMARIES: Record<string, StructuredSummary> = {
  'bio-ch-cell-energy': {
    nodeId: 'bio-ch-cell-energy',
    bigPicture: 'หน่วยฐานรากของ A-Level Biology ครอบคลุมตั้งแต่เคมีระดับโมเลกุลของคาร์บอน-เอนไซม์ โครงสร้างออร์แกเนลล์-เยื่อหุ้มเซลล์ กลไกแบ่งเซลล์ $2C \\to 4C$ จนถึงโรงงานผลิต $\\text{ATP}$ ในไมโทคอนเดรีย',
    subtopicOutline: [
      { id: 'bce-1', title: '1. สารชีวโมเลกุล & เอนไซม์', summary: 'จำแนก 4 กลุ่มสารหลัก พันธะเคมี และกราฟ $V_{\\max} / K_m$ ของการยับยั้งเอนไซม์' },
      { id: 'bce-2', title: '2. โครงสร้างเซลล์ & การลำเลียง', summary: 'เปรียบเทียบ 70S/80S ออร์แกเนลล์ และกลไกผ่านเยื่อหุ้ม Passive vs Active ($\\text{Na}^+/\\text{K}^+$ pump)' },
      { id: 'bce-3', title: '3. วัฏจักรเซลล์ Mitosis & Meiosis', summary: 'ความต่างระหว่าง Chromosome vs Chromatid, Synapsis และ Nondisjunction' },
      { id: 'bce-4', title: '4. การหายใจระดับเซลล์', summary: 'บัญชีพลังงาน Glycolysis + Krebs + ETC (~30–32 ATP) และการรีไซเคิล $\\text{NAD}^+$ ในการหมัก' },
    ],
    whatsNext: [
      { id: 'nbce-1', label: '1. สารชีวโมเลกุล & เอนไซม์', targetNodeId: 'bio-sub-biomolecules', rationale: 'เริ่มบทที่ 1 เพื่อปูพื้นฐานพันธะและกลไกเอนไซม์' },
      { id: 'nbce-2', label: '4. การหายใจระดับเซลล์', targetNodeId: 'bio-sub-respiration', rationale: 'เชื่อมความเข้าใจ ATP ไปสู่การสังเคราะห์แสงในบทถัดไป' },
    ],
    takeaways: [
      { id: 'tbce-1', text: '70S Ribosome พบทั้งใน Prokaryote, Mitochondria และ Chloroplast ซึ่งเป็นหลักฐานของ Endosymbiosis', pinned: true },
      { id: 'tbce-2', text: 'ใน S-phase ปริมาณ DNA เพิ่มจาก 2C → 4C แต่จำนวนชุดโครโมโซม (2n) ยังเท่าเดิม!', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-bce-1',
        title: 'เส้นทางสเกลเล็ก → สเกลเซลล์',
        steps: [
          { id: 'pfb1-1', label: 'Macromolecules', detail: 'Monomer ต่อด้วย Dehydration เกิด Glycosidic, Peptide, Ester, Phosphodiester' },
          { id: 'pfb1-2', label: 'Membrane & Compartments', detail: 'คัดเลือกสารผ่าน Phospholipid bilayer และผลิต ATP/โปรตีนตามออร์แกเนลล์' },
          { id: 'pfb1-3', label: 'Division & Energy', detail: 'ใช้ ATP จาก Cellular respiration ขับเคลื่อน Spindle และ Checkpoints ก่อนแบ่งตัว' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-bce-1',
        title: 'สรุป 4 หน่วยย่อยใน Unit 1',
        columns: ['บทเรียน', 'จุดออกสอบอันดับ 1', 'คีย์เวิร์ดห้ามลืม'],
        rows: [
          ['1. ชีวโมเลกุล & เอนไซม์', 'Competitive vs Non-competitive', 'Km, Vmax, Non-reducing Sucrose'],
          ['2. เซลล์ & การลำเลียง', 'Endomembrane & Osmosis (Ψ)', 'Plasmolysis, Turgid, 3 Na⁺ / 2 K⁺'],
          ['3. การแบ่งเซลล์', 'กราฟ DNA 4C & Crossing over', 'Homologous (M-I) vs Sister chromatids (M-II)'],
          ['4. หายใจระดับเซลล์', 'ตัวรับ e⁻ สุดท้าย & การหมัก', 'O₂ → H₂O, NAD⁺ regeneration'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-ch-transport': {
    nodeId: 'bio-ch-transport',
    bigPicture: 'รวมระบบสรีรวิทยาพืชตั้งแต่การดูดซึมน้ำ-ธาตุอาหารผ่าน Xylem การส่งน้ำตาลผ่าน Phloem ไปจนถึงวงจรปฏิสนธิซ้อนและฮอร์โมนพืช 5 ชนิด',
    subtopicOutline: [
      { id: 'btr-1', title: '5.1 Xylem & Cohesion-Tension', summary: 'Apoplast/Symplast ที่ Casparian strip และแรงดึงจากการคายน้ำผ่านปากใบ' },
      { id: 'btr-2', title: '5.2 Phloem Mass Flow', summary: 'การโหลดซูโครสด้วย $\\text{H}^+$ co-transport เพื่อดึงน้ำสร้างแรงดันเต่ง Source → Sink' },
      { id: 'btr-3', title: '5.3 การสืบพันธุ์พืชดอก & ฮอร์โมนพืช', summary: 'Double fertilization ($2n$ Zygote + $3n$ Endosperm) และบทบาท Auxin, GA, CK, ABA, Ethylene' },
    ],
    whatsNext: [
      { id: 'nbtr-1', label: '5.2 Phloem Mass Flow', targetNodeId: 'bio-sub-phloem', rationale: 'ดูภาพรวม Source-to-Sink เทียบกับ Xylem' },
      { id: 'nbtr-2', label: '5.3 การสืบพันธุ์พืชดอก & ฮอร์โมนพืช', targetNodeId: 'bio-sub-plant-repro', rationale: 'ต่อเรื่องปฏิสนธิซ้อนและฮอร์โมนพืช 5 ตัว' },
    ],
    takeaways: [
      { id: 'tbtr-1', text: 'Endosperm ของพืชดอกเป็น 3n (Triploid) ส่วนตัวอ่อน Zygote เป็น 2n เสมอ', pinned: true },
    ],
    updatedAt: NOW,
  },
  'bio-ch-photosynth': {
    nodeId: 'bio-ch-photosynth',
    bigPicture: 'กระบวนการเปลี่ยนพลังงานแสงเป็นพลังงานเคมีในคลอโรพลาสต์ แบ่งเป็นปฏิกิริยาใช้แสงบน Thylakoid เพื่อผลิต ATP/NADPH และวัฏจักรคัลวินใน Stroma พร้อมกลไกปรับตัวในพืช C4 และ CAM',
    subtopicOutline: [
      { id: 'bph-1', title: '6.1 Light-Dependent Reaction', summary: 'Photolysis น้ำ ($\\text{O}_2$ ออกมาจาก $\\text{H}_2\\text{O}$), Non-cyclic Z-scheme และ Cyclic Photophosphorylation' },
      { id: 'bph-2', title: '6.2 Calvin Cycle & C3/C4/CAM', summary: 'เอนไซม์ RuBisCO vs PEPcase และการแยกพื้นที่ (C4) กับแยกเวลา (CAM)' },
    ],
    whatsNext: [
      { id: 'nbph-1', label: '6.1 Light-Dependent Reaction', targetNodeId: 'bio-sub-light', rationale: 'เจาะลึกระบบแสง PS II → PS I และ ATP synthase' },
      { id: 'nbph-2', label: '6.2 Calvin Cycle & C3/C4/CAM', targetNodeId: 'bio-sub-calvin-c4cam', rationale: 'เปรียบเทียบ Photorespiration ใน C3 vs C4 vs CAM' },
    ],
    takeaways: [
      { id: 'tbph-1', text: 'สร้างกลูโคส 1 โมเลกุลใน Calvin Cycle ใช้ 6 CO₂ + 18 ATP + 12 NADPH', pinned: true },
    ],
    updatedAt: NOW,
  },
  'bio-ch-physiology': {
    nodeId: 'bio-ch-physiology',
    bigPicture: 'สรีรวิทยาการรักษาสมดุลของมนุษย์และสัตว์ ตั้งแต่การรับสารอาหาร-ออกซิเจน การกำจัดเชื้อโรค-ของเสีย การสั่งการผ่านกระแสประสาท-ฮอร์โมน ไปจนถึงการเคลื่อนที่และการสืบพันธุ์',
    subtopicOutline: [
      { id: 'bps-1', title: '7. ย่อยอาหาร หมุนเวียนเลือด & หายใจ', summary: 'เอนไซม์เฉพาะ pH, ECG & Cardiac cycle, Bohr shift และ $\\text{HCO}_3^-$ chloride shift' },
      { id: 'bps-2', title: '8. ภูมิคุ้มกัน & ระบบขับถ่าย', summary: 'CD4 Helper T-cell, Plasma/Memory B-cell, และกลไกดูดกลับ Countercurrent ที่ Loop of Henle' },
      { id: 'bps-3', title: '9. ประสาท สัมผัส & ต่อมไร้ท่อ', summary: 'Action potential $-70 \\to +30\\text{ mV}$, สมอง ตา หู, และฮอร์โมนคุมระดับน้ำตาล/แคลเซียม' },
      { id: 'bps-4', title: '10. การเคลื่อนที่ & สืบพันธุ์มนุษย์', summary: 'Sliding filament ($A$-band คงที่!) และฮอร์โมนรอบเดือน FSH/LH/Estrogen/Progesterone' },
    ],
    whatsNext: [
      { id: 'nbps-1', label: '7. ย่อยอาหาร หมุนเวียน & หายใจ', targetNodeId: 'bio-sub-digestion-circ-resp', rationale: 'เริ่มระบบอวัยวะกลุ่มแรกทันที' },
      { id: 'nbps-2', label: '9. ประสาท สัมผัส & ต่อมไร้ท่อ', targetNodeId: 'bio-sub-nervous-endocrine', rationale: 'ดูกราฟ Action potential และแกนฮอร์โมน' },
    ],
    takeaways: [
      { id: 'tbps-1', text: '70% ของ CO₂ ขนส่งในเลือดในรูป HCO₃⁻ ส่วนตัวกระตุ้นการหายใจหลักที่ Medulla คือระดับ CO₂/H⁺', pinned: true },
    ],
    updatedAt: NOW,
  },
  'bio-ch-genetics-eco': {
    nodeId: 'bio-ch-genetics-eco',
    bigPicture: 'เชื่อมระดับยีนสู่ระดับโลก: จากรหัสพันธุกรรมและกฎเมนเดล สู่การเปลี่ยนความถี่อัลลีลในประชากร วิวัฒนาการ การจำแนกสปีชีส์ และสมดุลพลังงานในระบบนิเวศ',
    subtopicOutline: [
      { id: 'bge-1', title: '11. พันธุศาสตร์ & ไบโอเทค', summary: 'เมนเดลส่วนขยาย, $5\'\\to3\'$ Replication, Lac Operon, PCR/CRISPR และ $p^2+2pq+q^2=1$' },
      { id: 'bge-2', title: '12. วิวัฒนาการ & ความหลากหลาย', summary: 'Selection 3 แบบ, Allopatric vs Sympatric speciation และ 9 Phyla เด่นใน Animalia' },
      { id: 'bge-3', title: '13. นิเวศวิทยา & ประชากร', summary: 'กฎพลังงาน 10%, Nitrogen cycle, Succession และ Mark-Recapture $N=(M\\times n)/m$' },
    ],
    whatsNext: [
      { id: 'nbge-1', label: '11. พันธุศาสตร์ & ไบโอเทค', targetNodeId: 'bio-sub-genetics', rationale: 'ทวน DNA replication, Operon และโจทย์ Hardy–Weinberg' },
      { id: 'nbge-2', label: '13. นิเวศวิทยา & ประชากร', targetNodeId: 'bio-sub-ecology', rationale: 'ทวน Nitrogen cycle และสูตรนับประชากร' },
    ],
    takeaways: [
      { id: 'tbge-1', text: 'โจทย์ Hardy–Weinberg ให้เริ่มจาก q² (ผู้แสดงลักษณะด้อย) เสมอ ห้ามเริ่มจากกลุ่มลักษณะเด่นที่ปนพาหะ!', pinned: true },
    ],
    updatedAt: NOW,
  },

  // SUBTOPICS (12 FULLY CURATED CHAPTERS + EXISTING bio-sub-xylem)
  'bio-sub-biomolecules': {
    nodeId: 'bio-sub-biomolecules',
    bigPicture:
      'สิ่งมีชีวิตสร้างโมเลกุลขนาดใหญ่จากมอนอเมอร์ผ่านปฏิกิริยาควบแน่น (Dehydration) โดยมีโครงสร้าง 3 มิติเป็นตัวกำหนดหน้าที่ — โดยเฉพาะโปรตีนและเอนไซม์ที่เสียรูปไม่ได้เพราะ Active site จะจับซับสเตรตไม่ได้ทันที',
    subtopicOutline: [
      { id: 'b1-o1', title: '1. คาร์โบไฮเดรต & น้ำตาลรีดิวซ์', summary: 'กลูโคส $\\alpha$ (แป้ง/ไกลโคเจน สะสมพลังงาน) vs $\\beta$ (เซลลูโลสโครงสร้าง); Sucrose เป็น Non-reducing sugar!', figureKey: 'svg/bio-illust-biomolecules', figureCaption: 'โครงสร้างวงแหวน α vs β, โปรตีน 4 ระดับ และคู่เบส DNA' },
      { id: 'b1-o2', title: '2. โครงสร้างโปรตีน 4 ระดับ', summary: 'Primary (Peptide) → Secondary (H-bond $\\alpha/\\beta$) → Tertiary (Disulfide -S-S-, Hydrophobic, Ionic) → Quaternary' },
      { id: 'b1-o3', title: '3. ลิพิด & กรดนิวคลีอิก', summary: 'Ester bond ใน Triglyceride/Phospholipid; กฎ Chargaff $A=T$ (2 H-bonds), $C\\equiv G$ (3 H-bonds)' },
      { id: 'b1-o4', title: '4. จลนศาสตร์ของเอนไซม์ ($V_{\\max}, K_m$)', summary: 'Competitive ยับยั้งที่ Active site ($\\uparrow K_m$, $V_{\\max}$ คงที่); Non-competitive จับ Allosteric ($\\downarrow V_{\\max}$, $K_m$ คงที่)', figureKey: 'svg/bio-biomolecules-enzyme', figureCaption: 'กราฟอัตราเร็วเอนไซม์เปรียบเทียบ Competitive vs Non-Competitive Inhibition' },
    ],
    whatsNext: [
      { id: 'nb1-1', label: '2. โครงสร้างเซลล์ & การลำเลียง', targetNodeId: 'bio-sub-cell-transport', rationale: 'ดูว่า Phospholipid bilayer และโปรตีนทำหน้าที่สร้างเยื่อหุ้มเซลล์อย่างไร' },
    ],
    takeaways: [
      { id: 'tb1-1', text: 'Sucrose (Glu+Fru) ให้ผลลบกับ Benedict (สีฟ้าคงเดิม) ต้องต้มกับกรด HCl แล้วทำให้เป็นกลางก่อนถึงจะทดสอบพบ!', pinned: true },
      { id: 'tb1-2', text: 'จุดออกสอบกราฟเอนไซม์: ถ้ายับยั้งแล้วเพิ่ม [S] มากๆ กลับมาเร็วเท่าเดิมได้ = Competitive; ถ้าความเร็วสูงสุดตกลงตลอด = Non-competitive', pinned: true },
      { id: 'tb1-3', text: 'Denaturation ทำลายพันธะ H-bond/Ionic/Disulfide ในโครงสร้าง 2°–4° แต่ไม่ได้ตัดพันธะ Peptide ของ Primary!', pinned: false },
    ],
    processFlows: [
      {
        id: 'pf-b1-1',
        title: 'กลไกเอนไซม์เร่งปฏิกิริยา (Induced-Fit Model)',
        steps: [
          { id: 'pfb1s1', label: '1. Substrate Binding', detail: 'ซับสเตรตเข้าจับ Active site ทำให้เอนไซม์ปรับรูปเล็กน้อยให้กระชับพอดี' },
          { id: 'pfb1s2', label: '2. Lowering Ea', detail: 'เกิด Enzyme-Substrate Complex ที่บิด/ตึงพันธะให้แตกตัวง่าย ลดพลังงานกระตุ้น Ea' },
          { id: 'pfb1s3', label: '3. Product Release', detail: 'ได้ผลิตภัณฑ์ (ΔH ของปฏิกิริยายังคงเท่าเดิม) และเอนไซม์คืนรูปพร้อมใช้ซ้ำทันที' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b1-1',
        title: 'เปรียบเทียบการยับยั้งเอนไซม์ (Enzyme Inhibition)',
        columns: ['สมบัติ', 'Competitive Inhibitor', 'Non-Competitive Inhibitor'],
        rows: [
          ['ตำแหน่งจับ', 'Active site (แย่งที่กับซับสเตรต)', 'Allosteric site (คนละตำแหน่ง)'],
          ['ผลต่อ Vmax', 'คงเดิม (ถ้าเพิ่ม [S] มากพอ)', 'ลดลงเสมอ (เอนไซม์เสียสภาพบางส่วน)'],
          ['ผลต่อค่า Km', 'เพิ่มขึ้น (จับได้แย่ลงที่ [S] ต่ำ)', 'เท่าเดิม (เอนไซม์ที่เหลือยังจับปกติ)'],
          ['การแก้ไข', 'เติม Substrate เพิ่มเอาชนะได้', 'เติม Substrate เพิ่มก็ไม่หาย'],
        ],
      },
      {
        id: 'ct-b1-2',
        title: 'พอลิแซ็กคาไรด์เด่น 3 ชนิด',
        columns: ['ชนิด', 'มอนอเมอร์ & พันธะ', 'โครงสร้าง & หน้าที่'],
        rows: [
          ['Starch (แป้ง)', 'α-Glucose (α-1,4 & α-1,6)', 'สะสมในพืช (Amylose เกลียว + Amylopectin แตกกิ่ง)'],
          ['Glycogen', 'α-Glucose (α-1,4 & α-1,6)', 'แตกแขนงถี่สุด สะสมในตับ/กล้ามเนื้อสัตว์'],
          ['Cellulose', 'β-Glucose (β-1,4 พลิกสลับ 180°)', 'เส้นใยตรงเรียงขนาน H-bond สร้างผนังเซลล์พืช'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-cell-transport': {
    nodeId: 'bio-sub-cell-transport',
    bigPicture:
      'เซลล์ยูคาริโอตแบ่งงานอย่างเป็นระบบผ่านระบบ Endomembrane และควบคุมสภาพแวดล้อมภายในด้วยเยื่อหุ้มเซลล์แบบ Fluid Mosaic ซึ่งเลือกวิธีการลำเลียงตามขนาด มีขั้ว และทิศทางเทียบกับ Concentration Gradient',
    subtopicOutline: [
      { id: 'b2-o1', title: '1. กล้องจุลทรรศน์ ($M = I/A$)', summary: 'Light (~200 nm ดูเซลล์เป็นได้) vs TEM (ภายใน ~0.2 nm) vs SEM (ผิว 3 มิติ)' },
      { id: 'b2-o2', title: '2. ออร์แกเนลล์ 3 กลุ่ม & Endomembrane', summary: 'เส้นทางส่งโปรตีน: RER → Transport vesicle → Golgi → Secretory vesicle → Exocytosis', figureKey: 'img/bio-cell-membrane', figureCaption: 'ภาพตัดขวางเซลล์ยูคาริโอต & เยื่อหุ้มเซลล์ Fluid Mosaic' },
      { id: 'b2-o3', title: '3. Osmosis & ชลศักย์ ($\\Psi$)', summary: 'Hypertonic ทำให้เซลล์สัตว์เหี่ยว / พืชเกิด Plasmolysis; Hypotonic ทำให้สัตว์แตก / พืชเต่ง (Turgid)' },
      { id: 'b2-o4', title: '4. Active & Bulk Transport', summary: '$\\text{Na}^+/\\text{K}^+$ pump ใช้ ATP ดัน $3\\text{ Na}^+$ ออก : $2\\text{ K}^+$ เข้า; Endo/Exocytosis ใช้เวสิเคิล', figureKey: 'svg/bio-membrane-transport', figureCaption: 'เปรียบเทียบ Simple/Facilitated Diffusion vs Na⁺/K⁺ Pump vs Vesicles' },
    ],
    whatsNext: [
      { id: 'nb2-1', label: '3. วัฏจักรเซลล์ Mitosis & Meiosis', targetNodeId: 'bio-sub-cell-division', rationale: 'ดูการทำงานของ Cytoskeleton และ Centriole ในการแยกโครโมโซม' },
    ],
    takeaways: [
      { id: 'tb2-1', text: 'เซลล์พืชชั้นสูงไม่มี Centriole แต่ยังแบ่งเซลล์ได้โดยสร้าง Spindle fiber จาก MTOC แทน!', pinned: true },
      { id: 'tb2-2', text: 'ระวังสูตรกำลังขยาย: แปลงหน่วยให้ตรงกันก่อนเสมอ (1 mm = 1,000 μm = 1,000,000 nm)', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b2-1',
        title: 'เส้นทางสังเคราะห์และส่งออกโปรตีน (Endomembrane Pathway)',
        steps: [
          { id: 'pfb2s1', label: '1. RER Translation', detail: 'Ribosome บน RER สังเคราะห์สาย Polypeptide แล้วพับตัวใน Lumen ของ RER' },
          { id: 'pfb2s2', label: '2. Golgi Modification', detail: 'Transport vesicle พาไปฝั่ง cis-Golgi เพื่อเติมน้ำตาล (Glycoprotein) และคัดแยก' },
          { id: 'pfb2s3', label: '3. Exocytosis', detail: 'Secretory vesicle เคลื่อนตาม Microtubule ไปเชื่อมกับเยื่อหุ้มเซลล์เพื่อหลั่งออกนอกเซลล์' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b2-1',
        title: 'เปรียบเทียบการลำเลียงผ่านเยื่อหุ้มเซลล์',
        columns: ['วิธีลำเลียง', 'พลังงาน (ATP)', 'โปรตีนตัวพา / ทิศทาง'],
        rows: [
          ['Simple Diffusion', 'ไม่ใช้', 'ไม่ใช้ • ตาม gradient (O₂, CO₂, สเตียรอยด์)'],
          ['Facilitated Diffusion', 'ไม่ใช้', 'ใช้ Channel / Carrier • ตาม gradient (ไอออน, กลูโคส)'],
          ['Active Transport', 'ใช้ ATP', 'ใช้ Carrier/Pump • ต้าน gradient (Na⁺/K⁺ pump)'],
          ['Endo / Exocytosis', 'ใช้ ATP + Vesicle', 'ขนส่งโมเลกุลใหญ่/โปรตีน/แบคทีเรีย'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-cell-division': {
    nodeId: 'bio-sub-cell-division',
    bigPicture:
      'Mitosis รักษาความคงตัวทางพันธุกรรม ($2n \\to 2n$) เพื่อการเติบโตและซ่อมแซม ส่วน Meiosis ลดจำนวนโครโมโซมลงครึ่งหนึ่ง ($2n \\to n$) พร้อมสลับชิ้นส่วนและจัดเรียงอิสระเพื่อสร้างความหลากหลายในเซลล์สืบพันธุ์',
    subtopicOutline: [
      { id: 'b3-o1', title: '1. Interphase ($G_1 \\to S \\to G_2$)', summary: '$S$-phase จำลอง DNA จาก $2C \\to 4C$ แต่จำนวนแท่ง/ชุดโครโมโซม ($2n$) ยังไม่เพิ่ม!', figureKey: 'svg/bio-cell-cycle-dna', figureCaption: 'กราฟปริมาณ DNA (2C → 4C) ตลอดวัฏจักร Mitosis vs Meiosis' },
      { id: 'b3-o2', title: '2. Mitosis & Cytokinesis', summary: 'Sister chromatids แยกที่ Anaphase; สัตว์คอดด้วย Actin furrow vs พืชสร้าง Cell plate' },
      { id: 'b3-o3', title: '3. Meiosis I & Meiosis II', summary: 'M-I แยก Homologous (เกิด Crossing over ที่ Prophase I); M-II แยก Sister chromatids', figureKey: 'svg/bio-illust-mitosis-meiosis', figureCaption: 'ภาพ Chiasma Crossing Over และ Anaphase I vs II' },
      { id: 'b3-o4', title: '4. Nondisjunction & Checkpoints', summary: 'โครโมโซมไม่แยกตัวทำให้เกิด Trisomy 21 ($2n+1=47$) หรือ Monosomy ($2n-1=45$)' },
    ],
    whatsNext: [
      { id: 'nb3-1', label: '11. พันธุศาสตร์เมนเดล & HWE', targetNodeId: 'bio-sub-genetics', rationale: 'เชื่อม Independent assortment ใน Metaphase I กับกฎข้อ 2 ของเมนเดล' },
      { id: 'nb3-2', label: '4. การหายใจระดับเซลล์', targetNodeId: 'bio-sub-respiration', rationale: 'ต่อบทที่ 4 เพื่อดูแหล่งสร้าง ATP สำหรับการแบ่งตัว' },
    ],
    takeaways: [
      { id: 'tb3-1', text: 'Prophase I ของ Meiosis มี 5 ระยะย่อย (L-Z-P-D-D): Crossing over เกิดที่ Pachytene และเห็น Chiasma ชัดที่ Diplotene!', pinned: true },
      { id: 'tb3-2', text: 'Anaphase I ของ Meiosis: Centromere ยังไม่แยก! จึงแยก Homologous chromosome ทั้งคู่ที่มี 2 sister chromatids ออกจากกัน', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b3-1',
        title: 'สรุปปริมาณ DNA (C) และชุดโครโมโซม (n) ตลอด Meiosis',
        steps: [
          { id: 'pfb3s1', label: 'G₁ → S → G₂ (2n: 2C → 4C)', detail: 'จำลอง DNA เสร็จได้ 2n ที่มี 2 sister chromatids ต่อแท่ง (4C)' },
          { id: 'pfb3s2', label: 'Meiosis I (2n,4C → n,2C)', detail: 'Crossing over + แยก Homologous chromosomes ได้ 2 เซลล์ลูกแบบ haploid' },
          { id: 'pfb3s3', label: 'Meiosis II (n,2C → n,1C)', detail: 'แยก Sister chromatids ได้ 4 เซลล์สืบพันธุ์ที่แตกต่างกันทางพันธุกรรม' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b3-1',
        title: 'Mitosis vs. Meiosis',
        columns: ['หัวข้อเปรียบเทียบ', 'Mitosis', 'Meiosis'],
        rows: [
          ['จำนวนครั้งที่แบ่ง', '1 ครั้ง → 2 เซลล์ลูก', '2 ครั้ง → 4 เซลล์ลูก'],
          ['จำนวนโครโมโซมลูก', '2n (เท่าเดิม)', 'n (ลดลงครึ่งหนึ่ง)'],
          ['Synapsis & Crossing Over', 'ไม่เกิด', 'เกิดใน Prophase I'],
          ['สิ่งที่แยกใน Anaphase', 'Sister chromatids', 'M-I: Homologous | M-II: Sister chromatids'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-respiration': {
    nodeId: 'bio-sub-respiration',
    bigPicture:
      'การหายใจระดับเซลล์ค่อย ๆ ปลดปล่อยพลังงานจากพันธะ $\\text{C-H}$ ของกลูโคสผ่าน $\\text{NADH}$ และ $\\text{FADH}_2$ เพื่อนำไปสร้างเกรเดียนต์โปรตอนขับเคลื่อน $\\text{ATP Synthase}$ บนเยื่อชั้นในไมโทคอนเดรีย',
    subtopicOutline: [
      { id: 'b4-o1', title: '1. Glycolysis (Cytosol)', summary: 'Glucose $6C \\to 2$ Pyruvate $3C$ ได้สุทธิ $2\\text{ ATP} + 2\\text{ NADH}$ (ไม่ใช้ $\\text{O}_2$)' },
      { id: 'b4-o2', title: '2. Link & Krebs Cycle (Matrix)', summary: 'ปล่อย $\\text{CO}_2$ ทั้งหมด 6 ตัว (2 จาก Link + 4 จาก Krebs); 2 รอบ Krebs ได้ $2\\text{ ATP} + 6\\text{ NADH} + 2\\text{ FADH}_2$', figureKey: 'svg/bio-cellular-respiration', figureCaption: 'บัญชีคาร์บอนและ ATP ต่อ 1 โมเลกุลกลูโคส' },
      { id: 'b4-o3', title: '3. ETC & Chemiosmosis (Cristae)', summary: '$\\text{O}_2$ เป็นตัวรับ $e^-$ ตัวสุดท้ายรวมกับ $\\text{H}^+$ เป็นน้ำ ได้พลังงานหลัก $\\sim 26\\text{–}28\\text{ ATP}$', figureKey: 'img/bio-respiration-mito', figureCaption: 'ไมโทคอนเดรีย 4 ขั้นตอน: Cytosol → Matrix → Cristae ATP Synthase' },
      { id: 'b4-o4', title: '4. การหมัก (Fermentation)', summary: 'เปลี่ยน NADH กลับเป็น $\\text{NAD}^+$ เพื่อให้ Glycolysis เกิดต่อได้ ($2\\text{ ATP}$): Alcohol (ปล่อย $\\text{CO}_2$) vs Lactic acid' },
    ],
    whatsNext: [
      { id: 'nb4-1', label: '6.1 Light-Dependent Reaction', targetNodeId: 'bio-sub-light', rationale: 'เทียบ Chemiosmosis บน Cristae กับ Thylakoid ในคลอโรพลาสต์' },
    ],
    takeaways: [
      { id: 'tb4-1', text: 'ถ้าขาดออกซิเจน: ไม่ใช่แค่ ETC ที่หยุด แต่ Krebs Cycle และ Link Reaction ก็หยุดตามทันทีเพราะไม่มี NAD⁺ และ FAD มารับอิเล็กตรอน!', pinned: true },
      { id: 'tb4-2', text: 'Alcohol fermentation ในยีสต์ปล่อยแก๊ส CO₂ (ทำให้ขนมปังฟู) แต่ Lactic acid fermentation ในกล้ามเนื้อไม่มีการปล่อย CO₂', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b4-1',
        title: 'บัญชีพลังงาน 4 ขั้นตอนต่อ 1 กลูโคส',
        steps: [
          { id: 'pfb4s1', label: '1. Glycolysis (Cytosol)', detail: 'ลงทุน 2 ได้ 4 → สุทธิ 2 ATP + 2 NADH + 2 Pyruvate' },
          { id: 'pfb4s2', label: '2. Pyruvate Oxidation', detail: '2 Pyruvate → 2 Acetyl-CoA + 2 CO₂ + 2 NADH (0 ATP)' },
          { id: 'pfb4s3', label: '3. Krebs Cycle (2 รอบ)', detail: '4 CO₂ + 2 ATP + 6 NADH + 2 FADH₂' },
          { id: 'pfb4s4', label: '4. ETC + ATP Synthase', detail: '10 NADH + 2 FADH₂ + 6 O₂ → 12 H₂O + ~26–28 ATP (รวมสุทธิ ~30–32 ATP)' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b4-1',
        title: 'เปรียบเทียบสถานที่และผลผลิตการหายใจระดับเซลล์',
        columns: ['ขั้นตอน', 'สถานที่', 'CO₂ / ATP สุทธิ / ตัวรับ e⁻'],
        rows: [
          ['Glycolysis', 'Cytosol', '0 CO₂ | 2 ATP | 2 NADH'],
          ['Pyruvate Oxidation', 'Matrix', '2 CO₂ | 0 ATP | 2 NADH'],
          ['Krebs Cycle', 'Matrix', '4 CO₂ | 2 ATP | 6 NADH, 2 FADH₂'],
          ['ETC + Chemiosmosis', 'Cristae', '0 CO₂ | ~26–28 ATP | O₂ → H₂O'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-phloem': {
    nodeId: 'bio-sub-phloem',
    bigPicture:
      'โฟลเอ็มขนส่งน้ำตาลซูโครส (และกรดอะมิโน) จากแหล่งสร้าง (Source) สู่แหล่งใช้หรือสะสม (Sink) แบบสองทิศทาง ผ่านกลไกโหลดแบบ Active ที่ปลายทางต้นน้ำและไหลตามความดันเต่งแบบ Bulk flow',
    subtopicOutline: [
      { id: 'b52-o1', title: '1. Sieve Tube + Companion Cell', summary: 'Sieve tube มีชีวิตแต่ไร้ Organelles เพื่อให้ท่อโล่ง อาศัย Companion cell จ่าย ATP ทาง Plasmodesmata' },
      { id: 'b52-o2', title: '2. Phloem Loading ($\\text{H}^+$ Co-transport)', summary: 'ปั๊ม $\\text{H}^+$ ออกแล้วดึง $\\text{H}^+$ พร้อม Sucrose กลับเข้าท่อ $\\to$ ชลศักย์ต่ำ $\\to$ น้ำจาก Xylem ไหลเข้า', figureKey: 'svg/bio-phloem-massflow', figureCaption: 'Münch Mass Flow จาก Source สู่ Sink' },
      { id: 'b52-o3', title: '3. Mass Flow สู่ Sink', summary: 'ความดันเต่งสูงผลักน้ำตาลไหลไปยัง Sink ที่มีแรงดันต่ำกว่า จากนั้นน้ำกลับคืนสู่ Xylem' },
    ],
    whatsNext: [
      { id: 'nb52-1', label: '5.1 Xylem & Cohesion-Tension', targetNodeId: 'bio-sub-xylem', rationale: 'ทบทวนระบบท่อน้ำ Xylem ที่ส่งน้ำป้อนให้ Phloem' },
      { id: 'nb52-2', label: '5.3 การสืบพันธุ์พืชดอก & ฮอร์โมนพืช', targetNodeId: 'bio-sub-plant-repro', rationale: 'ศึกษาบทถัดไปในเรื่องพืชดอกและฮอร์โมน' },
    ],
    takeaways: [
      { id: 'tb52-1', text: 'น้ำตาลที่ลำเลียงในโฟลเอ็มคือ Sucrose (ไม่ใช่ Glucose!) เพราะ Non-reducing ไม่ทำปฏิกิริยาเสียพลังงานระหว่างทาง', pinned: true },
      { id: 'tb52-2', text: 'อวัยวะเดียวกันสลับบทบาทได้ เช่น หัวมันฝรั่งฤดูร้อนเป็น Sink (เก็บแป้ง) แต่ฤดูใบไม้ผลิเป็น Source (ส่งอาหารให้ตาอ่อน)!', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b52-1',
        title: 'Münch Mass Flow Cascade (Source → Sink)',
        steps: [
          { id: 'pfb52s1', label: '1. Active Loading', detail: 'Companion cell ใช้ ATP สร้าง H⁺ gradient เพื่อ co-transport Sucrose เข้า Sieve tube' },
          { id: 'pfb52s2', label: '2. Osmotic Pressure Rise', detail: 'ความเข้มข้นสูงทำให้ Ψ ลด → น้ำจาก Xylem ออสโมซิสเข้าท่อเกิด Hydrostatic pressure สูง' },
          { id: 'pfb52s3', label: '3. Mass Flow & Unloading', detail: 'สารละลายไหลลง Sink → ถอดน้ำตาลใช้/เปลี่ยนเป็นแป้ง → น้ำกลับคืนเข้า Xylem' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b52-1',
        title: 'Xylem vs. Phloem',
        columns: ['ลักษณะ', 'Xylem', 'Phloem'],
        rows: [
          ['สภาพเซลล์ที่โตเต็มที่', 'ตาย ไม่มีไซโทพลาซึม (ผนังลิกนินหนา)', 'มีชีวิต (Sieve tube + Companion cell)'],
          ['สารที่ลำเลียง', 'น้ำและแร่ธาตุ', 'ซูโครสและกรดอะมิโน'],
          ['ทิศทางการลำเลียง', 'ทิศเดียวขึ้นสู่ยอด', 'สองทิศทาง (Source ↔ Sink)'],
          ['การใช้พลังงาน ATP', 'Passive (แรงดึงคายน้ำ + Cohesion)', 'ต้องใช้ ATP ในการ Loading/Unloading'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-plant-repro': {
    nodeId: 'bio-sub-plant-repro',
    bigPicture:
      'พืชดอกมีวงจรชีวิตสลับรุ่นโดยปฏิสนธิซ้อน (Double Fertilization) เกิดทั้งตัวอ่อน $2n$ และอาหารเลี้ยงเอนโดสเปิร์ม $3n$ พร้อมใช้ฮอร์โมนพืช 5 ชนิดตอบสนองต่อแสง แรงโน้มถ่วง และความเครียด',
    subtopicOutline: [
      { id: 'b53-o1', title: '1. Gametophyte (n) ในดอก', summary: 'Pollen grain มี 2 Sperm ($n$); Embryo sac มี 7 เซลล์ 8 นิวเคลียส (Egg $n$ + 2 Polar nuclei $n+n$)' },
      { id: 'b53-o2', title: '2. Double Fertilization', summary: 'Sperm 1 + Egg $\\to$ Zygote ($2n$); Sperm 2 + 2 Polar nuclei $\\to$ Endosperm ($3n$)', figureKey: 'img/bio-flower-repro', figureCaption: 'ภาคตัดยาวเกสรเพศเมีย & Embryo Sac ปฏิสนธิซ้อน (2n & 3n)' },
      { id: 'b53-o3', title: '3. ฮอร์โมนพืช 5 ชนิด', summary: 'Auxin (ยืดยอด-ข่มตาข้าง), GA (งอก-ยืดข้อ), CK (แบ่งเซลล์-ต้านแก่), ABA (ปิดปากใบ-พักเมล็ด), Ethylene (สุก-ร่วง)', figureKey: 'svg/bio-plant-repro', figureCaption: 'Phototropism ของ Auxin และ 5 ฮอร์โมนพืชหลัก' },
    ],
    whatsNext: [
      { id: 'nb53-1', label: '6.1 Light-Dependent Reaction', targetNodeId: 'bio-sub-light', rationale: 'เข้าสู่บทที่ 6 กระบวนการสังเคราะห์ด้วยแสงของพืช' },
    ],
    takeaways: [
      { id: 'tb53-1', text: 'Phototropism ที่ยอด: Auxin (IAA) เคลื่อนไปด้านที่มืดกว่า → ยืดเซลล์ฝั่งมืดเร็วกว่า → ยอดโค้งหาแสง; แต่ในราก Auxin มากกลับยับยั้ง ทำให้รากโค้งหนี!', pinned: true },
      { id: 'tb53-2', text: 'คู่ฮอร์โมนต้านกันที่ออกบ่อย: Auxin (ข่มตาข้าง) vs Cytokinin (กระตุ้นตาข้าง) | GA (กระตุ้นงอก) vs ABA (พักตัวเมล็ด)', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b53-1',
        title: 'ลำดับจากถ่ายเรณู → เมล็ดและผล',
        steps: [
          { id: 'pfb53s1', label: '1. Pollination & Pollen Tube', detail: 'เรณูตกลงบนยอดเกสรเพศเมีย Tube nucleus สร้างหลอดแทงลง Micropyles' },
          { id: 'pfb53s2', label: '2. Double Fertilization', detail: 'Sperm 1 ผสม Egg ได้ Zygote (2n) และ Sperm 2 ผสม 2 Polar ได้ Endosperm (3n)' },
          { id: 'pfb53s3', label: '3. Seed & Fruit Development', detail: 'ออวุล → เมล็ด, ผนังออวุล → เปลือกเมล็ด, รังไข่ (Ovary) → ผล' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b53-1',
        title: 'สรุป 5 ฮอร์โมนพืชหลัก (Plant Growth Regulators)',
        columns: ['ฮอร์โมน', 'แหล่งสร้างหลัก', 'บทบาทสำคัญที่ออกสอบ'],
        rows: [
          ['Auxin (IAA)', 'เนื้อเยื่อเจริญปลายยอด', 'ยืดเซลล์ลำต้น, Phototropism, Apical dominance, เกิดผลไร้เมล็ด'],
          ['Gibberellin (GA)', 'ปลายยอด & เอ็มบริโอเมล็ด', 'ยืดปล้องลำต้น, กระตุ้น α-amylase ช่วยงอกเมล็ด'],
          ['Cytokinin (CK)', 'เนื้อเยื่อเจริญปลายราก', 'กระตุ้น Mitosis, แตกตาข้าง (แก้ Apical dominance), ชะลอใบแก่'],
          ['Abscisic Acid (ABA)', 'ใบแก่ & หมวกรากเมื่อแล้ง', 'กระตุ้นปิดปากใบ (K⁺ ออก), รักษา Seed dormancy'],
          ['Ethylene (C₂H₄)', 'เนื้อเยื่อผลสุก & ใบใกล้ร่วง', 'แก๊สชนิดเดียว • เร่งผลสุก (Climacteric), เร่งร่วงของใบ/ดอก'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-light': {
    nodeId: 'bio-sub-light',
    bigPicture:
      'ปฏิกิริยาแสงบนเยื่อ Thylakoid ใช้โฟตอนแตกน้ำเกิด $\\text{O}_2$ แล้วส่งอิเล็กตรอนผ่าน PS II และ PS I เพื่อปั๊มโปรตอนเข้าสู่ Lumen สร้าง $\\text{ATP}$ และรีดิวซ์ $\\text{NADP}^+$ เป็น $\\text{NADPH}$ ส่งต่อให้วัฏจักรคัลวิน',
    subtopicOutline: [
      { id: 'b61-o1', title: '1. รงควัตถุ & Absorption Spectrum', summary: 'Chlorophyll a/b ดูดซับน้ำเงินและแดงสูงสุด ทำให้ Action spectrum สอดคล้องกัน' },
      { id: 'b61-o2', title: '2. Non-Cyclic Z-Scheme', summary: 'PS II (P680) + Photolysis น้ำ $\\to$ ETC ปั๊ม $\\text{H}^+$ $\\to$ PS I (P700) $\\to$ NADPH + ATP', figureKey: 'svg/bio-light-reaction', figureCaption: 'เส้นทาง Z-Scheme และ ATP Synthase บน Thylakoid' },
      { id: 'b61-o3', title: '3. Cyclic Photophosphorylation', summary: 'ใช้เฉพาะ PS I วน e⁻ กลับเพื่อเพิ่ม ATP ให้พอกับความต้องการ (ไม่เกิด $\\text{O}_2$ และ NADPH!)' },
    ],
    whatsNext: [
      { id: 'nb61-1', label: '6.2 Calvin Cycle & พืช C3/C4/CAM', targetNodeId: 'bio-sub-calvin-c4cam', rationale: 'ดูการนำ ATP + NADPH ไปตรึง CO₂ เป็นน้ำตาล' },
    ],
    takeaways: [
      { id: 'tb61-1', text: 'ออกซิเจนที่พืชปล่อยออกมาในปฏิกิริยาสังเคราะห์แสง มาจากการแตกตัวของน้ำ (Photolysis) ที่ PS II 100%!', pinned: true },
      { id: 'tb61-2', text: 'ในคลอโรพลาสต์โปรตอนสะสมใน "Thylakoid Lumen" (ด้านใน) จึงไหลออกมาที่ "Stroma" เพื่อสร้าง ATP (ทิศตรงข้ามกับไมโทคอนเดรียที่ไหลจาก Intermembrane เข้า Matrix)', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b61-1',
        title: 'เส้นทางอิเล็กตรอนแบบไม่เป็นวัฏจักร (Z-Scheme)',
        steps: [
          { id: 'pfb61s1', label: '1. Photoactivation PS II', detail: 'แสงกระตุ้น P680 ส่ง e⁻ ขึ้นระดับสูง แล้วแตก H₂O → ½O₂ + 2H⁺ + 2e⁻ ทดแทน' },
          { id: 'pfb61s2', label: '2. Proton Pumping ETC', detail: 'Cytochrome b6f ใช้พลังงานจากการไหล e⁻ ปั๊ม H⁺ จาก Stroma เข้า Thylakoid lumen' },
          { id: 'pfb61s3', label: '3. PS I → NADPH & ATP', detail: 'P700 รับแสงส่ง e⁻ สร้าง NADPH ใน Stroma ส่วน H⁺ ไหลออกผ่าน ATP synthase สร้าง ATP' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b61-1',
        title: 'Non-Cyclic vs. Cyclic Photophosphorylation',
        columns: ['สมบัติ', 'Non-Cyclic (แบบไม่เป็นวัฏจักร)', 'Cyclic (แบบเป็นวัฏจักร)'],
        rows: [
          ['ระบบแสงที่ใช้', 'PS II (P680) + PS I (P700)', 'PS I (P700) เท่านั้น'],
          ['มีการแตกน้ำ & ปล่อย O₂', 'มี (Photolysis ที่ PS II)', 'ไม่มี'],
          ['ผลิตภัณฑ์', 'ATP + NADPH + O₂', 'ATP อย่างเดียว'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-calvin-c4cam': {
    nodeId: 'bio-sub-calvin-c4cam',
    bigPicture:
      'วัฏจักรคัลวินใน Stroma ตรึง $\\text{CO}_2$ ด้วย RuBisCO แล้วใช้น้ำตาล $\\text{G3P}$ สร้างกลูโคส; แต่ในอากาศร้อนแห้ง พืช $\\text{C}_4$ และ $\\text{CAM}$ วิวัฒนาการใช้ $\\text{PEP Carboxylase}$ ที่ไม่จับ $\\text{O}_2$ เพื่อลดการสูญเสียจาก Photorespiration',
    subtopicOutline: [
      { id: 'b62-o1', title: '1. 3 ขั้นของ Calvin Cycle', summary: 'Carbon Fixation ($\\text{RuBP+CO}_2 \\to 2\\text{PGA}$) $\\to$ Reduction (ใช้ ATP+NADPH $\\to$ G3P) $\\to$ Regeneration (ใช้ ATP คืนเป็น RuBP)', figureKey: 'img/bio-chloroplast-structure', figureCaption: 'ภาพตัดขวางคลอโรพลาสต์แสดงการส่ง ATP/NADPH เข้า Calvin Cycle' },
      { id: 'b62-o2', title: '2. วิกฤต Photorespiration', summary: 'เมื่อปิดปากใบ $\\text{CO}_2$ ต่ำ $\\text{O}_2$ สูง เอนไซม์ RuBisCO จับ $\\text{O}_2$ แทนทำให้สูญเสียคาร์บอนเปล่า ๆ' },
      { id: 'b62-o3', title: '3. พืช C4 (แยกพื้นที่) vs CAM (แยกเวลา)', summary: 'C4 ใช้ Mesophyll ตรึง $\\to$ Bundle sheath ทำ Calvin; CAM เปิดปากใบตรึงกลางคืนแล้วทำ Calvin กลางวัน', figureKey: 'svg/bio-calvin-c4cam', figureCaption: 'ตารางภาพเทียบกลยุทธ์ C₃ vs C₄ (Kranz) vs CAM' },
    ],
    whatsNext: [
      { id: 'nb62-1', label: '7. ย่อยอาหาร หมุนเวียนเลือด & หายใจ', targetNodeId: 'bio-sub-digestion-circ-resp', rationale: 'ก้าวเข้าสู่หน่วยที่ 3 สรีรวิทยามนุษย์และสัตว์' },
    ],
    takeaways: [
      { id: 'tb62-1', text: 'PEP Carboxylase ในพืช C4 และ CAM มีความไวต่อ CO₂ สูงมาก และ "ไม่จับ O₂" เลย ไม่เหมือน RuBisCO!', pinned: true },
      { id: 'tb62-2', text: 'จุดจำ C4: การตรึงคาร์บอนครั้งแรก (PEP → OAA) เกิดที่ Mesophyll แต่ Calvin Cycle เกิดที่ Bundle Sheath (มีเยื่อหุ้มคลอโรพลาสต์แบบ Kranz Anatomy)', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b62-1',
        title: 'วงจรคัลวิน 3 ระยะ (ต่อการสร้าง 1 Glucose)',
        steps: [
          { id: 'pfb62s1', label: '1. Fixation', detail: '6 CO₂ + 6 RuBP (5C) → 12 PGA (3C) โดย RuBisCO' },
          { id: 'pfb62s2', label: '2. Reduction', detail: 'ใช้ 12 ATP + 12 NADPH เปลี่ยน 12 PGA → 12 G3P (แบ่งออก 2 G3P = 1 Glucose!)' },
          { id: 'pfb62s3', label: '3. Regeneration', detail: '10 G3P (30C) + 6 ATP → ฟื้นฟูกลับเป็น 6 RuBP (30C) ต่อรอบถัดไป' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b62-1',
        title: 'เปรียบเทียบพืช C₃ vs C₄ vs CAM',
        columns: ['หัวข้อ', 'พืช C₃ (ข้าว, มะม่วง)', 'พืช C₄ (ข้าวโพด, อ้อย)', 'พืช CAM (สับปะรด, กระบองเพชร)'],
        rows: [
          ['สารตัวแรกที่เสถียรหลังตรึง', 'PGA (3C)', 'OAA (4C)', 'OAA (4C) → Malate'],
          ['เอนไซม์ตรึงครั้งแรก', 'RuBisCO', 'PEP Carboxylase', 'PEP Carboxylase'],
          ['กลยุทธ์หนี Photorespiration', 'ไม่มี (สูงในอากาศร้อน)', 'แยกพื้นที่ (Mesophyll / Bundle Sheath)', 'แยกเวลา (ปากใบเปิดกลางคืน / ปิดกลางวัน)'],
          ['Kranz Anatomy', 'ไม่มี (Bundle sheath ไร้คลอโรพลาสต์)', 'มีชัดเจน (วงล้อมรอบท่อลำเลียง)', 'ไม่มี'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-digestion-circ-resp': {
    nodeId: 'bio-sub-digestion-circ-resp',
    bigPicture:
      'ระบบย่อยอาหาร หมุนเวียนเลือด และหายใจทำงานประสานกัน: นำสารอาหารระดับมอนอเมอร์เข้าเลือด/ท่อน้ำเหลือง แล้วให้หัวใจ 4 ห้องส่งผ่านวงจรปอด-กาย พร้อมใช้ฮีโมโกลบินปรับความสามารถการปล่อย $\\text{O}_2$ ตามความเป็นกรดของเนื้อเยื่อ (Bohr Shift)',
    subtopicOutline: [
      { id: 'b7-o1', title: '1. การย่อยอาหาร 3 ด่าน & การดูดซึม', summary: 'Amylase ปาก → Pepsin กระเพาะ (pH 2) → เอนไซม์ตับอ่อน+Microvilli (pH 8); กรดไขมันเข้าท่อน้ำเหลือง Lacteal' },
      { id: 'b7-o2', title: '2. หัวใจ คลื่น ECG & หลอดเลือด', summary: 'SA node กระตุ้น P wave → QRS (Ventricle หด) → T wave; Capillary ไหลช้าสุดแลกเปลี่ยนสาร', figureKey: 'img/bio-heart-circulation', figureCaption: 'หัวใจ 4 ห้อง, ลิ้นหัวใจ, SA/AV node และ Chloride Shift ที่ถุงลมปอด' },
      { id: 'b7-o3', title: '3. การขนส่งแก๊ส & Bohr Shift', summary: 'High $\\text{CO}_2$ / Low pH ทำให้กราฟ Hb เลื่อนขวาปล่อย $\\text{O}_2$ มากขึ้น; 70% $\\text{CO}_2$ วิ่งในรูป $\\text{HCO}_3^-$ (Chloride shift)', figureKey: 'svg/bio-heart-bohr', figureCaption: 'กราฟ O₂–Hemoglobin Bohr Shift เลื่อนขวาเมื่อ CO₂ สูง/pH ต่ำ' },
    ],
    whatsNext: [
      { id: 'nb7-1', label: '8. ระบบภูมิคุ้มกัน & ระบบขับถ่าย', targetNodeId: 'bio-sub-immune-excretion', rationale: 'ติดตามเลือดที่ผ่านการกรองที่หน่วยไตและการป้องกันเชื้อโรค' },
    ],
    takeaways: [
      { id: 'tb7-1', text: 'น้ำดี (Bile) สร้างที่ตับ เก็บที่ถุงน้ำดี — ไม่มีเอนไซม์ย่อย! ทำหน้าที่แค่แตกหยดไขมัน (Emulsification) ให้ Lipase เข้าถึงง่ายขึ้น', pinned: true },
      { id: 'tb7-2', text: 'ใน Capillary ของเนื้อเยื่อ H⁺ ที่เกิดจาก H₂CO₃ จะไปแย่งจับกับ Hb ช่วยดัน O₂ ออกมา (Bohr shift) และ Cl⁻ เข้าเม็ดเลือดแดงแทน HCO₃⁻ ที่ออกสู่พลาสมา!', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b7-1',
        title: 'เส้นทางนำไฟฟ้าหัวใจ & วงจรหัวใจ (Cardiac Cycle)',
        steps: [
          { id: 'pfb7s1', label: '1. SA Node → P Wave', detail: 'Pacemaker ที่ Atrium ขวาส่งสัญญาณให้ Atria สองห้องบีบตัว' },
          { id: 'pfb7s2', label: '2. AV Node → Bundle of His → Purkinje', detail: 'หน่วงสัญญาณ ~0.1 s แล้วกระจายสู่ Ventricle เกิดคลื่น QRS + เสียง Lub (AV valve ปิด)' },
          { id: 'pfb7s3', label: '3. Relaxation → T Wave', detail: 'Ventricle คลายตัว Semilunar valve ปิดกันไหลย้อนเกิดเสียง Dub' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b7-1',
        title: 'ตารางเทียบเอนไซม์ทางเดินอาหารสำคัญ',
        columns: ['บริเวณ', 'เอนไซม์ / สารหลัก', 'pH ที่เหมาะสม & ผลผลิต'],
        rows: [
          ['ปาก (ต่อมน้ำลาย)', 'Salivary Amylase', 'pH ~7 • Starch → Maltose'],
          ['กระเพาะอาหาร', 'Pepsin (+ HCl กระตุ้น Pepsinogen)', 'pH ~1.5–2 • Protein → Polypeptides'],
          ['ลำไส้เล็ก (ตับอ่อน)', 'Trypsin, Amylase, Lipase (+ Bile)', 'pH ~8 • Peptide สั้น, Maltose, Fatty acid+Glycerol'],
          ['ผนังลำไส้เล็ก (Microvilli)', 'Maltase, Sucrase, Lactase, Dipeptidase', 'Monosaccharides & Amino acids พร้อมดูดซึม'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-immune-excretion': {
    nodeId: 'bio-sub-immune-excretion',
    bigPicture:
      'ระบบภูมิคุ้มกันแยกแยะสิ่งแปลกปลอมด้วยทั้งด่านแรกที่ไม่จำเพาะและด่าน B/T เซลล์ที่จดจำได้นานหลายปี ส่วนไตทำหน้าที่กรองของเสียไนโตรเจนและรักษาสมดุลน้ำ-ไอออนด้วยกลไก Countercurrent ของห่วงเฮนเลและฮอร์โมน ADH/Aldosterone',
    subtopicOutline: [
      { id: 'b8-o1', title: '1. Innate vs Adaptive Immunity', summary: 'Helper T (CD4) สั่งการทั้ง Humoral (B $\\to$ Plasma สร้าง Antibody) และ Cell-mediated (CD8 ฆ่าเซลล์ติดเชื้อ)', figureKey: 'svg/bio-illust-immune', figureCaption: 'ผัง Macrophage APC → Helper T (CD4⁺) → Plasma B & Cytotoxic T (CD8⁺)' },
      { id: 'b8-o2', title: '2. Primary vs Secondary & Active/Passive', summary: 'Memory cell ทำให้ตอบสนองครั้งที่ 2 เร็วกว่าและสร้าง IgG สูงกว่าหลายสิบเท่า' },
      { id: 'b8-o3', title: '3. หน่วยไต 3 ขั้น & Loop of Henle', summary: 'กรองที่ Glomerulus $\\to$ PCT ดูดกลูโคส 100% $\\to$ ขาลงดูดน้ำ / ขาขึ้นปั๊ม $\\text{NaCl}$ $\\to$ ADH ดูดน้ำที่ Collecting Duct', figureKey: 'img/bio-nephron-kidney', figureCaption: 'หน่วยไต (Nephron) จาก Glomerulus สู่ Loop of Henle และ ADH Aquaporins' },
    ],
    whatsNext: [
      { id: 'nb8-1', label: '9. ระบบประสาท สัมผัส & ต่อมไร้ท่อ', targetNodeId: 'bio-sub-nervous-endocrine', rationale: 'ดูการทำงานของ Hypothalamus ที่สร้าง ADH ส่งให้ต่อมใต้สมองส่วนหลัง' },
    ],
    takeaways: [
      { id: 'tb8-1', text: 'Glomerular filtrate ที่กรองผ่าน Bowman’s capsule มีกลูโคสและกรดอะมิโนเหมือนพลาสมาทุกอย่าง ยกเว้น "โปรตีนขนาดใหญ่และเม็ดเลือด" จากนั้นจะถูกดูดกลับ 100% ที่ PCT!', pinned: true },
      { id: 'tb8-2', text: 'เมื่อดื่มแอลกอฮอล์ → ยับยั้งการหลั่ง ADH → Collecting duct ไม่ใส่ Aquaporin → ปัสสาวะบ่อยและใส (สูญเสียน้ำ!)', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b8-1',
        title: 'การตอบสนองภูมิคุ้มกันจำเพาะ (Adaptive Immune Cascade)',
        steps: [
          { id: 'pfb8s1', label: '1. Antigen Presentation', detail: 'Macrophage/Dendritic cell กลืนเชื้อแล้วโชว์ชิ้นส่วนบน MHC-II ให้ Helper T (CD4⁺)' },
          { id: 'pfb8s2', label: '2. Clonal Selection', detail: 'CD4⁺ หลั่ง Cytokine กระตุ้น B-cell และ Cytotoxic T (CD8⁺) ที่จำเพาะต่อเชื้อให้แบ่งตัว' },
          { id: 'pfb8s3', label: '3. Effector & Memory', detail: 'Plasma cell ปล่อย Antibody + CD8⁺ ฆ่าเซลล์ติดเชื้อ และเหลือ Memory cells ไว้ป้องกันระยะยาว' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b8-1',
        title: 'เปรียบเทียบการรักษาดุลยภาพในแต่ละท่อของ Nephron',
        columns: ['ส่วนของหน่วยไต', 'การซึมผ่านน้ำ & ไอออน', 'ฮอร์โมน/กลไกควบคุม'],
        rows: [
          ['Bowman’s Capsule', 'กรองน้ำ กลูโคส ยูเรีย ไอออน (กั้นโปรตีน)', 'ความดันเลือดจาก Afferent > Efferent'],
          ['PCT', 'ดูด Glucose/AA 100%, น้ำ ~65%, HCO₃⁻', 'Active transport + Microvilli'],
          ['Descending Loop', 'ซึมน้ำออกได้ (ไม่ปั๊มเกลือ)', 'Passive osmosis สู่มวล Medulla ที่เค็มขึ้น'],
          ['Ascending Loop', 'ไม่ยอมให้น้ำออก! ปั๊ม Na⁺, Cl⁻ ออก', 'Active transport สร้าง Medullary gradient'],
          ['DCT & Collecting Duct', 'ดูดน้ำ/Na⁺ ปรับละเอียด', 'ADH (เปิด Aquaporin) & Aldosterone (ดูด Na⁺)'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-nervous-endocrine': {
    nodeId: 'bio-sub-nervous-endocrine',
    bigPicture:
      'ร่างกายประสานงานผ่านสองระบบคู่ขนาน: ระบบประสาทส่งสัญญาณไฟฟ้าเคมีอย่างฉับไวและจำเพาะจุด (Action Potential $-70 \\to +30\\text{ mV}$ + Chemical Synapse) ส่วนระบบต่อมไร้ท่อปล่อยฮอร์โมนเข้าเลือดเพื่อคุมสมดุลระยะยาวแบบ Negative Feedback',
    subtopicOutline: [
      { id: 'b9-o1', title: '1. Action Potential & Myelin Sheath', summary: 'Threshold $-55\\text{ mV}$ $\\to$ $\\text{Na}^+$ เข้า ($+30\\text{ mV}$) $\\to$ $\\text{K}^+$ ออก; ปลอกไมอีลินช่วยกระโดดแบบ Saltatory', figureKey: 'svg/bio-action-potential', figureCaption: 'กราฟ Action Potential (−70 → Threshold −55 → +30 mV)' },
      { id: 'b9-o2', title: '2. Synapse, สมอง และตา-หู', summary: '$\\text{Ca}^{2+}$ สั่งหลั่งสารสื่อประสาท; Rod vs Cone cell; Thalamus คัดกรองทุกสัมผัสยกเว้นกลิ่น', figureKey: 'img/bio-neuron-sarcomere', figureCaption: 'เซลล์ประสาทมีไมอีลิน, Nodes of Ranvier และ Chemical Synapse (Ca²⁺)' },
      { id: 'b9-o3', title: '3. ฮอร์โมน & กลไกสัญญาณ', summary: 'Peptide (cAMP นอกเซลล์) vs Steroid (จับ Receptor ในเซลล์คุมยีน); คู่ปรับ Insulin/Glucagon, Calcitonin/PTH' },
      { id: 'b9-o4', title: '4. พฤติกรรมสัตว์ (Innate vs Learned)', summary: 'Kinesis/Taxis/FAP (แต่กำเนิด) vs Habituation, Imprinting, Conditioning & Insight (เรียนรู้)' },
    ],
    whatsNext: [
      { id: 'nb9-1', label: '10. การเคลื่อนที่ & สืบพันธุ์มนุษย์', targetNodeId: 'bio-sub-muscle-repro', rationale: 'ดูคำสั่ง Action Potential สั่งการหดตัวกล้ามเนื้อลายและฮอร์โมนเพศรอบเดือน' },
    ],
    takeaways: [
      { id: 'tb9-1', text: 'Refractory period ช่วง Hyperpolarization (และ Na+ channel inactivation gate ปิด) คือเหตุผลที่กระแสประสาทวิ่งได้ทิศทางเดียว ไม่ย้อนกลับ!', pinned: true },
      { id: 'tb9-2', text: 'ต่อมใต้สมองส่วนหลังไม่ได้สร้าง ADH และ Oxytocin เอง — เซลล์ประสาทที่ Hypothalamus เป็นคนสร้างแล้วส่งมาเก็บไว้หลั่งออกที่นี่!', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b9-1',
        title: '5 ขั้นของการเกิด Action Potential และส่งข้าม Synapse',
        steps: [
          { id: 'pfb9s1', label: '1. Resting State (-70 mV)', detail: 'Na⁺/K⁺ ATPase รักษา Na⁺ นอกสูง K⁺ ในสูง และ K⁺ leak channels' },
          { id: 'pfb9s2', label: '2. Depolarization (-55 → +30 mV)', detail: 'สิ่งเร้าถึง Threshold เปิด Voltage-gated Na⁺ พุ่งเข้าในเซลล์ตามกฎ All-or-None' },
          { id: 'pfb9s3', label: '3. Repolarization & Refractory', detail: 'Na⁺ ปิด K⁺ เปิดไล่ K⁺ ออกจนต่ำกว่า -70 mV ชั่วครู่ก่อนปรับสู่ปกติ' },
          { id: 'pfb9s4', label: '4. Synaptic Ca²⁺ Trigger', detail: 'ปลายแอกซอนเปิด Ca²⁺ channel ให้ถุงสารสื่อประสาทเกิด Exocytosis สู่ตัวรับเซลล์ถัดไป' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b9-1',
        title: 'กลไกฮอร์โมน Peptide vs. Steroid',
        columns: ['หัวข้อ', 'Peptide / Catecholamines (Insulin, ADH)', 'Steroid / Thyroid (Cortisol, Testosterone, T4)'],
        rows: [
          ['ความสามารถผ่านเยื่อหุ้ม', 'ไม่ผ่าน (ละลายน้ำ)', 'ผ่านเข้าในเซลล์ได้ทันที (ละลายไขมัน)'],
          ['ตำแหน่ง Receptor', 'บนผิวเยื่อหุ้มเซลล์ (Transmembrane)', 'ใน Cytoplasm หรือ Nucleus'],
          ['กลไกกระตุ้น', 'Second messenger (เช่น cAMP, IP₃) เร็วแต่สั้น', 'จับ DNA กระตุ้น Transcription สร้างโปรตีน (ช้าแต่นาน)'],
        ],
      },
      {
        id: 'ct-b9-2',
        title: 'เปรียบเทียบพฤติกรรมสัตว์: แต่กำเนิด (Innate) vs. เรียนรู้ (Learned)',
        columns: ['ประเภทพฤติกรรม', 'กลไก / ลักษณะเด่น', 'ตัวอย่างข้อสอบ A-Level'],
        rows: [
          ['Kinesis / Taxis (Innate)', 'Kinesis ไร้ทิศ (เปลี่ยนความเร็ว) • Taxis มีทิศตรงสู่/หนีสิ่งเร้า', 'ตัวกะปิหาความชื้น (Kinesis) • พลานาเรียหนีแสง (-Phototaxis)'],
          ['Fixed Action Pattern (Innate)', 'ตอบสนองอัตโนมัติจนจบชุดเมื่อเจอ Sign stimulus', 'ปลากัดพองเหงือกเมื่อเห็นสีแดง • แม่ห่านกลิ้งไข่กลับรัง'],
          ['Habituation & Imprinting', 'ชินชาเมื่อสิ่งเร้าไร้ผล (Habit.) • ฝังใจช่วงวิกฤต (Imprint.)', 'นกเลิกกลัวหุ่นไล่กา • ลูกเป็ดเดินตามสิ่งแรกที่ขยับหลังฟัก'],
          ['Conditioning & Insight', 'เชื่อมโยงสิ่งเร้า/รางวัล (Cond.) • คิดแก้ปัญหาทันที (Insight)', 'สุนัข Pavlov, กล่อง Skinner • ชิมแปนซีต่อไม้สอยกล้วย'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-muscle-repro': {
    nodeId: 'bio-sub-muscle-repro',
    bigPicture:
      'การหดตัวของกล้ามเนื้อลายใช้การเลื่อนทับกันของ Actin และ Myosin ภายใต้การปลดล็อกด้วย $\\text{Ca}^{2+}$ และใช้ $\\text{ATP}$ ถอดหัว Myosin; ส่วนระบบสืบพันธุ์มนุษย์ควบคุมการตกไข่และตั้งครรภ์ผ่านแกน GnRH $\\to$ FSH/LH $\\to$ Estrogen/Progesterone ตลอดรอบ 28 วัน',
    subtopicOutline: [
      { id: 'b10-o1', title: '1. โครงสร้าง Sarcomere (Z to Z)', summary: 'ขณะหดตัว A-band คงที่เสมอ ส่วน I-band, H-zone และความยาว Sarcomere หดสั้นลง!', figureKey: 'img/bio-neuron-sarcomere', figureCaption: 'โครงสร้าง Sarcomere (Actin, Myosin, Cross-bridges, A/I/H bands)' },
      { id: 'b10-o2', title: '2. บทบาท $\\text{Ca}^{2+}$ และ $\\text{ATP}$', summary: '$\\text{Ca}^{2+}$ จับ Troponin เปิดแอกทิน; ATP จำเป็นทั้งดีดคอกลับและทำให้ Myosin หลุด (ขาด ATP = Rigor mortis)' },
      { id: 'b10-o3', title: '3. Gametogenesis & รอบเดือน 28 วัน', summary: 'Spermatogenesis (4 ตัวเท่ากันตลอดชีวิต) vs Oogenesis (1 ไข่ใหญ่ หยุด Metaphase II); ยอด LH กระตุ้นตกไข่วันที่ 14' },
    ],
    whatsNext: [
      { id: 'nb10-1', label: '11. พันธุศาสตร์ & ไบโอเทค', targetNodeId: 'bio-sub-genetics', rationale: 'ติดตามการถ่ายทอด DNA จากเซลล์สืบพันธุ์เข้าสู่บทพันธุศาสตร์' },
    ],
    takeaways: [
      { id: 'tb10-1', text: 'ข้อสอบหลอกประจำ: ใน Sarcomere เส้น Actin และ Myosin ไม่ได้หดสั้นลงเอง! แค่เลื่อนทับกันทำให้ A-band ยาวเท่าเดิม แต่ H-zone และ I-band แคบลง', pinned: true },
      { id: 'tb10-2', text: 'ในรอบเดือน: Estrogen ปกติจะยับยั้ง (Negative feedback) แต่เมื่อพุ่งสูงจัดช่วงวันที่ 12–13 จะกลับเป็น "Positive feedback" กระตุ้นให้ LH Surge ตกไข่วันที่ 14!', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b10-1',
        title: 'วงจรฮอร์โมนเพศหญิง 28 วัน (Menstrual & Ovarian Cycle)',
        steps: [
          { id: 'pfb10s1', label: '1. Follicular Phase (วัน 1–13)', detail: 'FSH กระตุ้นฟอลลิเคิลโตและสร้าง Estrogen ให้เยื่อบุมดลูกหนาตัว' },
          { id: 'pfb10s2', label: '2. LH Surge & Ovulation (วัน 14)', detail: 'Estrogen สูงกระตุ้น LH พุ่งสูงเฉียบพลันทำให้ฟอลลิเคิลแตกปล่อย Secondary oocyte' },
          { id: 'pfb10s3', label: '3. Luteal Phase (วัน 15–28)', detail: 'Corpus luteum หลั่ง Progesterone สูงพยุงผนังมดลูก; หากไม่ฝังตัวจึงสลายเกิดประจำเดือน' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b10-1',
        title: 'Spermatogenesis vs. Oogenesis',
        columns: ['ลักษณะ', 'Spermatogenesis (เพศชาย)', 'Oogenesis (เพศหญิง)'],
        rows: [
          ['จำนวนเซลล์สืบพันธุ์/ตั้งต้น', '4 Sperm (ขนาดเท่ากัน)', '1 Ovum (ใหญ่) + 2–3 Polar bodies'],
          ['ช่วงเวลาที่เริ่มสร้าง', 'เริ่มตอนเข้าวัยหนุ่มสาวต่อเนื่องตลอด', 'เริ่มตั้งแต่เป็นทารกในครรภ์ มีจำกัด'],
          ['การหยุดค้างใน Meiosis', 'ไม่มี แบ่งรวดเดียวจบ', 'ค้าง Prophase I (ก่อนเกิด) และ Metaphase II (ตกไข่ รอผสม)'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-genetics': {
    nodeId: 'bio-sub-genetics',
    bigPicture:
      'รหัสพันธุกรรมถ่ายทอดจากรุ่นสู่รุ่นตามกฎเมนเดลและโครงสร้างยีนบนโครโมโซม แสดงออกผ่านกระบวนการ Replication ($5\'\\to3\'$), Transcription, Translation และการคุมยีนระดับ Operon จนถึงการคำนวณความถี่อัลลีลระดับประชากรด้วยสมดุล Hardy–Weinberg',
    subtopicOutline: [
      { id: 'b11-o1', title: '1. เมนเดล ส่วนขยาย & Sex-linked', summary: '9:3:3:1 vs Incomplete (1:2:1), Multiple alleles (ABO), Epistasis, และยีนพ่วงบนโครโมโซม X' },
      { id: 'b11-o2', title: '2. Central Dogma & Lac Operon', summary: 'Leading/Lagging Okazaki; RNA Splicing ตัด Intron ในยูคาริโอต; AUG (Start) vs UAA/UAG/UGA (Stop)', figureKey: 'img/bio-transcription-translation', figureCaption: 'Transcription ในนิวเคลียส และ Translation บน Ribosome (Codon–Anticodon)' },
      { id: 'b11-o3', title: '3. PCR, Gel & CRISPR-Cas9', summary: 'PCR 95°→55°→72°; Gel แยกขนาด DNA (สั้นวิ่งไกลขั้วบวก); ตัดต่อยีนแม่นยำด้วย guide RNA' },
      { id: 'b11-o4', title: '4. Hardy–Weinberg Equilibrium', summary: '$p + q = 1$ และ $p^2 + 2pq + q^2 = 1$ ภายใต้เงื่อนไข 5 ข้อ', figureKey: 'svg/bio-genetics-eco', figureCaption: 'ผัง DNA Replication 5′→3′, Lac Operon และสมการ Hardy–Weinberg' },
    ],
    whatsNext: [
      { id: 'nb11-1', label: '12. วิวัฒนาการ & ความหลากหลาย', targetNodeId: 'bio-sub-evolution-biodiv', rationale: 'ดูว่าเมื่อผิดเงื่อนไข Hardy–Weinberg แล้วประชากรวิวัฒนาการอย่างไร' },
    ],
    takeaways: [
      { id: 'tb11-1', text: 'สาย DNA ใหม่สร้างได้ทิศเดียว 5\'→3\' เท่านั้น (อ่านสายแม่แบบ 3\'→5\'); ส่วน tRNA มี Anticodon วิ่งสวนทิศกับ Codon บน mRNA เสมอ!', pinned: true },
      { id: 'tb11-2', text: 'โรค X-linked recessive: พ่อเป็นโรคไม่เคยถ่ายให้ลูกชายโดยตรง (พ่อให้ Y), แต่แม่เป็นโรคต้องได้ลูกชายเป็นโรค 100%!', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b11-1',
        title: 'วิธีแก้โจทย์ Hardy–Weinberg ใน 4 ขั้นไม่มีพลาด',
        steps: [
          { id: 'pfb11s1', label: '1. หา q² จากฟีโนไทป์ด้อย', detail: 'สัดส่วนคนแสดงลักษณะด้อย aa = q² (ห้ามเริ่มจากลักษณะเด่นเพราะปน AA และ Aa!)' },
          { id: 'pfb11s2', label: '2. ถอดรากหา q และ p', detail: 'q = √(q²) แล้วหาความถี่อัลลีลเด่น p = 1 − q' },
          { id: 'pfb11s3', label: '3. แทนค่าหาจีโนไทป์ที่ถาม', detail: 'Homozygous dominant = p² | พาหะ Heterozygous = 2pq' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b11-1',
        title: 'DNA Replication vs. Transcription',
        columns: ['หัวข้อ', 'DNA Replication', 'Transcription (สร้าง RNA)'],
        rows: [
          ['เอนไซม์หลัก & Primer', 'DNA Polymerase (ต้องใช้ RNA Primer)', 'RNA Polymerase (ไม่ต้องใช้ Primer!)'],
          ['จำนวนสายที่ใช้เป็นแม่แบบ', 'ใช้ทั้ง 2 สาย (Leading + Lagging)', 'ใช้เพียง 1 สาย (Template strand) ต่อยีน'],
          ['ทิศทางการสังเคราะห์ & เบส', '5\' → 3\' (ใช้ A, T, C, G)', '5\' → 3\' (ใช้ A, U, C, G แทน T)'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-evolution-biodiv': {
    nodeId: 'bio-sub-evolution-biodiv',
    bigPicture:
      'ความหลากหลายทางชีวภาพเกิดจากการคัดเลือกโดยธรรมชาติและ Genetic Drift ทำให้เกิดสปีชีส์ใหม่ผ่านการแยกทางภูมิศาสตร์หรือกลไกสืบพันธุ์ จากนั้นจัดจำแนกสายวิวัฒนาการเป็น Clade, 3 Domains และอาณาจักรสิ่งมีชีวิตทั้ง 5 กลุ่ม',
    subtopicOutline: [
      { id: 'b12-o1', title: '1. การคัดเลือก & Speciation', summary: 'Stabilizing/Directional/Disruptive selection; Bottleneck & Founder effect; Allopatric vs Sympatric', figureKey: 'svg/bio-illust-evolution', figureCaption: 'กราฟ Selection 3 รูปแบบ และ Allopatric vs Sympatric Speciation' },
      { id: 'b12-o2', title: '2. Cladistics & 3 Domains', summary: 'Clade (Monophyletic) ต้องรวมครบทุกกิ่ง; Archaea ใกล้ชิด Eukarya มากกว่า Bacteria!' },
      { id: 'b12-o3', title: '3. ลักษณะเด่นอาณาจักรพืช & สัตว์', summary: 'พืช: มอส→เฟิร์น→สน→พืชดอก; สัตว์ 9 Phyla เด่น (จำแนกตามเนื้อเยื่อ ช่องลำตัว และสมมาตร)' },
    ],
    whatsNext: [
      { id: 'nb12-1', label: '13. นิเวศวิทยา & พลวัตประชากร', targetNodeId: 'bio-sub-ecology', rationale: 'ก้าวสู่บทสุดท้ายเรื่องความสัมพันธ์ของสิ่งมีชีวิตและระบบนิเวศ' },
    ],
    takeaways: [
      { id: 'tb12-1', text: 'แยกให้ออก: Homologous structure (โครงสร้างพื้นฐานเดียวกันแต่หน้าที่ต่าง เช่น แขนคนกับครีบวาฬ = Divergent) vs Analogous (คล้ายแค่ภายนอก/หน้าที่ เช่น ปีกนกกับปีกผีเสื้อ = Convergent)', pinned: true },
      { id: 'tb12-2', text: 'Arthropoda มีจำนวนชนิดมากที่สุดในโลก (โครงแข็ง Chitin ลอกคราบ, ระบบเลือดเปิด); ส่วน Chordata มี Notochord และ Dorsal hollow nerve cord!', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b12-1',
        title: 'ขั้นตอนการเกิดสปีชีส์ใหม่ (Speciation Pathway)',
        steps: [
          { id: 'pfb12s1', label: '1. Reproductive Barrier', detail: 'ถูกกั้นทางภูมิศาสตร์ (Allopatric) หรือแยกพฤติกรรม/Polyploidy (Sympatric)' },
          { id: 'pfb12s2', label: '2. Genetic Divergence', detail: 'กลายพันธุ์ + Natural Selection + Genetic Drift ทำให้ยีนพูลต่างกันจนผสมข้ามไม่ติด' },
          { id: 'pfb12s3', label: '3. Reproductive Isolation', detail: 'เกิด Prezygotic หรือ Postzygotic barrier (ลูกเป็นหมัน) สมบูรณ์เป็นสปีชีส์ใหม่' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b12-1',
        title: 'วิวัฒนาการของพืช 4 กลุ่มใหญ่',
        columns: ['กลุ่มพืช', 'ท่อลำเลียง / เมล็ด / ดอก', 'รุ่นที่เด่น (Dominant) & ตัวอย่าง'],
        rows: [
          ['Bryophyta (มอส, ลิเวอร์เวิร์ต)', 'ไม่มีท่อลำเลียง • ใช้สปอร์', 'Gametophyte (n) เด่น! ต้องอาศัยน้ำผสมพันธุ์'],
          ['Pteridophyta (เฟิร์น, หญ้าถอดปล้อง)', 'มีท่อลำเลียง • ไม่มีเมล็ด (สปอร์)', 'Sporophyte (2n) เด่น แต่สปอร์ยังอาศัยน้ำ'],
          ['Gymnosperm (สน, ปรง, แปะก๊วย)', 'มีท่อ + เมล็ดเปลือย (ไร้ผล)', 'Sporophyte (2n) เด่น • เกิดละอองเรณู'],
          ['Angiosperm (พืชดอกใบเลี้ยงเดี่ยว/คู่)', 'มีท่อ + ดอก + ผลหุ้มเมล็ด', 'Sporophyte (2n) เด่น • ปฏิสนธิซ้อน (3n)'],
        ],
      },
    ],
    updatedAt: NOW,
  },
  'bio-sub-ecology': {
    nodeId: 'bio-sub-ecology',
    bigPicture:
      'พลังงานแสงอาทิตย์ไหลผ่านสายใยอาหารแบบทางเดียวลดลงระดับละ ~90% ขณะที่ธาตุอาหาร (C, N) หมุนเวียนเป็นวัฏจักรผ่านผู้ย่อยสลายและแบคทีเรีย ส่วนขนาดประชากรปรับสมดุลรอบ Carrying capacity ($K$) ภายใต้การเปลี่ยนแปลงแทนที่ทางนิเวศ',
    subtopicOutline: [
      { id: 'b13-o1', title: '1. กฎ 10% & พีระมิดนิเวศ', summary: 'พลังงานไหลทางเดียวและพีระมิดพลังงานตั้งตรงเสมอ (10,000 → 1,000 → 100 → 10 kcal)', figureKey: 'svg/bio-genetics-eco', figureCaption: 'พีระมิดพลังงาน 10% จาก Producers สู่ Consumers' },
      { id: 'b13-o2', title: '2. Nitrogen Cycle & Eutrophication', summary: 'N-Fixation (Rhizobium) → Nitrification (Nitrosomonas/Nitrobacter) → Denitrification (Pseudomonas)', figureKey: 'svg/bio-illust-ecology', figureCaption: 'วัฏจักรไนโตรเจน & กราฟประชากร J vs S Curve (K)' },
      { id: 'b13-o3', title: '3. Succession & Biomes', summary: 'Primary (ไม่มีดิน เริ่ม Lichen) vs Secondary (มีดินเดิม); Tundra, Taiga, Rainforest, Desert' },
      { id: 'b13-o4', title: '4. Population Growth & Mark-Recapture', summary: '$J$-curve vs Logistic $S$-curve ($K$); r- vs K-strategists; สูตรประเมินประชากร $N=(M\\times n)/m$' },
    ],
    whatsNext: [
      { id: 'nb13-1', label: '1. สารชีวโมเลกุล & เอนไซม์', targetNodeId: 'bio-sub-biomolecules', rationale: 'ทบทวนครบทุกบท A-Level Biology แล้ว — วนกลับทบทวนบทที่ 1 เพื่อความแม่นยำ!' },
    ],
    takeaways: [
      { id: 'tb13-1', text: 'ข้อสอบวัฏจักรไนโตรเจนชอบถามสมการลดไนโตรเจนในดิน: Denitrifying bacteria (Pseudomonas) เปลี่ยน NO₃⁻ กลับเป็นแก๊ส N₂ ในสภาพดินแฉะขาดออกซิเจน!', pinned: true },
      { id: 'tb13-2', text: 'การขยายตัวแบบ Logistic (S-curve) อัตราการเพิ่มประชากรเร็วที่สุดที่ระดับครึ่งหนึ่งของ Carrying capacity (N = K/2)!', pinned: true },
    ],
    processFlows: [
      {
        id: 'pf-b13-1',
        title: 'วัฏจักรไนโตรเจน 4 ขั้นตอนสำคัญ',
        steps: [
          { id: 'pfb13s1', label: '1. Nitrogen Fixation', detail: 'Rhizobium / Cyanobacteria ตรึงแก๊ส N₂ → NH₃ / NH₄⁺' },
          { id: 'pfb13s2', label: '2. Nitrification', detail: 'Nitrosomonas เปลี่ยน NH₄⁺ → NO₂⁻ แล้ว Nitrobacter เปลี่ยนเป็น NO₃⁻ ให้พืชดูดใช้' },
          { id: 'pfb13s3', label: '3. Assimilation & Ammonification', detail: 'พืช/สัตว์สร้างกรดอะมิโน เมื่อตายผู้ย่อยสลายคืนรูปเป็น NH₄⁺' },
          { id: 'pfb13s4', label: '4. Denitrification', detail: 'Pseudomonas (Anaerobic) คืน NO₃⁻ กลับเป็น N₂ สู่บรรยากาศ' },
        ],
      },
    ],
    comparisonTables: [
      {
        id: 'ct-b13-1',
        title: 'Primary vs. Secondary Ecological Succession',
        columns: ['ลักษณะ', 'Primary Succession', 'Secondary Succession'],
        rows: [
          ['สภาพพื้นที่เริ่มต้น', 'หินเปลือย ลาวาเย็น ไร้ดินและสิ่งมีชีวิตเดิม', 'มีดินและเมล็ดพันธุ์หลงเหลือ (หลังไฟป่า/ทำไร่ร้าง)'],
          ['Pioneer Species', 'Lichen, Moss (สร้างดินจากหิน)', 'หญ้า, ไม้ล้มลุกโตไว'],
          ['ระยะเวลาสู่ Climax Community', 'ช้ามาก (หลายร้อย–พันปี)', 'เร็วกว่ามาก (หลายสิบ–ร้อยปี)'],
        ],
      },
    ],
    updatedAt: NOW,
  },
};

export const BIO_CURRICULUM_VISUALS: Record<string, VisualAid[]> = {
  'bio-ch-cell-energy': [
    {
      id: 'vis-bio-ch-cell',
      nodeId: 'bio-ch-cell-energy',
      sectionKey: 'overview',
      title: 'Enzyme Kinetics & Cell Energy Architecture',
      caption: 'What to look for: ภาพรวมกราฟจลนศาสตร์ของเอนไซม์และพันธะหลักใน Unit 1 (คลิกดูรายบทเพื่อดูภาพเฉพาะแต่ละหัวข้อ)',
      sourceType: 'svg_generated',
      svgPresetId: 'bio-biomolecules-enzyme',
      attribution: 'Synapse A-Level Biology • Unit 1',
      pinned: true,
      queryUsed: 'enzyme kinetics inhibition biomolecules',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-ch-transport': [
    {
      id: 'vis-bio-ch-trans',
      nodeId: 'bio-ch-transport',
      sectionKey: 'overview',
      title: 'Plant Vascular Pathways: Root to Shoot',
      caption: 'What to look for: เส้นทางน้ำจากดินเข้าสู่ Apoplast/Symplast ที่ Casparian strip ขึ้นสู่ใบ (คลิกดู Phloem และฮอร์โมนพืชในบทย่อย)',
      sourceType: 'svg_generated',
      svgPresetId: 'bio-casparian',
      attribution: 'Synapse A-Level Biology • Unit 2A',
      pinned: true,
      queryUsed: 'plant transport xylem phloem',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-ch-photosynth': [
    {
      id: 'vis-bio-ch-photo',
      nodeId: 'bio-ch-photosynth',
      sectionKey: 'overview',
      title: 'Thylakoid Light Reaction & Carbon Fixation',
      caption: 'What to look for: ปฏิกิริยาแสงผลิต ATP และ NADPH บนเยื่อ Thylakoid เพื่อส่งเข้าสู่ Stroma (ดู C3/C4/CAM ในบท 6.2)',
      sourceType: 'svg_generated',
      svgPresetId: 'bio-light-reaction',
      attribution: 'Synapse A-Level Biology • Unit 2B',
      pinned: true,
      queryUsed: 'photosynthesis light reaction thylakoid',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-ch-physiology': [
    {
      id: 'vis-bio-ch-phys',
      nodeId: 'bio-ch-physiology',
      sectionKey: 'overview',
      title: 'Cardiorespiratory System & Bohr Dissociation',
      caption: 'What to look for: การไหลเวียนเลือดผ่านหัวใจ 4 ห้องและการปลดปล่อยออกซิเจนตามภาวะกรด (เลือกดูรายบท 7–10 ด้านล่าง)',
      sourceType: 'svg_generated',
      svgPresetId: 'bio-heart-bohr',
      attribution: 'Synapse A-Level Biology • Unit 3',
      pinned: true,
      queryUsed: 'human physiology heart circulation bohr shift',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-ch-genetics-eco': [
    {
      id: 'vis-bio-ch-gen',
      nodeId: 'bio-ch-genetics-eco',
      sectionKey: 'overview',
      title: 'Molecular Genetics to Trophic Energy Flow',
      caption: 'What to look for: เชื่อมกลไกยีน Lac Operon & Hardy-Weinberg กับการถ่ายทอดพลังงาน 10% ในระบบนิเวศ',
      sourceType: 'svg_generated',
      svgPresetId: 'bio-genetics-eco',
      attribution: 'Synapse A-Level Biology • Unit 4',
      pinned: true,
      queryUsed: 'genetics lac operon ecology pyramid',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-biomolecules': [
    {
      id: 'vis-bio-mol',
      nodeId: 'bio-sub-biomolecules',
      sectionKey: 'overview',
      title: 'Enzyme Kinetics: Competitive vs Non-Competitive Inhibition',
      caption: 'What to look for: สังเกตเส้น Competitive (สีเหลือง) วิ่งไปแตะ Vmax เท่าปกติได้แค่ต้องเพิ่ม [S] (Km เพิ่ม); ส่วน Non-competitive (สีชมพู) เพดาน Vmax ตกลงทันที',
      sourceType: 'svg_generated',
      svgPresetId: 'bio-biomolecules-enzyme',
      attribution: 'Synapse Diagram Engine • Biochemistry',
      pinned: true,
      queryUsed: 'enzyme kinetics competitive non-competitive inhibition',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-cell-transport': [
    {
      id: 'vis-bio-trans',
      nodeId: 'bio-sub-cell-transport',
      sectionKey: 'overview',
      title: 'Eukaryotic Cell & Fluid Mosaic Bilayer (Na⁺/K⁺ ATPase)',
      caption: 'What to look for: ภาพตัดขวางเซลล์แสดงเส้นทาง RER → Golgi → Secretory Vesicle คู่กับเยื่อหุ้ม Fluid Mosaic และปั๊ม 3 Na⁺ ออก : 2 K⁺ เข้า (คลิกปุ่ม Zoom เพื่อดูรายละเอียดชัด ๆ ได้)',
      sourceType: 'local_asset',
      imageUrl: './diagrams/bio-cell-membrane.jpg',
      svgPresetId: 'bio-membrane-transport',
      attribution: 'Synapse A-Level Biology • Illustrated Plate',
      pinned: true,
      queryUsed: 'eukaryotic cell fluid mosaic bilayer',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-cell-division': [
    {
      id: 'vis-bio-div',
      nodeId: 'bio-sub-cell-division',
      sectionKey: 'overview',
      title: 'DNA Content (2C → 4C) Across Mitosis vs Meiosis',
      caption: 'What to look for: ปริมาณ DNA พุ่งเป็น 4C ที่ระยะ S-phase จากนั้น Mitosis ลดลงเหลือ 2C รอบเดียว ส่วน Meiosis ลดสองขั้นจนเป็น 1C (n)',
      sourceType: 'svg_generated',
      svgPresetId: 'bio-cell-cycle-dna',
      attribution: 'Synapse Diagram Engine • Cell Division',
      pinned: true,
      queryUsed: 'cell cycle DNA content mitosis meiosis graph',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-respiration': [
    {
      id: 'vis-bio-resp',
      nodeId: 'bio-sub-respiration',
      sectionKey: 'overview',
      title: 'Mitochondrion Cutaway: Cellular Respiration 4 Stages',
      caption: 'What to look for: ไล่จาก Cytosol (Glycolysis) เข้า Matrix (Link → Krebs) สู่เยื่อ Cristae ที่ปั๊ม H⁺ ขับเคลื่อน ATP Synthase ได้ ~26–28 ATP',
      sourceType: 'local_asset',
      imageUrl: './diagrams/bio-respiration-mito.jpg',
      svgPresetId: 'bio-cellular-respiration',
      attribution: 'Synapse A-Level Biology • Illustrated Plate',
      pinned: true,
      queryUsed: 'cellular respiration mitochondrion cutaway',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-phloem': [
    {
      id: 'vis-bio-phloem',
      nodeId: 'bio-sub-phloem',
      sectionKey: 'overview',
      title: 'Phloem Mass Flow (Source-to-Sink)',
      caption: 'What to look for: Companion cell โหลดซูโครสเข้า Sieve tube → น้ำจาก Xylem ไหลตามเข้ามาสร้างแรงดันเต่งผลักน้ำตาลสู่ Sink',
      sourceType: 'svg_generated',
      svgPresetId: 'bio-phloem-massflow',
      attribution: 'Synapse Diagram Engine • Botanical Transport',
      pinned: true,
      queryUsed: 'phloem mass flow source sink companion cell',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-plant-repro': [
    {
      id: 'vis-bio-plrepro',
      nodeId: 'bio-sub-plant-repro',
      sectionKey: 'overview',
      title: 'Angiosperm Double Fertilization (2n Zygote & 3n Endosperm)',
      caption: 'What to look for: หลอดละอองเรณูแทงเข้า Micropyle เพื่อส่ง Sperm 1 ไปผสม Egg (2n Zygote) และ Sperm 2 ไปผสม 2 Polar nuclei (3n Endosperm)',
      sourceType: 'local_asset',
      imageUrl: './diagrams/bio-flower-repro.jpg',
      svgPresetId: 'bio-plant-repro',
      attribution: 'Synapse A-Level Biology • Illustrated Plate',
      pinned: true,
      queryUsed: 'double fertilization flower pistil embryo sac',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-light': [
    {
      id: 'vis-bio-light',
      nodeId: 'bio-sub-light',
      sectionKey: 'overview',
      title: 'Chloroplast Cutaway: Thylakoid Grana & Calvin Link',
      caption: 'What to look for: แสง + น้ำกระตุ้น PS II/I บนเยื่อ Thylakoid เพื่อส่ง ATP + NADPH ไปยัง Calvin Cycle ใน Stroma (และดู Z-Scheme ด้านล่าง)',
      sourceType: 'local_asset',
      imageUrl: './diagrams/bio-chloroplast-structure.jpg',
      svgPresetId: 'bio-light-reaction',
      attribution: 'Synapse A-Level Biology • Illustrated Plate',
      pinned: true,
      queryUsed: 'chloroplast thylakoid light reaction',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-calvin-c4cam': [
    {
      id: 'vis-bio-c4cam',
      nodeId: 'bio-sub-calvin-c4cam',
      sectionKey: 'overview',
      title: 'C₃ vs C₄ (Spatial) vs CAM (Temporal) Adaptation',
      caption: 'What to look for: เทียบวิธีหนี Photorespiration — C₄ แยกเซลล์ (Mesophyll → Bundle Sheath) ส่วน CAM แยกเวลา (ตรึงกลางคืน → ใช้กลางวัน)',
      sourceType: 'svg_generated',
      svgPresetId: 'bio-calvin-c4cam',
      attribution: 'Synapse Diagram Engine • Carbon Fixation',
      pinned: true,
      queryUsed: 'C3 C4 CAM calvin cycle photosynthesis comparison',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-digestion-circ-resp': [
    {
      id: 'vis-bio-heart',
      nodeId: 'bio-sub-digestion-circ-resp',
      sectionKey: 'overview',
      title: 'Human Heart 4 Chambers, Valves & Alveolar Chloride Shift',
      caption: 'What to look for: สังเกตความหนาผนัง LV หนาสุด, ลิ้นหัวใจ Tricuspid/Mitral, เส้นทางไฟฟ้า SA/AV และปฏิกิริยา Chloride Shift ใน RBC',
      sourceType: 'local_asset',
      imageUrl: './diagrams/bio-heart-circulation.jpg',
      svgPresetId: 'bio-heart-bohr',
      attribution: 'Synapse A-Level Biology • Illustrated Plate',
      pinned: true,
      queryUsed: 'human heart circulation alveolar gas exchange',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-immune-excretion': [
    {
      id: 'vis-bio-nephimm',
      nodeId: 'bio-sub-immune-excretion',
      sectionKey: 'overview',
      title: 'Kidney Nephron & ADH Countercurrent Transport',
      caption: 'What to look for: Glomerulus กรองสู่ Bowman’s capsule → PCT ดูดกลูโคส 100% → Loop of Henle แยก Cortex/Medulla → ท่อรวมเปิดช่องน้ำ ADH',
      sourceType: 'local_asset',
      imageUrl: './diagrams/bio-nephron-kidney.jpg',
      svgPresetId: 'bio-nephron-immune',
      attribution: 'Synapse A-Level Biology • Illustrated Plate',
      pinned: true,
      queryUsed: 'kidney nephron loop of henle adh aquaporin',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-nervous-endocrine': [
    {
      id: 'vis-bio-ap',
      nodeId: 'bio-sub-nervous-endocrine',
      sectionKey: 'overview',
      title: 'Action Potential (−70 → +30 mV) & Sliding Filament',
      caption: 'What to look for: จับจังหวะ Na⁺ ทะลักเข้าช่วง Depolarization หลังผ่าน Threshold −55 mV และ K⁺ ออกช่วง Repolarization',
      sourceType: 'svg_generated',
      svgPresetId: 'bio-action-potential',
      attribution: 'Synapse Diagram Engine • Neurobiology',
      pinned: true,
      queryUsed: 'action potential neuron threshold depolarization',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-muscle-repro': [
    {
      id: 'vis-bio-mus',
      nodeId: 'bio-sub-muscle-repro',
      sectionKey: 'overview',
      title: 'Myelinated Neuron, Chemical Synapse & Muscle Sarcomere',
      caption: 'What to look for: รูปบนแสดง Myelin + Ca²⁺ Synapse รูปแรกล่างแสดง Sarcomere ระหว่าง Z-line โดย A-band (Myosin) คงที่ขณะ I/H หดสั้นลง',
      sourceType: 'local_asset',
      imageUrl: './diagrams/bio-neuron-sarcomere.jpg',
      svgPresetId: 'bio-action-potential',
      attribution: 'Synapse A-Level Biology • Illustrated Plate',
      pinned: true,
      queryUsed: 'neuron synapse striated muscle sarcomere',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-genetics': [
    {
      id: 'vis-bio-gen',
      nodeId: 'bio-sub-genetics',
      sectionKey: 'overview',
      title: 'Transcription (Nucleus) → Ribosome Translation',
      caption: 'What to look for: mRNA ถอดรหัสจาก DNA ออกผ่าน Nuclear Pore สู่ Ribosome เพื่อจับคู่ Codon–Anticodon ของ tRNA สร้างสายพอลิเพปไทด์',
      sourceType: 'local_asset',
      imageUrl: './diagrams/bio-transcription-translation.jpg',
      svgPresetId: 'bio-genetics-eco',
      attribution: 'Synapse A-Level Biology • Illustrated Plate',
      pinned: true,
      queryUsed: 'transcription translation ribosome mRNA tRNA',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-evolution-biodiv': [
    {
      id: 'vis-bio-evo',
      nodeId: 'bio-sub-evolution-biodiv',
      sectionKey: 'overview',
      title: 'Natural Selection Curves & Speciation Mechanisms',
      caption: 'What to look for: แยก Stabilizing (คัดกลาง), Directional (ย้ายขั้ว), Disruptive (แยก 2 ขั้ว) และ Allopatric vs Sympatric Speciation',
      sourceType: 'svg_generated',
      svgPresetId: 'bio-illust-evolution',
      attribution: 'Synapse Diagram Engine • Evolution & Taxonomy',
      pinned: true,
      queryUsed: 'evolution natural selection speciation',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'bio-sub-ecology': [
    {
      id: 'vis-bio-eco',
      nodeId: 'bio-sub-ecology',
      sectionKey: 'overview',
      title: 'Nitrogen Cycle & Population J vs S Growth Curves',
      caption: 'What to look for: ไล่แบคทีเรียแต่ละขั้น (Rhizobium → Nitrosomonas → Nitrobacter → Pseudomonas) และจุดสมดุล Carrying capacity K',
      sourceType: 'svg_generated',
      svgPresetId: 'bio-illust-ecology',
      attribution: 'Synapse Diagram Engine • Ecology',
      pinned: true,
      queryUsed: 'nitrogen cycle carrying capacity ecology',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
};
