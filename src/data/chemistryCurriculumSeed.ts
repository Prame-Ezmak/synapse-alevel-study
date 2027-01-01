import type {
  FormulaEntry,
  NodeSourceMaterial,
  StructuredSummary,
  StudyNode,
  VisualAid,
} from '../types/study';

const NOW = 1766910000000;

export const CHEM_EXTRA_CHAPTER_NODES: StudyNode[] = [
  {
    id: 'chem-ch-atom-bond',
    parentId: 'subj-chemistry',
    subject: 'chemistry',
    kind: 'chapter',
    title: 'บทที่ 1–3: อะตอม พันธะ & ปริมาณสารแก๊ส',
    subtitle: 'Atomic Zeff, VSEPR & Kinetic Gas Stoichiometry',
    mastery: 'reviewing',
    x: 520,
    y: -680,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'chem-ch-acid-electro',
    parentId: 'subj-chemistry',
    subject: 'chemistry',
    kind: 'chapter',
    title: 'บทที่ 7–8: กรด–เบส & ไฟฟ้าเคมี',
    subtitle: 'Buffer Equilibria, Titration & Redox E°',
    mastery: 'not_started',
    x: 890,
    y: -680,
    collapsed: false,
    order: 3,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'chem-ch-organic',
    parentId: 'subj-chemistry',
    subject: 'chemistry',
    kind: 'chapter',
    title: 'บทที่ 9–10: เคมีอินทรีย์ & พอลิเมอร์',
    subtitle: 'Isomers, Reaction Mechanisms & Polymers',
    mastery: 'not_started',
    x: 1260,
    y: -680,
    collapsed: false,
    order: 4,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const CHEM_SUBTOPIC_NODES: StudyNode[] = [
  {
    id: 'chem-sub-atom-periodic',
    parentId: 'chem-ch-atom-bond',
    subject: 'chemistry',
    kind: 'subtopic',
    title: 'โครงสร้างอะตอม ออร์บิทัล & แนวโน้ม Zeff',
    subtitle: 'Quantum Shells, IE Jumps & Periodic Trends',
    mastery: 'reviewing',
    x: 480,
    y: -1000,
    collapsed: false,
    order: 0,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'chem-sub-bonding',
    parentId: 'chem-ch-atom-bond',
    subject: 'chemistry',
    kind: 'subtopic',
    title: 'พันธะเคมี VSEPR & แรงระหว่างโมเลกุล',
    subtitle: 'Polarity, Hybridization & Bond Angles',
    mastery: 'reviewing',
    x: 790,
    y: -1000,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'chem-sub-stoich-gas',
    parentId: 'chem-ch-atom-bond',
    subject: 'chemistry',
    kind: 'subtopic',
    title: 'ปริมาณสารสัมพันธ์ & ทฤษฎีจลน์แก๊ส (PV=nRT)',
    subtitle: 'Mole Ratio, Limiting Reactant & Gas Laws',
    mastery: 'mastered',
    x: 520,
    y: -840,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'chem-sub-equilibrium',
    parentId: 'chem-ch-energetics',
    subject: 'chemistry',
    kind: 'subtopic',
    title: 'สมดุลเคมี ค่า K & หลักเลอชาเตอลิเอ',
    subtitle: 'Dynamic Balance, Kc/Kp & Van ’t Hoff Shift',
    mastery: 'reviewing',
    x: 1390,
    y: -500,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'chem-sub-acid-base',
    parentId: 'chem-ch-acid-electro',
    subject: 'chemistry',
    kind: 'subtopic',
    title: 'กรด–เบส การแตกตัว & สารละลายบัฟเฟอร์',
    subtitle: 'pH, Ka/Kb, Henderson & Titration Curves',
    mastery: 'not_started',
    x: 1100,
    y: -1000,
    collapsed: false,
    order: 0,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'chem-sub-electrochem',
    parentId: 'chem-ch-acid-electro',
    subject: 'chemistry',
    kind: 'subtopic',
    title: 'ไฟฟ้าเคมี เซลล์กัลวานิก Nernst & ฟาราเดย์',
    subtitle: 'E°cell, Spontaneity & Electrolysis Mass',
    mastery: 'not_started',
    x: 1410,
    y: -1000,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'chem-sub-organic',
    parentId: 'chem-ch-organic',
    subject: 'chemistry',
    kind: 'subtopic',
    title: 'เคมีอินทรีย์ ไอโซเมอร์ & กลไกปฏิกิริยา',
    subtitle: 'Markovnikov, Isomerism & Polymers',
    mastery: 'not_started',
    x: 1260,
    y: -840,
    collapsed: false,
    order: 0,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const CHEM_CURRICULUM_SOURCES: Record<string, NodeSourceMaterial> = {
  'chem-ch-atom-bond': {
    nodeId: 'chem-ch-atom-bond',
    sourceType: 'text',
    rawText: `ภาพรวมบทที่ 1–3: อะตอม พันธะเคมี & ปริมาณสารแก๊ส

หัวใจของเคมีทั้งหมดเริ่มจาก “ประจุไฟฟ้าและแรงดึงดูดคูลอมบ์” ระหว่างโปรตอนในนิวเคลียสกับอิเล็กตรอนวงนอก (Valence e⁻):
1. อะตอมที่มีประจุนิวเคลียสสุทธิ (Z_eff) สูง จะดึงอิเล็กตรอนแน่น ⇒ รัศมีเล็ก ค่า IE และ EN สูง
2. เมื่ออะตอมสองตัวเข้าใกล้กัน จะจัดเรียงอิเล็กตรอนวงนอกเพื่อลดพลังงานศักย์ให้ต่ำสุด เกิดเป็นพันธะไอออนิก โคเวเลนต์ หรือโลหะ แล้วรูปร่าง 3 มิติของโมเลกุลก็ถูกกำหนดโดยแรงผลักระหว่างคู่อิเล็กตรอน (VSEPR)
3. ในปริมาณสารและแก๊ส เราเปลี่ยนโลกจุลภาค (จำนวนอนุภาค N) ให้เป็นโลกมหภาคที่ชั่งตวงได้ (โมล n = N / N_A, ความดัน P จากการชนผนัง)

[[fig:svg/chem-atom-vsepr|ภาพรวมแรงดึงดูดสุทธิ Zeff ต่อแนวโน้มตารางธาตุและการผลักตัวของอิเล็กตรอนแบบ VSEPR]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-sub-atom-periodic': {
    nodeId: 'chem-sub-atom-periodic',
    sourceType: 'text',
    rawText: `โครงสร้างอะตอม ออร์บิทัล & ที่มาของแนวโน้มตารางธาตุ (Z_eff)

1. ทำไมอิเล็กตรอนไม่อยู่ปะปนกันมั่วซั่ว (ระดับพลังงานควอนตัม & หลักจัดเรียง)
จากกลศาสตร์ควอนตัม คลื่นอิเล็กตรอนรอบนิวเคลียสอยู่ได้เฉพาะสถานะคลื่นนิ่งที่มีเลขควอนตัมเฉพาะ:
- Aufbau Principle: บรรจุ e⁻ จากออร์บิทัลพลังงานต่ำไปสูง (1s → 2s → 2p → 3s → 3p → 4s → 3d)
  เหตุที่ 4s เติมก่อน 3d เพราะกราฟความน่าจะเป็นของ 4s ทะลุเข้าใกล้นิวเคลียสได้มากกว่า (Penetration Effect) แต่เมื่อเป็นไอออนบวกของโลหะทรานซิชัน (เช่น Fe²⁺, Cu²⁺) ต้องดึง 4s ออกก่อนเสมอ เพราะเมื่อเติม e⁻ เข้า 3d แล้ว 3d ถูกดึงลงต่ำกว่า 4s!
- Hund's Rule: ออร์บิทัลพลังงานเท่ากัน (เช่น p ทั้ง 3 ห้อง) ต้องวาง e⁻ แยกห้องสปินขนานก่อน เพื่อลดแรงผลักคูลอมบ์และได้เสถียรภาพแลกเปลี่ยน (Exchange Energy) — นี่คือที่มาของการจัด Half-filled / Full-filled ใน Cr ([Ar] 3d⁵ 4s¹) และ Cu ([Ar] 3d¹⁰ 4s¹)

[[fig:svg/chem-atom-vsepr|ซ้าย: อิทธิพลของ Zeff ที่เพิ่มขึ้นในคาบเดียวกัน ขวา: การผลักมุมพันธะจาก Lone pair ใน VSEPR]]

2. ที่มาของแนวโน้มตารางธาตุทั้งหมด: กฎของ Z_eff = Z − σ
ไม่ต้องท่องจำว่าซ้ายไปขวาเล็กลงหรือ IE เพิ่ม ให้ดูสมการแรงดึงดูดคูลอมบ์ F ∝ (Z_eff · e) / r²:
- ข้ามคาบ (ซ้าย → ขวา): จำนวนโปรตอน Z เพิ่ม +1 ต่อธาตุ แต่อิเล็กตรอนเพิ่มลงระดับชั้น (Shell) เดียวกัน จึงบดบังกันเองน้อยมาก (ค่ากำบัง σ เพิ่มช้ากว่า Z) ⇒ Z_eff พุ่งสูงขึ้น ⇒ ดึงวงโคจรหดเล็กลง ⇒ ใช้พลังงานดึง e⁻ ตัวนอกออก (IE₁) ยากขึ้น!
- ข้อยกเว้นคลาสสิกของ IE₁ ในคาบเดียวกัน (เช่น Be > B และ N > O):
  • กรณี B < Be: e⁻ ตัวสุดท้ายของ B เข้าสู่ 2p ซึ่งพลังงานสูงกว่า 2s ของ Be และถูก 2s กำบัง จึงดึงง่ายกว่า
  • กรณี O < N: ใน 2p⁴ ของ O มีคู่ e⁻ ร่วมห้องอยู่ 1 คู่ ทำให้เกิดแรงผลักภายในห้องเดียวกัน จึงหลุดง่ายกว่า 2p³ แบบ Half-filled ของ N
- การกระโดดแบบก้าวกระโดดของ IE₁, IE₂, IE₃,…:
  เมื่อดึง e⁻ วงนอก (Valence) หมดแล้ว ตัวถัดไปอยู่ในชั้นในที่ใกล้นิวเคลียสมาก (ค่า σ ลดฮวบ ค่า r เล็กลงมาก) พลังงาน IE จึงพุ่งขึ้น 5–10 เท่า ใช้บอกเลขหมู่ได้แม่นยำ

3. คลื่นแม่เหล็กไฟฟ้า & สเปกตรัมอะตอม (E = hν = hc/λ)
เมื่อ e⁻ ตกจากชั้น n_สูง ลง n_ต่ำ จะคายโฟตอนที่มีความถี่เฉพาะตัว ΔE = E_n2 − E_n1 = −R_H (1/n_f² − 1/n_i²) เป็นหลักฐานโดยตรงว่าอิเล็กตรอนมีระดับพลังงานเป็นขั้นบันได (Quantized) ไม่ต่อเนื่อง`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-sub-bonding': {
    nodeId: 'chem-sub-bonding',
    sourceType: 'text',
    rawText: `พันธะเคมี VSEPR & แรงระหว่างโมเลกุลจากระดับอะตอม

1. ที่มาของพันธะเคมี: สมดุลระหว่าง “แรงดึงดูด” กับ “แรงผลัก”
พันธะเกิดไม่ได้ถ้าแค่ชนกัน — พันธะจะเสถียรที่ระยะห่าง r₀ ซึ่งพลังงานศักย์ของระบบต่ำสุด (จุดก้นหลุมพลังงาน):
- พันธะไอออนิก: โลหะ IE ต่ำเสีย e⁻ ให้อโลหะ EA สูง เกิดแรงดึงดูดไฟฟ้าสถิตทุกทิศทางเป็นโครงผลึก พลังงานแลตทิซ (Lattice Energy ∝ q⁺q⁻ / (r⁺ + r⁻)) จึงสูงมากเมื่อประจุไอออนใหญ่และขนาดไอออนเล็ก (เช่น MgO > NaCl มาก!)
- พันธะโคเวเลนต์: อะตอมแบ่งปันอิเล็กตรอนระหว่างสองนิวเคลียสเพื่อให้ความหนาแน่นกลุ่มหมอก e⁻ ดึงทั้งคู่เข้าหากัน
  • Sigma bond (σ): ซ้อนทับตรงแนวแกน (Head-on) หมุนรอบแกนได้เสรี ความหนาแน่นสูง แข็งแรงกว่า
  • Pi bond (π): ซ้อนทับด้านข้างของออร์บิทัล p (Side-on) เหลือพังผืดบน-ล่าง ทำให้แกน C=C “หมุนไม่ได้” (ที่มาของ Cis/Trans Isomer!)

2. ทำไมรูปร่างโมเลกุลถึงบิดมุม (ที่มาของทฤษฎี VSEPR & Hybridization)
คู่อิเล็กตรอนในชั้นวงนอกต่างมีประจุลบจึงผลักกันให้ห่างที่สุดเท่าที่พื้นที่ 3 มิติจะเอื้ออำนวย:
- 2 กลุ่ม e⁻ (sp): เส้นตรง 180° (เช่น CO₂, BeCl₂)
- 3 กลุ่ม e⁻ (sp²): สามเหลี่ยมแบนราบ 120° (เช่น BF₃, SO₃) — ถ้ามี 1 Lone pair มุมหดเหลือ <120° (รูปตัว V เช่น SO₂)
- 4 กลุ่ม e⁻ (sp³): ทรงสี่หน้า 109.5° (CH₄) → 1 Lone pair = พีระมิดฐานสามเหลี่ยม 107° (NH₃) → 2 Lone pairs = มุมงอ 104.5° (H₂O)
ทำไม Lone pair ผลักแรงกว่า Bonding pair (LP–LP > LP–BP > BP–BP)?
เพราะ Bonding pair ถูกนิวเคลียส “2 ตัว” ดึงยืดให้เรียวยาว แต่ Lone pair ถูกดึงจากนิวเคลียสเดียว จึงบวมกว้างใกล้อะตอมกลางและเบียดพันธะข้างเคียงให้หุบลง!

[[fig:svg/chem-atom-vsepr|การผลักของอิเล็กตรอนคู่โดดเดี่ยวทำให้มุมพันธะลดจาก 109.5° (CH₄) → 107° (NH₃) → 104.5° (H₂O)]]

3. สภาพขั้วและจุดเดือดของสารโคเวเลนต์
ขั้วสุทธิของโมเลกุล = ผลรวมแบบเวกเตอร์ (Vector Sum) ของ Bond Dipoles ดังนั้น CCl₄ หรือ CO₂ แม้พันธะมีขั้วสูง แต่สมมาตรหักล้างกันหมดจึงไม่มีขั้ว (Non-polar)
แรงยึดเหนี่ยวระหว่างโมเลกุลจากเบาไปหนัก (ขนาดใกล้เคียงกัน):
London Dispersion (ทุกโมเลกุล เกิดจาก Instantaneous Dipole, เพิ่มตาม Mr และพื้นที่ผิว) < Dipole-Dipole < Hydrogen Bonding (H ที่เกาะอยู่กับ F, O หรือ N ดึงประจุบวกออกมาจนสร้างสะพานกับ Lone pair ของ F/O/N ข้างเคียง — เหตุที่จุดเดือด H₂O, NH₃, HF พุ่งสูงผิดปกติเทียบกับหมู่เดียวกัน!)`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-sub-stoich-gas': {
    nodeId: 'chem-sub-stoich-gas',
    sourceType: 'text',
    rawText: `ปริมาณสารสัมพันธ์ & ที่มาของสมการแก๊สอุดมคติ (PV = nRT)

1. ปริมาณสารสัมพันธ์: กฎอนุรักษ์อะตอมผ่านสะพาน “โมล (n)”
จำนวนอะตอมก่อนและหลังปฏิกิริยาไม่มีวันหายไป แต่เราชั่งมวล (g) หรือวัดปริมาตรแก๊ส (dm³) แทนการนับเม็ดโมเลกุล จึงใช้ 1 โมล = 6.022 × 10²³ อนุภาค เป็นตัวกลางแปลงหน่วย:
  n = m / M = C · V(dm³) = V_STP / 22.4 (หรือ 24.0 ที่ r.t.p.)
หลักสำคัญ: เทียบอัตราส่วนสัมประสิทธิ์สมการเคมีได้เฉพาะหน่วย “โมล (n)” เท่านั้น ห้ามเทียบกรัมต่อกรัมตรงๆ! และหากให้สารตั้งต้นมา 2 ชนิดขึ้นไป ต้องหาสารกำหนดปริมาณ (Limiting Reactant = ตัวที่ n / สัมประสิทธิ์ น้อยที่สุด) เสมอ เพราะปฏิกิริยาหยุดทันทีเมื่อตัวนี้หมด

[[fig:svg/chem-gas-equil|ซ้าย: การถ่ายทอดโมเมนตัม 2mv ของโมเลกุลแก๊สชนผนังภาชนะที่เป็นที่มาของ PV = nRT]]

2. ที่มาของสมการแก๊สอุดมคติ PV = nRT (Derivation จากกลศาสตร์นิวตัน!)
สมมติแก๊ส N โมเลกุล มวลโมเลกุลละ m เคลื่อนที่แบบสุ่มในลูกบาศก์ยาวด้าน L (ปริมาตร V = L³):
- ขั้นที่ 1 โมเลกุลหนึ่งวิ่งชนผนังแกน x ด้วยความเร็ว v_x แล้วสะท้อนกลับแบบยืดหยุ่น ⇒ โมเมนตัมเปลี่ยน Δp_x = 2mv_x
- ขั้นที่ 2 เวลาต่อ 1 รอบที่วิ่งไปชนผนังเดิมซ้ำ Δt = 2L / v_x ⇒ แรงเฉลี่ยต่อ 1 โมเลกุล F₁ = Δp_x / Δt = mv_x² / L
- ขั้นที่ 3 รวม N โมเลกุลที่สุ่ม 3 มิติ (v² = v_x² + v_y² + v_z² ⇒ v_x² = v² / 3) ⇒ ความดัน P = F_total / L² = (N · m · v̄²) / (3V) ⇒ PV = (1/3) N m v̄²
- ขั้นที่ 4 เมื่อเชื่อมพลังงานจลน์เฉลี่ยกับอุณหภูมิสัมบูรณ์ (Ē_k = ½ m v̄² = 3/2 k_B T) จะได้ทันทีว่า:
  PV = N k_B T = n R T  (เพราะ N k_B = (n N_A)(R / N_A) = nR!)

3. เหตุใดแก๊สจริงจึงเบี่ยงเบนจาก PV = nRT
แก๊สอุดมคติสมมติว่า (ก) ปริมาตรเนื้อแก๊ส = 0 และ (ข) ไม่มีแรงยึดเหนี่ยวระหว่างโมเลกุล แต่ในโลกจริง:
- ความดันสูงมาก → ปริมาตรเนื้อโมเลกุลกินที่จนค่า PV จริง > nRT
- อุณหภูมิต่ำมาก → โมเลกุลวิ่งช้าลง แรงดึงดูดระหว่างโมเลกุลฉุดแรงชนผนังให้เบาลง จน PV จริง < nRT (แก้ด้วยสมการ Van der Waals)`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-ch-energetics': {
    nodeId: 'chem-ch-energetics',
    sourceType: 'text',
    rawText: `ภาพรวมบทที่ 5–6: อุณหเคมี (Energetics) & สมดุลเคมี (Equilibrium)

สองคำถามใหญ่ของปฏิกิริยาเคมีคือ:
1. พลังงานเปลี่ยนไปเท่าไร? (ΔH): ขึ้นกับผลต่างพลังงานพันธะที่สลาย (ดูดความร้อน +) เทียบกับพันธะที่สร้างใหม่ (คายความร้อน −) ตามกฎของเฮสส์ เพราะ H เป็นฟังก์ชันสภาวะ (State Function) เดินเส้นทางไหนผลรวม ΔH เท่าเดิม
2. ปฏิกิริยาเดินหน้าจนหยุดตรงไหน? (Equilibrium): ระบบไม่ได้หยุดนิ่ง แต่อัตราไปหน้า r_f กับอัตราย้อนกลับ r_r มาบรรจบกันจนความเข้มข้นคงที่ เกิดค่าคงที่สมดุล K

[[fig:svg/chem-enthalpy|กราฟพลังงานปฏิกิริยาคายความร้อนและดูดความร้อน แสดงพลังงานกระตุ้น Ea และผลต่างเอนทัลปี ΔH]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-sub-calorimetry': {
    nodeId: 'chem-sub-calorimetry',
    sourceType: 'text',
    rawText: `อุณหเคมี (Calorimetry), กฎของเฮสส์ (Hess's Law) & พลังงานพันธะ

1. ที่มาของ q = m c ΔT และ ΔH เชิงโมล
พลังงานความร้อนไม่ได้ถูกสร้างหรือทำลาย: ความร้อนที่ปฏิกิริยาเคมีคายออกมา (หรือดูดเข้าไป) ถ่ายเทเข้าสู่น้ำ/สารละลายรอบข้างทั้งหมด (ในแคลอริมิเตอร์หุ้มฉนวน):
  q_sol = m · c · ΔT
โดย m คือมวลของ “สารละลาย/น้ำที่ถูกทำให้ร้อนขึ้น” (ถ้าเป็นสารละลายเจือจาง ใช้ความหนาแน่น 1.00 g cm⁻³ ได้เลย), c = 4.18 J g⁻¹ K⁻¹ และ ΔT วัดเป็น K หรือ °C ก็มีผลต่างเท่ากัน
เมื่อได้ความร้อน q (หน่วย J) ให้หารด้วย 1000 เป็น kJ แล้วหารด้วย “จำนวนโมล n ของสารกำหนดปริมาณ (limiting reactant)” พร้อมติดเครื่องหมาย:
- น้ำอุ่นขึ้น (คายความร้อน) ⇒ ΔH ติดลบ (−)
- น้ำเย็นลง (ดูดความร้อน) ⇒ ΔH เป็นบวก (+)

[[fig:svg/chem-enthalpy|เปรียบเทียบกราฟคายความร้อน (ΔH < 0) และดูดความร้อน (ΔH > 0) ระหว่าง ΔH กับ Ea]]

2. กฎของเฮสส์ (Hess's Law) — ทำไมผลรวม ΔH ถึงไม่ขึ้นกับเส้นทาง?
เพราะเอนทัลปี H เป็นฟังก์ชันสภาวะ (State Function) เหมือน “ความสูงจากระดับน้ำทะเล” ไม่ว่าคุณจะเดินขึ้นเขาทางตรงหรืออ้อมไป 3 หุบเขา ผลต่างความสูงระหว่างจุดเริ่มและจุดจบเท่าเดิมเสมอ!
หลักสร้างวัฏจักร Hess Cycle:
- จาก Enthalpy of Formation (ΔH°_f): ธาตุอิสระในสภาพมาตรฐานเป็นฐาน (0) → ชี้ลูกศรขึ้นทั้งฝั่งสารตั้งต้นและผลิตภัณฑ์:
  ΔH°_rxn = Σ ΔH°_f(ผลิตภัณฑ์) − Σ ΔH°_f(สารตั้งต้น)
- จาก Enthalpy of Combustion (ΔH°_c): ผลิตภัณฑ์จากการเผาไหม้สมบูรณ์ (CO₂ + H₂O) อยู่ก้นหลุม → ลูกศรชี้ลงสู่จุดเดียวกัน:
  ΔH°_rxn = Σ ΔH°_c(สารตั้งต้น) − Σ ΔH°_c(ผลิตภัณฑ์)  (*สังเกตว่าเครื่องหมายลบสลับฝั่งกับ ΔH°_f!*)
- จากพลังงานพันธะ (Mean Bond Enthalpy, สถานะแก๊สเท่านั้น):
  การสลายพันธะต้อง “ใส่พลังงาน” (+) ส่วนการสร้างพันธะใหม่ “คายพลังงาน” (−) ดังนั้น:
  ΔH ≈ Σ BE(พันธะที่สลายในสารตั้งต้น) − Σ BE(พันธะที่สร้างในผลิตภัณฑ์)`,
    highlights: [
      {
        id: 'hl-chem-1',
        text: 'limiting reactant',
        color: 'amber',
        createdAt: 1766718000000,
      },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-sub-equilibrium': {
    nodeId: 'chem-sub-equilibrium',
    sourceType: 'text',
    rawText: `สมดุลเคมี ค่า K & ที่มาของหลักเลอชาเตอลิเอ (Le Chatelier)

1. สมดุลเกิดจากการเท่ากันของ “อัตราเร็ว” ไม่ใช่การเท่ากันของความเข้มข้น!
พิจารณาปฏิกิริยาผันกลับได้ขั้นมูลฐาน: aA + bB ⇌ cC + dD
- อัตราไปหน้า r_f = k_f [A]ᵃ [B]ᵇ
- อัตราย้อนกลับ r_r = k_r [C]ᶜ [D]ᵈ
ตอนเริ่มต้นมีแต่ A, B ดังนั้น r_f สูงแต่ r_r = 0 เมื่อเวลาผ่านไป A, B ลดลง (r_f ช้าลง) ขณะที่ C, D เพิ่มขึ้น (r_r เร็วขึ้น) จนกระทั่งมาพบกันที่ r_f = r_r (สมดุลพลวัต):
  k_f [A]ᵃ [B]ᵇ = k_r [C]ᶜ [D]ᵈ
ย้ายข้างตัวเลขค่าคงที่ไว้ด้วยกัน จะได้ที่มาของสูตรค่าคงที่สมดุล:
  K_c = k_f / k_r = ([C]ᶜ [D]ᵈ) / ([A]ᵃ [B]ᵇ)

[[fig:svg/chem-gas-equil|ขวา: กราฟอัตราเร็ว rf และ rr วิ่งมาบรรจบกันที่สมดุล จนความเข้มข้นไม่เปลี่ยนแปลง]]

2. ค่า K_c กับ K_p เชื่อมกันอย่างไร
จากแก๊สอุดมคติ P_i = (n_i / V)RT = [i]RT เมื่อแทนลงใน K_p = (P_C^c P_D^d) / (P_A^a P_B^b) ตัวประกอบ (RT) จะแยกออกมาได้:
  K_p = K_c (RT)^Δn  โดย Δn = (ผลรวมโมลแก๊สฝั่งผลิตภัณฑ์ − ผลรวมโมลแก๊สฝั่งตั้งต้น)
*คำเตือน:* ของแข็งบริสุทธิ์ (s) และของเหลวบริสุทธิ์ (l) มีความหนาแน่นคงที่ จึงรวมอยู่ในค่า K แล้ว ไม่ใส่ในนิพจน์ K_c / K_p!

3. ทำไมค่า K ถึงเปลี่ยนได้ด้วย “อุณหภูมิ” เท่านั้น?
- ถ้าคุณเติมสารตั้งต้น หรือบีบปริมาตร (เพิ่มความดัน) ค่า Q (Reaction Quotient) เปลี่ยนไปชั่วคราว ระบบจะเลื่อนสมดุลไปจนอัตราส่วนกลับมาเท่า K เดิม (ค่า K ไม่เปลี่ยน เพราะ k_f และ k_r ไม่ขึ้นกับความเข้มข้น!)
- ถ้าเติมตัวเร่งปฏิกิริยา (Catalyst) มันลด E_a ทั้งไปหน้าและย้อนกลับเท่ากัน ค่า k_f และ k_r เพิ่มสัดส่วนเดียวกัน ⇒ อัตราส่วน K = k_f/k_r จึงคงเดิม เพียงแค่เข้าสมดุลไวขึ้น
- แต่เมื่อเปลี่ยนอุณหภูมิ T: ค่าคงที่อัตรา k = A e^(−E_a/RT) ฝั่งที่มี E_a สูงกว่า (ฝั่งดูดความร้อน) จะไวต่ออุณหภูมิมากกว่า!
  • ปฏิกิริยาดูดความร้อน (ΔH > 0): เพิ่ม T ⇒ k_f โตไวกว่า k_r ⇒ K เพิ่ม (สมดุลไปขวา)
  • ปฏิกิริยาคายความร้อน (ΔH < 0): เพิ่ม T ⇒ k_r โตไวกว่า k_f ⇒ K ลด (สมดุลถอยซ้าย)`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-ch-kinetics': {
    nodeId: 'chem-ch-kinetics',
    sourceType: 'text',
    rawText: `ภาพรวมบทจลนศาสตร์เคมี (Chemical Kinetics)

ทำไมปฏิกิริยาคายความร้อนมากๆ เช่น กระดาษกับออกซิเจน จึงไม่ลุกไหม้เองทันทีที่ 25 °C?
คำตอบคือแม้ ΔH < 0 (เสถียรด้านอุณหพลศาสตร์) แต่อนุภาคต้องปีนข้ามภูเขาพลังงานกระตุ้น (Activation Energy, E_a) ด้วยการชนที่มีทิศทางเหมาะสมเสียก่อน:
- อุณหภูมิสูงขึ้นเล็กน้อย ทำให้อัตราเร็วพุ่งมหาศาล เพราะพื้นที่ใต้กราฟ Maxwell-Boltzmann ที่มีพลังงาน E ≥ E_a โตแบบทวีคูณ
- กฎอัตรา (Rate Law) r = k[A]^m[B]^n ต้องหาเลขชี้กำลัง (m, n) จากการทดลอง หรือจาก “ขั้นกำหนดอัตรา” (Rate-Determining Step) ที่ช้าที่สุดในกลไกปฏิกิริยา

[[fig:svg/chem-boltzmann|กราฟการกระจายพลังงาน Maxwell-Boltzmann เมื่อเพิ่มอุณหภูมิ T₂ > T₁ และเมื่อเติมตัวเร่งปฏิกิริยา]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-sub-arrhenius': {
    nodeId: 'chem-sub-arrhenius',
    sourceType: 'text',
    rawText: `พลังงานกระตุ้น (Ea), กฎอัตรา (Rate Law) & สมการอาร์เรเนียส

1. ทฤษฎีการชน & กราฟ Maxwell-Boltzmann
ปฏิกิริยาเกิดขึ้นได้เมื่อโมเลกุลชนกันด้วยเงื่อนไขครบ 2 ข้อ:
(ก) ทิศทางเหมาะสม (Steric factor A)
(ข) พลังงานจลน์รวมมากกว่าหรือเท่ากับพลังงานกระตุ้น (E ≥ E_a) เพื่อสลายพันธะเดิมเข้าสู่สภาวะแทรนซิชัน
กราฟ Maxwell-Boltzmann แสดงจำนวนโมเลกุลเทียบกับพลังงานจลน์:
- จุดเริ่มต้นกราฟผ่านจุด (0, 0) เสมอ เพราะไม่มีโมเลกุลที่หยุดนิ่งทั้งหมด และพื้นที่รวมใต้กราฟ = จำนวนโมเลกุลทั้งหมด (คงที่)
- เมื่อเพิ่มอุณหภูมิ T₁ → T₂: ยอดกราฟเตี้ยลงและเอียงไปทางขวา พื้นที่บริเวณ E ≥ E_a เพิ่มขึ้นมากเป็นทวีคูณ!
- เมื่อเติม Catalyst: รูปร่างกราฟโมเลกุล “ไม่เปลี่ยน” แต่เส้นเกณฑ์ E_a ขยับมาทางซ้าย (E_a,cat < E_a) ทำให้สัดส่วนโมเลกุลที่ข้ามด่านได้เพิ่มขึ้นทันที

[[fig:svg/chem-boltzmann|การเพิ่มอุณหภูมิขยายหางกราฟขวา ส่วนตัวเร่งปฏิกิริยาขยับเส้น Ea ไปทางซ้ายโดยไม่เปลี่ยนรูปร่างกราฟ]]

2. ที่มาของสมการอาร์เรเนียส: k = A · e^(−E_a / RT)
ในสถิติกลศาสตร์ โอกาสที่อนุภาคจะมีพลังงานเกิน E_a ที่อุณหภูมิ T แปรผันตรงกับตัวประกอบโบลต์ซมันน์ (Boltzmann Factor) = e^(−E_a / RT)
เมื่อคูณกับความถี่การชนและทิศทางเหมาะสม (A) จึงได้ค่าคงที่อัตรา:
  k = A e^(−E_a / RT)
เมื่อใส่ลอการิทึมฐานธรรมชาติ (ln) ทั้งสองข้างเพื่อเปลี่ยนกราฟโค้งให้เป็นเส้นตรง y = mx + c:
  ln k = (−E_a / R) · (1 / T) + ln A
⇒ พล็อตกราฟ ln k กับ 1/T จะได้เส้นตรงความชัน m = −E_a / R ทำให้ทดลองวัดพลังงานกระตุ้น E_a ได้ตรงๆ!

3. กฎอัตรา & การอ่านกลไกปฏิกิริยา
อันดับปฏิกิริยา (Order m, n) ไม่ใช่สัมประสิทธิ์ในสมการดุล แต่เท่ากับสัมประสิทธิ์รวมของ “ขั้นช้าที่สุด” (Rate-Determining Step: RDS):
- อันดับ 0: อัตรา r = k คงที่ (ไม่ขึ้นกับ [A]) กราฟ [A] vs t เป็นเส้นตรงลง, ครึ่งชีวิต t₁/₂ = [A]₀ / (2k)
- อันดับ 1: อัตรา r = k[A] กราฟ [A] vs t ลดแบบเอ็กซ์โปเนนเชียล ครึ่งชีวิตคงที่เสมอ t₁/₂ = ln 2 / k ≈ 0.693 / k (เหมือนสลายกัมมันตรังสี!)
- อันดับ 2: r = k[A]² กราฟ 1/[A] vs t เป็นเส้นตรงความชัน +k`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-ch-acid-electro': {
    nodeId: 'chem-ch-acid-electro',
    sourceType: 'text',
    rawText: `ภาพรวมบทที่ 7–8: กรด–เบส & ไฟฟ้าเคมี (สมดุลการถ่ายโอนอนุภาค)

ทั้งสองบทนี้คือกระจกสะท้อนกันและกันในเชิงกลไก:
- กรด–เบส (Brønsted–Lowry) = การถ่ายโอน “โปรตอน (H⁺)” ระหว่างคู่กรด–เบส ค่าคงที่บอกความแรงคือ K_a / pK_a และระบบต้านทานการเปลี่ยน pH คือ “บัฟเฟอร์”
- ไฟฟ้าเคมี (Redox) = การถ่ายโอน “อิเล็กตรอน (e⁻)” ค่าที่บอกอำนาจการแย่ง e⁻ คือศักย์ไฟฟ้ามาตรฐานรีดักชัน E° ซึ่งเชื่อมตรงกับพลังงานอิสระ ΔG° = −nFE°

[[fig:svg/chem-acid-electro|กราฟไทเทรตกรดอ่อน-เบสแก่แสดงช่วงบัฟเฟอร์ (pH = pKa) คู่กับแผนภาพเซลล์กัลวานิก]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-sub-acid-base': {
    nodeId: 'chem-sub-acid-base',
    sourceType: 'text',
    rawText: `กรด–เบส, การแตกตัว (Ka/Kb), บัฟเฟอร์ & กราฟไทเทรต

1. ที่มาของสเกล pH และ K_w = 1.0 × 10⁻¹⁴ (ที่ 25 °C)
แม้แต่น้ำบริสุทธิ์ก็แตกตัวให้โปรตอนเอง (Auto-ionization):
  H₂O(l) + H₂O(l) ⇌ H₃O⁺(aq) + OH⁻(aq)
ค่าคงที่การแตกตัวของน้ำ K_w = [H⁺][OH⁻] = 10⁻¹⁴ ที่ 298 K (*คำเตือน: เมื่อต้มน้ำให้ร้อนขึ้น ปฏิกิริยาแตกตัวน้ำเป็นแบบดูดความร้อน K_w จึงเพิ่มขึ้น ⇒ น้ำเป็นกลางที่ 60 °C มี pH < 7 แต่ยังคงเป็นกลางเพราะ [H⁺] = [OH⁻]!*).
เพื่อไม่ต้องเขียนเลขยกกำลังติดลบยาวๆ Sørenson จึงนิยามตัวดำเนินการ “p” ว่า pX = −log₁₀(X):
  pH + pOH = pK_w = 14 (ที่ 25 °C)

2. การประมาณค่าของกรดอ่อน & สมการบัฟเฟอร์ (Henderson–Hasselbalch)
กรดอ่อน HA แตกตัวน้อยมาก: HA ⇌ H⁺ + A⁻ โดยมี K_a = [H⁺][A⁻] / [HA]
- กรณีกรดอ่อนเพียวๆ: ถ้าไม่นับ H⁺ จากน้ำจะได้ [H⁺] = [A⁻] = x และถ้าแตกตัว < 5% ประมาณ [HA] − x ≈ [HA]₀:
  x = [H⁺] ≈ √(K_a · C_a)
- กรณีสารละลายบัฟเฟอร์ (มีทั้ง HA และคู่เบส A⁻ ในระดับเข้มข้นใกล้กัน):
  จับสมการ K_a มาสลับหา [H⁺]: [H⁺] = K_a · ([HA] / [A⁻])
  ใส่ −log₁₀ ทั้งสองฝั่งทันทีจะได้สมการ Henderson–Hasselbalch โดยไม่ต้องท่องจำ:
  pH = pK_a + log₁₀([A⁻] / [HA])

[[fig:svg/chem-acid-electro|ซ้าย: จุดครึ่งสมมูล (Half-Equivalence Point) ที่ [HA] = [A⁻] ทำให้ pH = pKa และเป็นช่วงบัฟเฟอร์]]

3. กราฟไทเทรต & การเลือกอินดิเคเตอร์
- กรดแก่ + เบสแก่: จุดสมมูล pH = 7.0 เส้นดิ่งชันมาก (~3–11) ⇒ ใช้ได้ทั้ง Methyl Orange และ Phenolphthalein
- กรดอ่อน (HA) + เบสแก่ (NaOH):
  1) ช่วงแบนกลางทางคือ “Buffer Region” ที่จุดครึ่งสมมูล V = ½V_eq จะได้ pH = pK_a เป๊ะ
  2) จุดสมมูลมีเกลือ A⁻ ไฮโดรไลซ์ให้ OH⁻ ทำให้ pH > 7 (~8–9) ⇒ ต้องเลือก Phenolphthalein (ช่วงเปลี่ยนสี 8.3–10.0) เท่านั้น!
- อินดิเคเตอร์คือกรดอ่อน HIn ที่มีสีต่างกับ In⁻ ช่วงเปลี่ยนสีเกิดรอบ pK_In ± 1`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-sub-electrochem': {
    nodeId: 'chem-sub-electrochem',
    sourceType: 'text',
    rawText: `ไฟฟ้าเคมี: ศักย์ไฟฟ้า E°, สมการ Nernst & กฎฟาราเดย์

1. ที่มาของค่า E° และเซลล์กัลวานิก vs เซลล์อิเล็กโทรไลต์
ศักย์ครึ่งเซลล์มาตรฐาน E° วัดความอยาก “รับอิเล็กตรอน” (Reduction Potential) เทียบกับขั้วไฮโดรเจนมาตรฐาน (SHE: 2H⁺ + 2e⁻ ⇌ H₂, E° = 0.00 V ที่ 298 K, 1 mol dm⁻³, 1 bar):
- ขั้วใด E° สูงกว่า = ตัวออกซิไดซ์เก่งกว่า แย่ง e⁻ ได้ชนะ ⇒ เกิด Reduction ที่ **Cathode**
- ขั้วใด E° ต่ำกว่า = เสีย e⁻ เกิด Oxidation ที่ **Anode**
หลักจำที่ไม่มีวันสลับทั้ง 2 เซลล์: **Anode = Oxidation เสมอ, Cathode = Reduction เสมอ!**
(แต่ขั้ว +/− สลับกันระหว่าง Galvanic vs Electrolytic: ใน Galvanic ปฏิกิริยาเดินเอง Anode ปล่อย e⁻ จึงเป็นขั้วลบ −, ส่วนใน Electrolytic เราบังคับจ่ายไฟจากภายนอก ขั้ว Anode ต่อฝั่ง + ของแบตเพื่อดูด e⁻ ออก!)

[[fig:svg/chem-acid-electro|ขวา: การไหลของ e⁻ จาก Anode → Cathode และบทบาทของสะพานเกลือในการรักษาความเป็นกลางประจุ]]

2. ที่มาของ E°_cell = E°_cathode − E°_anode และสมการ Nernst
พลังงานไฟฟ้าที่ระบบทำงานได้ = ประจุทั้งหมด × ศักย์ไฟฟ้า (Q · E_cell = n F E_cell) ซึ่งเท่ากับพลังงานเสรีที่ลดลง ΔG = −n F E_cell!
- ปฏิกิริยาเกิดเอง (Spontaneous) เมื่อ ΔG < 0 ⇔ E_cell > 0!
- ทำไม E° ไม่ต้องคูณสัมประสิทธิ์สมการ? เพราะ E° คือ “พลังงานต่อ 1 ประจุ (J/C = Volt)” จึงเป็นสมบัติ Intensive Property เหมือนความหนาแน่น ไม่ขึ้นกับจำนวนโมล! (ถ้าจะรวมครึ่งเซลล์แบบมี n ไม่เท่ากัน ให้แปลงผ่าน ΔG = −nFE° แล้วค่อยหารกลับ!)
- เมื่อความเข้มข้นไม่เป็น 1 mol dm⁻³ แทน ΔG = ΔG° + RT ln Q ด้วย −nFE:
  E_cell = E°_cell − (RT / nF) ln Q = E°_cell − (0.0592 / n) log₁₀ Q (ที่ 298 K)

3. กฎอิเล็กโทรไลซิสของฟาราเดย์ (Q = I · t = n_e · F)
ประจุไฟฟ้าทั้งหมด Q (คูลอมบ์) เท่ากับกระแส I (A) × เวลา t (วินาที)
1 โมลของอิเล็กตรอนมีประจุ F = e · N_A ≈ 96,485 C mol⁻¹ (ค่าคงที่ฟาราเดย์)
ดังนั้นจำนวนโมลอิเล็กตรอน n_e = (I · t) / F แล้วเทียบอัตราส่วนกับครึ่งปฏิกิริยา (เช่น Cu²⁺ + 2e⁻ → Cu ใช้ 2 โมล e⁻ ได้ Cu 1 โมล)`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-ch-organic': {
    nodeId: 'chem-ch-organic',
    sourceType: 'text',
    rawText: `ภาพรวมบทที่ 9–10: เคมีอินทรีย์ & พอลิเมอร์ (อ่านขั้วไฟฟ้า = อ่านปฏิกิริยาออกทั้งหมด)

เคมีอินทรีย์ไม่ต้องอาศัยการท่องสมการเป็นร้อยข้อ ถ้าเข้าใจ “ความหนาแน่นอิเล็กตรอน”:
- บริเวณ e⁻ หนาแน่น (พันธะคู่ π, อะตอม δ⁻) = **Nucleophile (ตัวให้อิเล็กตรอน)**
- บริเวณขาด e⁻ (คาร์บอน δ⁺ ข้างฮาโลเจนหรือ C=O, กรด H⁺) = **Electrophile (ตัวรับอิเล็กตรอน)**
ทุกกลไกตั้งแต่ Markovnikov ไปจนถึง Esterification และ Polymerization ล้วนคือลูกศรโค้งที่ “คู่ e⁻ จาก Nucleophile วิ่งเข้าหาศูนย์กลาง δ⁺ ของ Electrophile”

[[fig:svg/chem-organic-isomers|ซ้าย: ขั้ว δ⁺/δ⁻ ในหมู่ฟังก์ชันหลัก กลาง: Cis/Trans ที่พันธะ π ขวา: กลไก Markovnikov]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'chem-sub-organic': {
    nodeId: 'chem-sub-organic',
    sourceType: 'text',
    rawText: `เคมีอินทรีย์: หมู่ฟังก์ชัน ไอโซเมอร์ กลไกปฏิกิริยา & พอลิเมอร์

1. หมู่ฟังก์ชันหลัก & ทำไมจุดเดือด–ละลายน้ำถึงต่างกัน
- Alkane / Alkene / Aromatic: มีแค่แรงลอนดอน ไม่ละลายน้ำ
- Alcohol (−OH) & Carboxylic acid (−COOH): สร้าง H-bond ได้ จุดเดือดสูงมาก โดยกรดคาร์บอกซิลิกสร้าง “H-bond แบบคู่ (Dimer)” ได้ 2 จุดต่อคู่โมเลกุล จึงเดือดสูงกว่าแอลกอฮอล์ที่มวลใกล้กัน!
- Aldehyde / Ketone / Ester (C=O): มี Dipole-Dipole และ “รับ” H-bond จากน้ำผ่าน O ได้ แต่สร้าง H-bond กันเองไม่ได้ จุดเดือดจึงต่ำกว่า Alcohol ที่มี OH

2. ที่มาของไอโซเมอร์ 3 มิติ (Cis/Trans & Optical Isomerism)
- Structural Isomers: สูตรโมเลกุลเดียวกัน แต่ลำดับการต่ออะตอมต่างกัน (โซ่, ตำแหน่ง, หมู่ฟังก์ชัน เช่น C₂H₆O เป็นได้ทั้ง Ethanol และ Methoxymethane)
- Cis–Trans (E/Z) Isomers: เกิดในแอลคีนที่ (1) C=C มีพันธะ π ขัดขวางการหมุน และ (2) คาร์บอนแต่ละฝั่งเกาะกับกลุ่มที่ไม่เหมือนกัน 2 กลุ่ม
- Optical Isomers (Chiral Center): คาร์บอน sp³ ที่ต่อกับ “4 หมู่ต่างกันหมด” จะเกิดภาพสะท้อนกระจกที่ซ้อนทับกันไม่ได้ (Enantiomers) ซึ่งหมุนระนาบแสงโพลาไรซ์ไปคนละทิศ

[[fig:svg/chem-organic-isomers|กลไก Electrophilic Addition ของ Alkene ตามกฎ Markovnikov และการเกิด Cis/Trans จากพันธะ π]]

3. กลไกสำคัญที่ต้องอธิบายที่มาได้
- **Electrophilic Addition บน Alkene (กฎ Markovnikov):**
  เมื่อ H–Br เข้าทำปฏิกิริยากับ Propene (CH₃–CH=CH₂) พันธะ π วิ่งไปจับ H⁺ ก่อน ถ้า H เข้าที่ CH₂ จะเกิด Carbocation แบบทุติยภูมิ (2°, C⁺ บน CH) ซึ่งมีหมู่ CH₃ ถึง 2 หมู่ช่วยปล่อยอิเล็กตรอน (Inductive Effect) มาพยุงประจุบวกให้เสถียรกว่า Carbocation แบบ 1° ดังนั้น Br⁻ จึงเข้าเกาะฝั่ง C ที่มี H น้อยกว่าเป็นผลิตภัณฑ์หลัก!
- **ปฏิกิริยาออกซิเดชันของ Alcohol (K₂Cr₂O₇ / H⁺):**
  • 1° Alcohol → Aldehyde (กลั่นแยกออก) → Carboxylic acid (Reflux)
  • 2° Alcohol → Ketone
  • 3° Alcohol → ไม่เกิดปฏิกิริยา (เพราะไม่มี α-H บนคาร์บอนตัวที่เกาะ OH ให้ดึงออกสร้าง C=O!)
- **Esterification & Condensation Polymer:**
  Carboxylic acid + Alcohol ⇌ Ester + H₂O (เร่งด้วยกรด H₂SO₄ เข้มข้นและ Reflux); ถ้าใช้โมโนเมอร์ที่มี 2 หัว (เช่น Diacid + Diol หรือ Diamine) ต่อกันซ้ำๆ พร้อมคาย H₂O/HCl ออก เรียก Condensation Polymer (Polyester, Polyamide/Nylon) ต่างจาก Addition Polymer (Polyethene, PVC) ที่แค่อ้าพันธะคู่โดยไม่เสียอะตอมใดเลย!`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
};

export const CHEM_CURRICULUM_SUMMARIES: Record<string, StructuredSummary> = {
  'chem-ch-atom-bond': {
    nodeId: 'chem-ch-atom-bond',
    bigPicture:
      'แรงดึงดูดคูลอมบ์และประจุนิวเคลียสสุทธิ (Z_eff) กำหนดสมบัติอะตอม พันธะ รูปร่างโมเลกุล (VSEPR) และเชื่อมสู่โมลกับสมการแก๊สอุดมคติ $PV = nRT$ จากกลศาสตร์โมเมนตัม',
    subtopicOutline: [
      {
        id: 'out-chem-ch1-1',
        title: '1. ออร์บิทัลและแนวโน้ม $Z_{\\text{eff}} = Z - \\sigma$',
        summary: 'เข้าใจเหตุผลหลังคาบ-หมู่ และจุดกระโดดของ $IE_n$ แทนการท่องตารางธาตุ',
        linkedNodeId: 'chem-sub-atom-periodic',
        figureKey: 'chem-atom-vsepr',
        figureCaption: 'แรงดึงดูด Zeff ในคาบเดียวกับแรงผลัก VSEPR',
      },
      {
        id: 'out-chem-ch1-2',
        title: '2. พันธะเคมี VSEPR & แรงระหว่างโมเลกุล',
        summary: 'รูปร่าง 3 มิติและการหักล้าง Dipole vector กำหนดจุดเดือดและการละลาย',
        linkedNodeId: 'chem-sub-bonding',
      },
      {
        id: 'out-chem-ch1-3',
        title: '3. ปริมาณสาร & พิสูจน์ $PV = nRT$',
        summary: 'เชื่อมโลกจุลภาค (แรงชนผนัง $2mv_x$) สู่สัดส่วนโมลและสารกำหนดปริมาณ',
        linkedNodeId: 'chem-sub-stoich-gas',
        figureKey: 'chem-gas-equil',
        figureCaption: 'โมเลกุลชนผนังภาชนะและอัตราไปหน้า-ย้อนกลับ',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-ch1',
        label: 'อุณหเคมีและสมดุลเคมี',
        targetNodeId: 'chem-ch-energetics',
        rationale: 'นำความรู้พลังงานพันธะและโมลแก๊สไปคำนวณ ΔH และค่าสมดุล Kc / Kp',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-ch1',
        text: 'ไอออนของโลหะทรานซิชันดึง 4s ออกก่อน 3d เสมอ และ Lone pair บีบมุมพันธะแคบลงราว 2.5° ต่อคู่',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-sub-atom-periodic': {
    nodeId: 'chem-sub-atom-periodic',
    bigPicture:
      'สมบัติอะตอมทั้งหมดอธิบายได้ด้วยสมดุลระหว่างแรงดึงดูดของโปรตอนสุทธิ $Z_{\\text{eff}} = Z - \\sigma$ กับระยะห่างระดับชั้นพลังงานหลัก และแรงผลักของอิเล็กตรอนคู่ในออร์บิทัลย่อย',
    subtopicOutline: [
      {
        id: 'out-chem-atom-1',
        title: '1. จัดเรียง e⁻, Cr/Cu และไอออนทรานซิชัน',
        summary: 'เติม $4s$ ก่อน $3d$ ในอะตอมกลาง แต่เมื่อเป็นแคตไอออนต้องดึง $4s$ ออกก่อน $3d$',
        figureKey: 'chem-atom-vsepr',
        figureCaption: 'Zeff เพิ่มขึ้นในคาบเดียวกัน ทำให้รัศมีเล็กลงและ IE₁ พุ่งขึ้น',
      },
      {
        id: 'out-chem-atom-2',
        title: '2. $Z_{\\text{eff}}$ & ข้อยกเว้นของ $IE_1$ (Be > B, N > O)',
        summary: 'คาบเดียวกัน $Z_{\\text{eff}}$ เพิ่มทำให้ขนาดลดและ $IE_1$ เพิ่ม; B ลดลงเพราะเข้า $2p$, O ลดลงเพราะแรงผลักคู่ใน $2p^4$',
      },
      {
        id: 'out-chem-atom-3',
        title: '3. สเปกตรัมอะตอม $\\Delta E = hc/\\lambda$',
        summary: 'เส้นสเปกตรัมไม่ต่อเนื่องพิสูจน์ว่าอิเล็กตรอนอยู่ในชั้นพลังงานควอนตัมที่ชัดเจน',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-atom',
        label: 'พันธะเคมี & VSEPR',
        targetNodeId: 'chem-sub-bonding',
        rationale: 'ดูต่อว่าอิเล็กตรอนวงนอกร่วมสร้างพันธะและจัดรูปร่างโมเลกุล 3 มิติอย่างไร',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-atom-1',
        text: 'ดูตำแหน่งที่ค่า IE กระโดดข้าม 5–10 เท่า เพื่อนับจำนวน Valence e⁻ และระบุหมู่ของธาตุอย่างแม่นยำ',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-sub-bonding': {
    nodeId: 'chem-sub-bonding',
    bigPicture:
      'พันธะเกิดขึ้นที่ระยะสมดุลพลังงานต่ำสุด จากนั้นจำนวนกลุ่มอิเล็กตรอนรอบอะตอมกลางกำหนดมุมพันธะตามหลัก VSEPR โดย Lone pair มีแรงผลักสูงกว่า Bonding pair เสมอ',
    subtopicOutline: [
      {
        id: 'out-chem-bond-1',
        title: '1. โครงสร้าง $\\sigma$ vs $\\pi$ และ Lattice Energy',
        summary: 'พันธะ $\\pi$ ขัดขวางการหมุนรอบแกน C=C ส่วนพลังงานแลตทิซไอออนิกแปรตรงกับ $|q^+q^-|/(r^++r^-)$',
      },
      {
        id: 'out-chem-bond-2',
        title: '2. VSEPR & การบีบมุมจาก Lone Pair',
        summary: 'ทรงสี่หน้า $109.5^\\circ$ ($CH_4$) หดเป็น $107^\\circ$ ($NH_3$) และ $104.5^\\circ$ ($H_2O$) เพราะ LP–LP > LP–BP > BP–BP',
        figureKey: 'chem-atom-vsepr',
        figureCaption: 'เปรียบเทียบมุมพันธะ CH₄, NH₃, H₂O จากอิทธิพลของ Lone pair',
      },
      {
        id: 'out-chem-bond-3',
        title: '3. ขั้วเวกเตอร์ & H-Bonding',
        summary: 'โมเลกุลสมมาตรหักล้างขั้วเป็น Non-polar; พันธะไฮโดรเจนเกิดเฉพาะ H ที่เกาะ F, O, N เท่านั้น',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-bond',
        label: 'ปริมาณสาร & PV=nRT',
        targetNodeId: 'chem-sub-stoich-gas',
        rationale: 'เชื่อมแรงระหว่างโมเลกุลสู่ความเบี่ยงเบนของแก๊สจริงจาก PV = nRT',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-bond-1',
        text: 'H-bond ต้องการทั้ง H ที่เกาะกับ F/O/N และ Lone pair บน F/O/N — พันธะ C–H ไม่เกิด H-bond แม้จะติดกับ O',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-sub-stoich-gas': {
    nodeId: 'chem-sub-stoich-gas',
    bigPicture:
      'สะพาน “โมล” แปลงมวลและปริมาตรให้เทียบอะตอมได้ตรงสมการเคมี ขณะที่สมการ $PV=nRT$ พิสูจน์ตรงจากการรวมโมเมนตัมการชนผนัง $2mv_x$ ของโมเลกุลแก๊สกับพลังงานจลน์อุณหภูมิ $\\frac{3}{2}k_BT$',
    subtopicOutline: [
      {
        id: 'out-chem-stoich-1',
        title: '1. สารกำหนดปริมาณ & สัดส่วนโมล',
        summary: 'หาตัวหมดก่อนโดยเทียบ $n / \\text{สัมประสิทธิ์}$ แล้วคำนวณผลผลิต %Yield และความเข้มข้นเจือจาง $C_1V_1 = C_2V_2$',
      },
      {
        id: 'out-chem-stoich-2',
        title: '2. พิสูจน์ $PV = \\frac{1}{3}Nm\\overline{v^2} = nRT$',
        summary: 'โมเลกุลชนผนังเปลี่ยนโมเมนตัม $2mv_x$ ทุก $\\Delta t = 2L/v_x$ เมื่อคูณ $N$ ตัวใน 3 มิติจะได้ $PV = nRT$',
        figureKey: 'chem-gas-equil',
        figureCaption: 'โมเมนตัมการชนผนังลูกบาศก์ที่เป็นที่มาของความดันแก๊ส',
      },
      {
        id: 'out-chem-stoich-3',
        title: '3. ความเบี่ยงเบนของแก๊สจริง (Real Gas)',
        summary: 'ความดันสูงมากปริมาตรโมเลกุลทำให้ $PV > nRT$ ส่วนอุณหภูมิต่ำแรงดึงดูดฉุดให้ $PV < nRT$',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-stoich',
        label: 'อุณหเคมี & Calorimetry',
        targetNodeId: 'chem-sub-calorimetry',
        rationale: 'ใช้จำนวนโมลของ Limiting reactant ไปหารความร้อน q = mcΔT เพื่อหา ΔH เชิงโมล',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-stoich-1',
        text: 'เมื่อใช้ PV = nRT กับ R = 8.314 J mol⁻¹ K⁻¹ ต้องแปลง P เป็น Pa (kPa×1000) และ V เป็น m³ (dm³ ÷ 1000) เสมอ!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-ch-energetics': {
    nodeId: 'chem-ch-energetics',
    bigPicture:
      'อุณหเคมีวัดการเปลี่ยนพลังงานรวมของปฏิกิริยาผ่านกฏอนุรักษ์พลังงาน (Hess Cycle) ส่วนสมดุลเคมีบอกว่าปฏิกิริยาผันกลับได้หยุดนิ่งในเชิงมหภาคที่สภาวะใด',
    subtopicOutline: [
      {
        id: 'out-chem-eng-1',
        title: '1. Calorimetry, กฎของเฮสส์ & พลังงานพันธะ',
        summary: 'เชื่อม $q = mc\\Delta T$ สู่ $\\Delta H$ โดยอาศัยสมบัติ State Function ของเอนทัลปี',
        linkedNodeId: 'chem-sub-calorimetry',
        figureKey: 'chem-enthalpy',
        figureCaption: 'โปรไฟล์พลังงาน ΔH และพลังงานกระตุ้น Ea',
      },
      {
        id: 'out-chem-eng-2',
        title: '2. สมดุลเคมี, $K_c / K_p$ & การรบกวนสมดุล',
        summary: 'เข้าใจนิยาม $K = k_f / k_r$ และเหตุใดอุณหภูมิเท่านั้นที่เปลี่ยนค่า $K$ ได้',
        linkedNodeId: 'chem-sub-equilibrium',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-eng-ch',
        label: 'จลนศาสตร์เคมี (อัตราเร็ว)',
        targetNodeId: 'chem-ch-kinetics',
        rationale: 'ดูความเชื่อมโยงว่า Ea และค่า k ของไปหน้า/ย้อนกลับกำหนดทั้งความเร็วและจุดสมดุลอย่างไร',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-eng-ch1',
        text: 'อย่าสับสนระหว่าง ΔH กับ Ea: ตัวเร่งปฏิกิริยาลด Ea แต่ไม่มีวันเปลี่ยน ΔH ของระบบ',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-sub-calorimetry': {
    nodeId: 'chem-sub-calorimetry',
    bigPicture:
      'ความร้อนจากปฏิกิริยาถ่ายเข้าสู่มวลน้ำ/สารละลายตาม $q = mc\\Delta T$ แล้วหารด้วยโมล Limiting Reactant เพื่อหา $\\Delta H$ ขณะที่กฎของเฮสส์ใช้ความจริงว่า $H$ เป็นฟังก์ชันสภาวะที่ไม่ขึ้นกับเส้นทาง',
    subtopicOutline: [
      {
        id: 'out-chem-cal-1',
        title: '1. Calorimetry: $q = mc\\Delta T \\Rightarrow \\Delta H = -q/n$',
        summary: 'ใช้ $m$ ของน้ำ/สารละลายที่รับความร้อน และแปลงหน่วย $q$ จาก $\\text{J} \\to \\text{kJ}$ ก่อนหารด้วยโมลจำกัดปริมาณ',
        figureKey: 'chem-enthalpy',
        figureCaption: 'กราฟพลังงานคายและดูดความร้อนพร้อมค่า Ea และ ΔH',
      },
      {
        id: 'out-chem-cal-2',
        title: '2. กฎของเฮสส์ (Hess Cycle)',
        summary: 'ใช้ $\\Delta H^\\circ_f$ ($\\text{Prod} - \\text{React}$) หรือ $\\Delta H^\\circ_c$ ($\\text{React} - \\text{Prod}$) ตามทิศลูกศรในวัฏจักร',
      },
      {
        id: 'out-chem-cal-3',
        title: '3. พลังงานพันธะ (Mean Bond Enthalpy)',
        summary: 'พลังงานที่สลายพันธะตั้งต้น (+) ลบด้วยพลังงานที่คายตอนสร้างพันธะใหม่ (−) สำหรับแก๊สทั้งหมด',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-cal-2',
        label: 'สมดุลเคมี Kc & Kp',
        targetNodeId: 'chem-sub-equilibrium',
        rationale: 'ดูต่อว่าเครื่องหมายของ ΔH กำหนดทิศการเลื่อนสมดุลเมื่อเปลี่ยนอุณหภูมิอย่างไร',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-1',
        text: 'สำหรับพันธะและ ΔH°c ลูกศรชี้ “ออกจาก” สาร จึงตั้ง Σ(สารตั้งต้น) − Σ(ผลิตภัณฑ์); ส่วน ΔH°f ลูกศรชี้ “เข้าหา” สาร จึงตั้ง Σ(ผลิตภัณฑ์) − Σ(สารตั้งต้น)',
        pinned: true,
      },
      {
        id: 'tk-chem-2',
        text: 'Always divide by moles of the LIMITING reactant and convert J to kJ (÷1000) before stating ΔH.',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-sub-equilibrium': {
    nodeId: 'chem-sub-equilibrium',
    bigPicture:
      'สมดุลเคมีเกิดเมื่ออัตราไปหน้า $r_f = k_f[A]^a[B]^b$ เท่ากับอัตราย้อนกลับ $r_r = k_r[C]^c[D]^d$ จึงเกิดค่าคงที่ $K_c = k_f/k_r$ ซึ่งเป็นฟังก์ชันของอุณหภูมิเพียงอย่างเดียว',
    subtopicOutline: [
      {
        id: 'out-chem-eq-1',
        title: '1. ที่มา $K_c = k_f / k_r$ & Reaction Quotient $Q$',
        summary: 'หาก $Q < K$ ระบบวิ่งไปขวาจนกว่า $Q = K$; ตัดของแข็ง $(s)$ และของเหลวบริสุทธิ์ $(l)$ ออกเสมอ',
        figureKey: 'chem-gas-equil',
        figureCaption: 'กราฟอัตราเร็ว rf และ rr มาบรรจบกันที่สมดุลพลวัต',
      },
      {
        id: 'out-chem-eq-2',
        title: '2. ความสัมพันธ์ $K_p = K_c(RT)^{\\Delta n}$',
        summary: 'แทน $P_i = [i]RT$ ลงในนิพจน์ $K_p$ โดย $\\Delta n = \\sum n_{\\text{gas,prod}} - \\sum n_{\\text{gas,react}}$',
      },
      {
        id: 'out-chem-eq-3',
        title: '3. ทำไมอุณหภูมิเท่านั้นที่เปลี่ยน $K$',
        summary: 'ตัวเร่งลด $E_a$ ทั้งไปหน้า–ย้อนกลับเท่ากัน ส่วนความดันและปริมาณสารเปลี่ยนแค่ $Q$ ชั่วคราว',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-eq',
        label: 'กรด–เบส & บัฟเฟอร์ (สมดุลไอออน)',
        targetNodeId: 'chem-sub-acid-base',
        rationale: 'ประยุกต์หลักสมดุล Ka, Kb กับการแตกตัวของกรดอ่อนและระบบบัฟเฟอร์',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-eq-1',
        text: 'การบีบปริมาตร (เพิ่มความดันรวม) ทำให้ความเข้มข้นเปลี่ยนและระบบหนีไปฝั่งโมลแก๊สน้อย แต่ “ค่า K” ยังคงเท่าเดิมเป๊ะ!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-ch-kinetics': {
    nodeId: 'chem-ch-kinetics',
    bigPicture:
      'จลนศาสตร์ศึกษาว่าปฏิกิริยาเกิดขึ้นเร็วแค่ไหนจากโอกาสการชนที่มีพลังงานผ่านเกณฑ์ $E_a$ (กราฟ Maxwell-Boltzmann และสมการ Arrhenius $k = Ae^{-E_a/RT}$) และขั้นตอนที่ช้าที่สุดในกลไก',
    subtopicOutline: [
      {
        id: 'out-chem-kin-ch1',
        title: '1. กราฟ Boltzmann & สมการ Arrhenius',
        summary: 'ความร้อนขยายหางกราฟพลังงานสูง ขณะที่ Catalyst ลด $E_a$ ลงให้เส้นตรง $\\ln k$ ชันน้อยลง',
        linkedNodeId: 'chem-sub-arrhenius',
        figureKey: 'chem-boltzmann',
        figureCaption: 'Maxwell-Boltzmann distribution กับเกณฑ์พลังงานกระตุ้น Ea',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-kin-ch',
        label: 'สมดุลเคมี Kc = kf / kr',
        targetNodeId: 'chem-sub-equilibrium',
        rationale: 'ดูการเชื่อมอัตราเร็วไปหน้ากับย้อนกลับเข้าสู่สมการสมดุล',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-kin-ch1',
        text: 'ตัวเร่งปฏิกิริยาเปิดทางลัดกลไกใหม่ที่ Ea ต่ำกว่า จึงช่วยลด Ea ทั้งขาไปและขากลับพร้อมกัน',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-sub-arrhenius': {
    nodeId: 'chem-sub-arrhenius',
    bigPicture:
      'ทฤษฎีการชนเชื่อมสัดส่วนโมเลกุลที่มีพลังงาน $E \\ge E_a$ (ตัวประกอบ Boltzmann $e^{-E_a/RT}$) เข้ากับความถี่และทิศทางการชน เกิดเป็นสมการ Arrhenius $k = A e^{-E_a/RT}$ ที่วัดหา $E_a$ ได้จากความชันกราฟ $\\ln k$ กับ $1/T$',
    subtopicOutline: [
      {
        id: 'out-chem-arr-1',
        title: '1. Maxwell–Boltzmann vs Temperature & Catalyst',
        summary: 'เพิ่ม $T$ ทำให้ยอดกราฟต่ำลงและเลื่อนขวา เพิ่มพื้นที่ $E \\ge E_a$ ส่วน Catalyst เลื่อนเส้น $E_a$ ไปทางซ้าย',
        figureKey: 'chem-boltzmann',
        figureCaption: 'พื้นที่ใต้กราฟฝั่งขวาของ Ea แสดงสัดส่วนโมเลกุลที่ชนแล้วเกิดปฏิกิริยาได้',
      },
      {
        id: 'out-chem-arr-2',
        title: '2. รูปเชิงเส้น $\\ln k = -\\frac{E_a}{R}\\left(\\frac{1}{T}\\right) + \\ln A$',
        summary: 'พล็อต $\\ln k$ บนแกน y กับ $1/T$ ($\text{K}^{-1}$) บนแกน x ได้เส้นตรงความชัน $-E_a/R$',
      },
      {
        id: 'out-chem-arr-3',
        title: '3. กฎอัตราจากขั้นกำหนดอัตรา (RDS)',
        summary: 'อันดับ 0 ($t_{1/2}$ แปรตาม $[A]_0$), อันดับ 1 ($t_{1/2} = \\frac{\\ln 2}{k}$ คงที่), อันดับ 2 (กราฟ $1/[A]$ เส้นตรง)',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-arr',
        label: 'สมดุลเคมี Kc = kf / kr',
        targetNodeId: 'chem-sub-equilibrium',
        rationale: 'เชื่อมค่าคงที่อัตรา kf และ kr เมื่อเกิดสมดุลพลวัต',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-arr-1',
        text: 'เมื่อใช้ความชันกราฟ ln k vs (1/T) เพื่อหา Ea ต้องคูณค่า −R = −8.314 J mol⁻¹ K⁻¹ (ผลลัพธ์ได้หน่วย J/mol แล้วจึงหาร 1000 เป็น kJ/mol)',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-ch-acid-electro': {
    nodeId: 'chem-ch-acid-electro',
    bigPicture:
      'บทที่ 7 และ 8 ประยุกต์สมดุลกับการส่งต่ออนุภาคมีประจุ: กรด–เบสเป็นการส่งต่อโปรตอน $H^+$ ($K_a$, บัฟเฟอร์) ส่วนไฟฟ้าเคมีเป็นการส่งต่ออิเล็กตรอน $e^-$ ($E^\\circ$, สมการ Nernst และฟาราเดย์)',
    subtopicOutline: [
      {
        id: 'out-chem-ae-1',
        title: '1. กรด–เบส, บัฟเฟอร์ & กราฟไทเทรต',
        summary: 'พิสูจน์สมการ Henderson และเลือกอินดิเคเตอร์ให้ตรงช่วง $pH$ ของจุดสมมูล',
        linkedNodeId: 'chem-sub-acid-base',
        figureKey: 'chem-acid-electro',
        figureCaption: 'กราฟไทเทรตจุดครึ่งสมมูลและแผนภาพเซลล์กัลวานิก',
      },
      {
        id: 'out-chem-ae-2',
        title: '2. ศักย์ไฟฟ้า $E^\\circ$, Nernst & ฟาราเดย์',
        summary: 'เชื่อม $\\Delta G^\\circ = -nFE^\\circ$ และคำนวณมวลเกาะขั้วจาก $Q = It = n_e F$',
        linkedNodeId: 'chem-sub-electrochem',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-ae',
        label: 'เคมีอินทรีย์ & กลไกปฏิกิริยา',
        targetNodeId: 'chem-ch-organic',
        rationale: 'ขยายแนวคิดตัวให้–ตัวรับโปรตอน/อิเล็กตรอนไปสู่ Nucleophile และ Electrophile ในสารอินทรีย์',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-ae-1',
        text: 'ทั้ง Galvanic และ Electrolytic ยึดกฎเดียวกัน 100%: Anode = Oxidation เสมอ, Cathode = Reduction เสมอ',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-sub-acid-base': {
    nodeId: 'chem-sub-acid-base',
    bigPicture:
      'สเกล $\\text{pH} = -\\log[H^+]$ ย่อค่าการแตกตัวตั้งแต่กรดแก่จนถึงสมดุลน้ำ $K_w = [H^+][OH^-]$ และจากสมการสมดุลกรดอ่อน $K_a$ สามารถแปลงตรงสู่สมการบัฟเฟอร์ Henderson–Hasselbalch ได้ทันที',
    subtopicOutline: [
      {
        id: 'out-chem-ab-1',
        title: '1. สมดุลน้ำ $K_w$ และกรดอ่อน $[H^+] \\approx \\sqrt{K_a C_a}$',
        summary: 'ใช้การประมาณ $C_a - x \\approx C_a$ เมื่อแตกตัว $< 5\\%$ และระวัง $K_w$ เปลี่ยนตามอุณหภูมิ',
      },
      {
        id: 'out-chem-ab-2',
        title: '2. สมการบัฟเฟอร์ $\\text{pH} = \\text{p}K_a + \\log\\frac{[A^-]}{[HA]}$',
        summary: 'ใส่ $-\\log$ ลงใน $K_a = [H^+][A^-]/[HA]$; จุดครึ่งสมมูลให้ $[A^-] = [HA] \\Rightarrow \\text{pH} = \\text{p}K_a$',
        figureKey: 'chem-acid-electro',
        figureCaption: 'กราฟไทเทรตกรดอ่อนกับเบสแก่ที่จุดครึ่งสมมูลและจุดสมมูล pH > 7',
      },
      {
        id: 'out-chem-ab-3',
        title: '3. จุดสมมูลและการเลือกอินดิเคเตอร์',
        summary: 'กรดอ่อน + เบสแก่ได้เกลือเบส ($\\text{pH}_{\\text{eq}} > 7$) จึงต้องใช้ Phenolphthalein ช่วง 8.3–10.0',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-ab',
        label: 'ไฟฟ้าเคมี & สมการ Nernst',
        targetNodeId: 'chem-sub-electrochem',
        rationale: 'เปรียบเทียบค่า Ka ของกรดกับการชิง e⁻ ผ่านค่า E° ในเซลล์ไฟฟ้าเคมี',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-ab-1',
        text: 'เมื่อผสมกรดอ่อน HA มากเกินพอกับเบสแก่ NaOH ระบบจะได้ HA ที่เหลือ + เกลือ A⁻ ที่เกิดใหม่ = “บัฟเฟอร์อัตโนมัติ” ก่อนถึงจุดสมมูล!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-sub-electrochem': {
    nodeId: 'chem-sub-electrochem',
    bigPicture:
      'ศักย์ไฟฟ้า $E^\\circ$ วัดความแรงในการรับอิเล็กตรอนเทียบขั้ว SHE และเชื่อมตรงกับพลังงานอิสระ $\\Delta G^\\circ = -nFE^\\circ$ จึงไม่แปรตามจำนวนโมล ขณะที่สมการ Nernst ปรับค่าศักย์เมื่อความเข้มข้นเปลี่ยน',
    subtopicOutline: [
      {
        id: 'out-chem-el-1',
        title: '1. เซลล์กัลวานิก & $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$',
        summary: 'ค่า $E^\\circ$ มากกว่าเกิด Reduction ที่ Cathode, สะพานเกลือรักษาความเป็นกลางด้วยไอออน',
        figureKey: 'chem-acid-electro',
        figureCaption: 'ทิศทางไหลของอิเล็กตรอน Anode → Cathode และสะพานเกลือ',
      },
      {
        id: 'out-chem-el-2',
        title: '2. ที่มาสมการ Nernst จาก $\\Delta G = \\Delta G^\\circ + RT\\ln Q$',
        summary: 'หารทั้งสมการด้วย $-nF$ ได้ $E = E^\\circ - \\frac{RT}{nF}\\ln Q$',
      },
      {
        id: 'out-chem-el-3',
        title: '3. กฎฟาราเดย์ $Q = It = n_e F$',
        summary: 'แปลงกระแส-เวลาเป็นจำนวนโมลอิเล็กตรอน $n_e$ ด้วย $F = 96,485\\text{ C mol}^{-1}$',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-el',
        label: 'เคมีอินทรีย์ & กลไกการเคลื่อนที่ของ e⁻',
        targetNodeId: 'chem-sub-organic',
        rationale: 'นำแนวคิดตัวรับ-ตัวให้อิเล็กตรอนมาวิเคราะห์ Nucleophile และ Electrophile',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-el-1',
        text: 'ห้ามคูณตัวเลข E° เมื่อคูณสัมประสิทธิ์สมการ! (ถ้าต้องรวม 3 ครึ่งเซลล์ ให้แปลงผ่าน ΔG° = −nFE° เสมอ)',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-ch-organic': {
    nodeId: 'chem-ch-organic',
    bigPicture:
      'ปฏิกิริยาอินทรีย์ขับเคลื่อนโดยการวิ่งของอิเล็กตรอนจาก Nucleophile ($\delta^-$/$\pi$) เข้าหา Electrophile ($\delta^+$) และโครงสร้าง 3 มิติจากพันธะ $\\sigma/\\pi$ ก่อให้เกิดไอโซเมอร์ทั้งแบบ Cis–Trans และ Chiral',
    subtopicOutline: [
      {
        id: 'out-chem-org-ch1',
        title: '1. หมู่ฟังก์ชัน ไอโซเมอร์ & กลไก Markovnikov',
        summary: 'เข้าใจแรง H-bond ใน $-OH/-COOH$, พันธะคู่ที่ไม่หมุน, และเสถียรภาพ Carbocation $3^\\circ > 2^\\circ > 1^\\circ$',
        linkedNodeId: 'chem-sub-organic',
        figureKey: 'chem-organic-isomers',
        figureCaption: 'ขั้วหมู่ฟังก์ชัน Cis/Trans และกลไก Markovnikov',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-org-ch',
        label: 'สารชีวโมเลกุล (Biology)',
        targetNodeId: 'bio-sub-biochem',
        rationale: 'ดูการประยุกต์หมู่ฟังก์ชัน Peptide, Ester และ H-bond ในโปรตีนและไขมันจริง',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-org-ch1',
        text: 'กรดคาร์บอกซิลิกเดือดสูงกว่าแอลกอฮอล์มวลเท่ากัน เพราะจับตัวเป็น Dimer ด้วย H-bond คู่',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'chem-sub-organic': {
    nodeId: 'chem-sub-organic',
    bigPicture:
      'เมื่ออ่านตำแหน่ง $\\delta^+ / \\delta^-$ และความเสถียรของ Carbocation ($3^\\circ > 2^\\circ > 1^\\circ$) ออก เราจะทำนายผลิตภัณฑ์หลักของ Markovnikov, การออกซิไดซ์ Alcohol และประเภทของ Polymer ได้โดยไม่ต้องท่องจำ',
    subtopicOutline: [
      {
        id: 'out-chem-org-1',
        title: '1. ขั้วหมู่ฟังก์ชัน & แรงยึดเหนี่ยว (H-bond vs Dimer)',
        summary: 'เรียงจุดเดือด: Carboxylic acid (Dimer) > Alcohol > Ester / Aldehyde / Ketone > Alkane',
      },
      {
        id: 'out-chem-org-2',
        title: '2. ไอโซเมอร์โครงสร้าง, Cis/Trans และ Chiral Center',
        summary: 'Cis/Trans ต้องมี C=C และ 2 หมู่ต่างกันทั้งสองข้าง; Chiral Carbon มี 4 หมู่ต่างกันหมด',
        figureKey: 'chem-organic-isomers',
        figureCaption: 'กลไกการเติม H⁺ เพื่อสร้าง Carbocation ที่เสถียรกว่าและสมมาตร Cis/Trans',
      },
      {
        id: 'out-chem-org-3',
        title: '3. Markovnikov, ออกซิเดชัน $1^\\circ/2^\\circ/3^\\circ$ & พอลิเมอร์',
        summary: 'Addition polymer อ้าพันธะคู่ไม่คายสาร ส่วน Condensation polymer (Polyester/Polyamide) คาย $H_2O$',
      },
    ],
    whatsNext: [
      {
        id: 'next-chem-org',
        label: 'ชีวโมเลกุล (พอลิเมอร์ธรรมชาติ)',
        targetNodeId: 'bio-sub-biochem',
        rationale: 'เชื่อม Condensation Polymer สู่พันธะเปปไทด์และไกลโคซิดิกในเซลล์สิ่งมีชีวิต',
      },
    ],
    takeaways: [
      {
        id: 'tk-chem-org-1',
        text: '3° Alcohol ไม่ถูกออกซิไดซ์ด้วย K₂Cr₂O₇/H⁺ เพราะไม่มี α-H บนคาร์บอนตัวที่เกาะ –OH ให้ดึงออกสร้างพันธะ C=O',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },
};

export const CHEM_CURRICULUM_FORMULAS: FormulaEntry[] = [
  {
    id: 'fm-chem-atom-ie',
    nodeId: 'chem-sub-atom-periodic',
    subject: 'chemistry',
    title: 'Effective Nuclear Charge & Bohr Photon Transition',
    latex: 'Z_{\\text{eff}} = Z - \\sigma, \\qquad \\Delta E = h\\nu = \\frac{hc}{\\lambda} = R_H\\left(\\frac{1}{n_{\\text{low}}^2} - \\frac{1}{n_{\\text{high}}^2}\\right)',
    variables: [
      { symbol: 'Z_{\\text{eff}}', name: 'ประจุนิวเคลียสสุทธิที่อิเล็กตรอนวงนอกรับรู้', unit: 'ไร้หน่วย' },
      { symbol: 'Z,\\;\\sigma', name: 'เลขอะตอม (จำนวนโปรตอน) และค่ากำบังจาก e⁻ ชั้นใน', unit: 'ไร้หน่วย' },
      { symbol: 'h,\\;c', name: 'ค่าคงตัวพลังค์และอัตราเร็วแสง', unit: 'J·s , m s⁻¹' },
      { symbol: '\\lambda,\\;R_H', name: 'ความยาวคลื่นแสงที่คาย และค่าคงตัวริดเบิร์ก', unit: 'm , 2.18×10⁻¹⁸ J' },
    ],
    derivationSteps: [
      {
        step: 'ประจุบวกสุทธิ $Z_{\\text{eff}} = Z - \\sigma$ กำหนดแรงดึงคูลอมบ์ $F \\propto Z_{\\text{eff}}/r^2$: ข้ามคาบ $Z$ เพิ่มเร็วกว่า $\\sigma$ ทำให้อะตอมเล็กลงและค่า $IE_1$ เพิ่มขึ้น',
      },
      {
        step: 'พลังงานระดับชั้นอะตอมแบบไฮโดรเจนคือ $E_n = -R_H / n^2$ (ติดลบเพราะผูกมัดกับนิวเคลียส)',
        latex: '\\Delta E = E_{n_{\\text{high}}} - E_{n_{\\text{low}}} = R_H\\left(\\frac{1}{n_{\\text{low}}^2} - \\frac{1}{n_{\\text{high}}^2}\\right)',
      },
      {
        step: 'เมื่อ $\\Delta E$ เท่ากับพลังงานโฟตอน $h\\nu = hc/\\lambda$ จึงเกิดเส้นสเปกตรัมความยาวคลื่นจำเพาะในแต่ละธาตุ',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'สมการ $R_H$ เชิงเส้นใช้แม่นยำกับอะตอมหรือไอออนที่มี $1e^-$ (เช่น H, He⁺); ส่วนแนวโน้ม $Z_{\\text{eff}}$ ใช้เปรียบเทียบในคาบเดียวกัน',
        examTrap: 'ข้อยกเว้น $IE_1$ ที่ Be > B และ N > O ต้องอธิบายด้วย Subshell $2s$ vs $2p$ และแรงผลักคู่ $e^-$ ใน $2p^4$ ไม่ใช่แค่ $Z_{\\text{eff}}$',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-chem-pv-nrt',
    nodeId: 'chem-sub-stoich-gas',
    subject: 'chemistry',
    title: 'Ideal Gas Law (Kinetic Momentum Derivation)',
    latex: 'PV = \\frac{1}{3}Nm\\overline{v^2} = nRT',
    variables: [
      { symbol: 'P,\\;V', name: 'ความดันและปริมาตรของแก๊ส', unit: 'Pa , m³' },
      { symbol: 'n', name: 'จำนวนโมลแก๊ส ($n = N/N_A = m/M$)', unit: 'mol' },
      { symbol: 'R', name: 'ค่าคงตัวสากลแก๊ส ($8.314$)', unit: 'J mol⁻¹ K⁻¹' },
      { symbol: 'T', name: 'อุณหภูมิสัมบูรณ์ ($\\text{°C} + 273.15$)', unit: 'K' },
    ],
    derivationSteps: [
      {
        step: 'โมเลกุล 1 ตัวชนผนังลูกบาศก์ยาว $L$ ตั้งฉากด้วยอัตราเร็ว $v_x$ สะท้อนกลับแบบยืดหยุ่น ⇒ เปลี่ยนโมเมนตัม $\\Delta p = 2mv_x$ ในเวลา $\\Delta t = 2L/v_x$',
        latex: 'F_1 = \\frac{\\Delta p}{\\Delta t} = \\frac{mv_x^2}{L}',
      },
      {
        step: 'รวม $N$ โมเลกุลแบบสุ่มใน 3 มิติ ($\\overline{v_x^2} = \\frac{1}{3}\\overline{v^2}$) หารด้วยพื้นที่ $L^2$ และจัดรูป $V = L^3$ ได้ $PV = \\frac{1}{3}Nm\\overline{v^2}$',
      },
      {
        step: 'เชื่อมพลังงานจลน์เฉลี่ย $\\frac{1}{2}m\\overline{v^2} = \\frac{3}{2}k_BT$ และ $N k_B = (n N_A)(R/N_A) = nR$ จะได้สมการอุดมคติ',
        latex: 'PV = \\frac{2}{3}N\\left(\\frac{1}{2}m\\overline{v^2}\\right) = Nk_BT = nRT',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'สมมติแก๊สเป็นจุดไร้มวลปริมาตร = 0 และไม่มีแรงดึงดูดระหว่างโมเลกุล (ความดันต่ำ–อุณหภูมิสูง)',
        examTrap: 'ใช้ $R = 8.314$ คู่กับ cm³ หรือ kPa โดยไม่แปลงเป็น m³ ($\\div 10^6$) และ Pa ($\\times 1000$) ทำให้คำตอบผิดไป $10^3$–$10^6$ เท่า!',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-chem-hess-bond',
    nodeId: 'chem-sub-calorimetry',
    subject: 'chemistry',
    title: 'Hess’s Law Cycles (Formation, Combustion & Bond Enthalpy)',
    latex: '\\Delta H^\\circ_{\\text{rxn}} = \\sum \\Delta H^\\circ_f(\\text{prod}) - \\sum \\Delta H^\\circ_f(\\text{react}) \\approx \\sum BE_{\\text{broken}} - \\sum BE_{\\text{formed}}',
    variables: [
      { symbol: '\\Delta H^\\circ_{\\text{rxn}}', name: 'เอนทัลปีมาตรฐานของปฏิกิริยา', unit: 'kJ mol⁻¹' },
      { symbol: '\\Delta H^\\circ_f', name: 'เอนทัลปีมาตรฐานของการเกิดสารจากธาตุ', unit: 'kJ mol⁻¹' },
      { symbol: 'BE', name: 'พลังงานพันธะเฉลี่ย (ในสถานะแก๊ส)', unit: 'kJ mol⁻¹' },
    ],
    derivationSteps: [
      {
        step: 'เอนทัลปี $H$ เป็น State Function ไม่ขึ้นกับเส้นทาง: เมื่อเดินผ่านวัฏจักรปิดผลรวม $\\Delta H$ รอบลูปต้องเท่ากับ $0$',
      },
      {
        step: 'หากลูกศรชี้ “เข้าหา” สารตั้งต้นและผลิตภัณฑ์ (กรณี $\\Delta H^\\circ_f$ จากธาตุ) เส้นทางตรง = ถอยย้อนสารตั้งต้น + เดินไปผลิตภัณฑ์',
        latex: '\\Delta H^\\circ_{\\text{rxn}} = -\\sum \\Delta H^\\circ_f(\\text{react}) + \\sum \\Delta H^\\circ_f(\\text{prod})',
      },
      {
        step: 'หากลูกศรชี้ “ออกจาก” ทั้งสองฝั่ง (กรณีเผาไหม้ $\\Delta H^\\circ_c$ หรือสลายพันธะเป็นอะตอมเดี่ยว BE) จะได้ตั้ง − ผลิตภัณฑ์แทน',
        latex: '\\Delta H^\\circ_{\\text{rxn}} = \\sum \\Delta H^\\circ_c(\\text{react}) - \\sum \\Delta H^\\circ_c(\\text{prod})',
      },
    ],
    conditionsAndTraps: [
      {
        condition: '$\\Delta H^\\circ_f$ ของธาตุในสภาพเสถียรที่สุดที่ 298 K (เช่น $O_2(g), C(\\text{graphite})$) = 0; สูตร BE ใช้กับสถานะแก๊สเท่านั้น',
        examTrap: 'สลับเครื่องหมาย “ผลิตภัณฑ์ − ตั้งต้น” (ใช้กับ Formation) กับ “ตั้งต้น − ผลิตภัณฑ์” (ใช้กับ Combustion และ Bond Enthalpy)',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-chem-arrhenius',
    nodeId: 'chem-sub-arrhenius',
    subject: 'chemistry',
    title: 'Arrhenius Equation & Linear Determination of Ea',
    latex: 'k = A e^{-E_a / RT} \\quad \\Longrightarrow \\quad \\ln k = -\\frac{E_a}{R}\\left(\\frac{1}{T}\\right) + \\ln A',
    variables: [
      { symbol: 'k', name: 'ค่าคงที่อัตราปฏิกิริยา', unit: 'ขึ้นกับอันดับ' },
      { symbol: 'A', name: 'ตัวประกอบความถี่และทิศทางการชน', unit: 'เดียวกับ k' },
      { symbol: 'E_a', name: 'พลังงานกระตุ้นของปฏิกิริยา', unit: 'J mol⁻¹' },
      { symbol: 'R,\\;T', name: '8.314 และอุณหภูมิสัมบูรณ์', unit: 'J mol⁻¹ K⁻¹ , K' },
    ],
    derivationSteps: [
      {
        step: 'จากทฤษฎีการชน โอกาสที่โมเลกุลมีพลังงานจลน์เกินด่าน $E_a$ ตามการแจกแจง Maxwell–Boltzmann แปรผันตาม $e^{-E_a/RT}$',
      },
      {
        step: 'ใส่ลอการิทึมฐานธรรมชาติ ($\\ln$) ทั้งสองข้างของ $k = Ae^{-E_a/RT}$ เพื่อแยกเลขชี้กำลังลงมาเป็นสมการเส้นตรง $y = mx + c$',
        latex: '\\ln k = \\ln A + \\ln\\left(e^{-E_a/RT}\\right) = -\\frac{E_a}{R}\\left(\\frac{1}{T}\\right) + \\ln A',
      },
      {
        step: 'เมื่อเปรียบเทียบ 2 อุณหภูมิ $T_1, T_2$ ค่า $\\ln A$ หักล้างกันได้สมการสองจุด',
        latex: '\\ln\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)',
      },
    ],
    conditionsAndTraps: [
      {
        condition: '$T$ ต้องเป็นเคลวิน (K) และ $E_a$ ต้องใช้หน่วย J mol⁻¹ เมื่อจับคู่กับ $R = 8.314$',
        examTrap: 'ใช้ $E_a$ ในหน่วย kJ mol⁻¹ แทนตรงๆ โดยไม่คูณ 1000 หรือพล็อตกราฟกับ $T$ แทน $1/T$!',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-chem-kc-kp',
    nodeId: 'chem-sub-equilibrium',
    subject: 'chemistry',
    title: 'Equilibrium Constant Kc & Relation to Kp',
    latex: 'K_c = \\frac{k_f}{k_r} = \\frac{[C]^c[D]^d}{[A]^a[B]^b}, \\qquad K_p = K_c (RT)^{\\Delta n}',
    variables: [
      { symbol: 'K_c,\\;K_p', name: 'ค่าคงที่สมดุลจากความเข้มข้น และจากความดันย่อย', unit: 'ตาม (mol dm⁻³)^Δn' },
      { symbol: 'k_f,\\;k_r', name: 'ค่าคงที่อัตราปฏิกิริยาไปหน้าและย้อนกลับ', unit: 'ขึ้นกับอันดับ' },
      { symbol: '\\Delta n', name: 'ผลต่างโมลแก๊ส $\\sum n_{\\text{gas,prod}} - \\sum n_{\\text{gas,react}}$', unit: 'mol' },
    ],
    derivationSteps: [
      {
        step: 'ที่สมดุลพลวัต อัตราไปหน้า $r_f = k_f[A]^a[B]^b$ เท่ากับอัตราย้อนกลับ $r_r = k_r[C]^c[D]^d$ จึงย้ายข้างได้ $K_c = k_f/k_r$',
      },
      {
        step: 'จากแก๊สอุดมคติความดันย่อย $P_i = \\frac{n_i}{V}RT = [i]RT$ แทนลงใน $K_p = \\frac{P_C^c P_D^d}{P_A^a P_B^b}$',
        latex: 'K_p = \\frac{[C]^c[D]^d}{[A]^a[B]^b}(RT)^{(c+d)-(a+b)} = K_c(RT)^{\\Delta n}',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'ใช้เฉพาะแก๊ส (g) และสารละลาย (aq) สำหรับ $K_c$; ใช้เฉพาะแก๊ส (g) สำหรับ $K_p$ และ $\\Delta n$ (ห้ามใส่ของแข็ง/ของเหลวบริสุทธิ์)',
        examTrap: 'ใช้ $R = 0.0821\\text{ L·atm/(mol·K)}$ เมื่อความดันเป็น atm แต่ใช้ $8.314$ เมื่อหน่วยความเข้มข้น/ความดันเป็น SI!',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-chem-ph-ka',
    nodeId: 'chem-sub-acid-base',
    subject: 'chemistry',
    title: 'Weak Acid Dissociation & Buffer (Henderson–Hasselbalch)',
    latex: 'K_a = \\frac{[\\text{H}^+][\\text{A}^-]}{[\\text{HA}]} \\implies [\\text{H}^+] \\approx \\sqrt{K_a C_a}, \\qquad \\text{pH} = \\text{p}K_a + \\log_{10}\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right)',
    variables: [
      { symbol: 'K_a', name: 'ค่าคงที่การแตกตัวของกรดอ่อน', unit: 'mol dm⁻³' },
      { symbol: 'C_a', name: 'ความเข้มข้นตั้งต้นของกรดอ่อน', unit: 'mol dm⁻³' },
      { symbol: '[\\text{A}^-]/[\\text{HA}]', name: 'อัตราส่วนโมลหรือความเข้มข้นคู่เบสต่อกรดในบัฟเฟอร์', unit: 'ไร้หน่วย' },
    ],
    derivationSteps: [
      {
        step: 'ตั้งสมดุล $\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-$ ได้ $K_a = \\frac{x^2}{C_a - x}$; ถ้าแตกตัว $< 5\\%$ ประมาณ $C_a - x \\approx C_a$ ได้ $[\\text{H}^+] = \\sqrt{K_a C_a}$',
      },
      {
        step: 'สำหรับบัฟเฟอร์ที่มีทั้ง HA และ $\\text{A}^-$ ย้ายข้างสมการ $K_a$ หา $[\\text{H}^+]$ แล้วใส่ $-\\log_{10}$ ทั้งสองข้าง',
        latex: '-\\log[\\text{H}^+] = -\\log K_a - \\log\\left(\\frac{[\\text{HA}]}{[\\text{A}^-]}\\right) = \\text{p}K_a + \\log\\left(\\frac{[\\text{A}^-]}{[\\text{HA}]}\\right)',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'สูตร $\\sqrt{K_a C_a}$ ใช้ได้เมื่อกรดแตกตัวน้อยกว่า 5% ($C_a / K_a > 400$); บัฟเฟอร์ใช้ได้ผลดีช่วง $\\text{pH} = \\text{p}K_a \\pm 1$',
        examTrap: 'ใช้ $[\\text{H}^+] = \\sqrt{K_a C_a}$ กับกรดที่เจือจางมากเกินไปหรือ $K_a$ ค่อนข้างสูง ($\text{pH}$ ไม่ตรง ต้องแก้สมการกำลังสอง $x^2 + K_a x - K_a C_a = 0$)',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-chem-ecell-nernst',
    nodeId: 'chem-sub-electrochem',
    subject: 'chemistry',
    title: 'Cell Potential, Gibbs Free Energy & Nernst Equation',
    latex: 'E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}, \\qquad E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{RT}{nF}\\ln Q',
    variables: [
      { symbol: 'E^\\circ_{\\text{cell}}', name: 'แรงเคลื่อนไฟฟ้ามาตรฐานที่ 298 K, 1 M, 1 bar', unit: 'V (J C⁻¹)' },
      { symbol: 'n', name: 'จำนวนโมลอิเล็กตรอนที่ถ่ายโอนในสมการดุล', unit: 'mol e⁻' },
      { symbol: 'F', name: 'ค่าคงที่ฟาราเดย์ ($96,485$)', unit: 'C mol⁻¹' },
      { symbol: 'Q', name: 'ผลหารปฏิกิริยา $[\\text{Ox/Prod}] / [\\text{Red/React}]$', unit: 'ตามสมการ' },
    ],
    derivationSteps: [
      {
        step: 'งานไฟฟ้าสูงสุดที่เซลล์ทำได้คือ $W = Q_{\\text{charge}} \\cdot E = nFE$ ซึ่งเท่ากับพลังงานอิสระกิบส์ที่ลดลง: $\\Delta G = -nFE$',
      },
      {
        step: 'แทนลงในสมการอุณหพลศาสตร์ $\\Delta G = \\Delta G^\\circ + RT\\ln Q$ จะได้ $-nFE = -nFE^\\circ + RT\\ln Q$',
        latex: 'E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{RT}{nF}\\ln Q \\approx E^\\circ_{\\text{cell}} - \\frac{0.0592}{n}\\log_{10} Q \\;\\text{(ที่ 298 K)}',
      },
    ],
    conditionsAndTraps: [
      {
        condition: '$E^\\circ_{\\text{cell}} > 0 \\iff \\Delta G^\\circ < 0$ (เกิดได้เองทางอุณหพลศาสตร์ แต่อาจช้าหาก $E_a$ สูง)',
        examTrap: 'นำเลขดุลสมการไปคูณค่า $E^\\circ$! ศักย์ไฟฟ้ามีหน่วยเป็น J ต่อ 1 C (Intensive Property) ห้ามคูณเด็ดขาด',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-chem-faraday',
    nodeId: 'chem-sub-electrochem',
    subject: 'chemistry',
    title: 'Faraday’s Laws of Electrolysis',
    latex: 'Q = I \\cdot t = n_{e^-} \\cdot F \\quad \\Longrightarrow \\quad m = \\frac{M \\cdot I \\cdot t}{z \\cdot F}',
    variables: [
      { symbol: 'Q', name: 'ปริมาณประจุไฟฟ้าที่ผ่านเซลล์', unit: 'C (A·s)' },
      { symbol: 'I,\\;t', name: 'กระแสไฟฟ้าคงที่ และเวลาที่ใช้', unit: 'A , s' },
      { symbol: 'z', name: 'จำนวนโมล e⁻ ต่อ 1 โมลสาร (เช่น $\\text{Cu}^{2+}$ มี $z=2$)', unit: 'ไร้หน่วย' },
      { symbol: 'M', name: 'มวลโมลาร์ของสารที่ขั้ว', unit: 'g mol⁻¹' },
    ],
    derivationSteps: [
      {
        step: 'นิยามกระแสไฟฟ้าคืออัตราไหลของประจุ $I = Q/t \\implies Q = I t$',
      },
      {
        step: 'ประจุของอิเล็กตรอน 1 โมลคือ $F = e N_A \\approx 96,485\\text{ C mol}^{-1}$ ดังนั้น $n_{e^-} = Q / F$',
        latex: 'n_{\\text{product}} = \\frac{n_{e^-}}{z} = \\frac{It}{zF} \\implies m = M \\cdot n_{\\text{product}} = \\frac{MIt}{zF}',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'กระแสไฟฟ้า $I$ คงที่และ 100% Current Efficiency; เวลา $t$ ต้องเป็นวินาที',
        examTrap: 'ลืมแปลงเวลาจากนาที/ชั่วโมงเป็นวินาที หรือใช้ $z = 1$ กับแก๊ส $O_2$ ($2H_2O \\to O_2 + 4H^+ + 4e^-$ ต้องใช้ $z = 4$!)',
      },
    ],
    createdAt: NOW,
  },
];

export const CHEM_CURRICULUM_VISUALS: Record<string, VisualAid[]> = {
  'chem-ch-atom-bond': [
    {
      id: 'vis-chem-ch-atom-bond',
      nodeId: 'chem-ch-atom-bond',
      sectionKey: 'overview',
      title: 'Periodic Zeff Trends & VSEPR Electron Repulsion',
      caption: 'What to look for: แรงดึงดูดสุทธิ Zeff เพิ่มตามคาบทำให้อะตอมเล็กลง-IE สูงขึ้น และคู่โดดเดี่ยว (Lone pair) ผลักมุมพันธะให้แคบลงจาก 109.5° → 107° → 104.5°',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-atom-vsepr',
      attribution: 'Synapse Diagram Engine • Atomic & Molecular Structure',
      pinned: true,
      queryUsed: 'zeff periodic trends vsepr geometry',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'chem-sub-atom-periodic': [
    {
      id: 'vis-chem-atom',
      nodeId: 'chem-sub-atom-periodic',
      sectionKey: 'overview',
      title: 'Zeff Shielding & Periodic Ionization Trends',
      caption: 'What to look for: ในคาบเดียวกันโปรตอนเพิ่มแต่เปลือก e⁻ เท่าเดิม ⇒ Zeff สูงขึ้นจึงดึง e⁻ เข้ามาใกล้และค่า IE พุ่งขึ้น',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-atom-vsepr',
      attribution: 'Synapse Diagram Engine • Quantum & Periodic Trends',
      pinned: true,
      queryUsed: 'effective nuclear charge ionization trend',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'chem-sub-bonding': [
    {
      id: 'vis-chem-bonding',
      nodeId: 'chem-sub-bonding',
      sectionKey: 'overview',
      title: 'VSEPR Lone Pair Repulsion & Bond Angles',
      caption: 'What to look for: Lone pair กว้างกว่าจึงกดมุมพันธะลงจาก 109.5° (CH₄) → 107° (NH₃) → 104.5° (H₂O)',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-atom-vsepr',
      attribution: 'Synapse Diagram Engine • Chemical Bonding',
      pinned: true,
      queryUsed: 'vsepr tetrahedral trigonal pyramidal bent',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'chem-sub-stoich-gas': [
    {
      id: 'vis-chem-stoich-gas',
      nodeId: 'chem-sub-stoich-gas',
      sectionKey: 'formula',
      title: 'Kinetic Wall Collision Proof (PV = nRT)',
      caption: 'What to look for: โมเลกุลชนผนัง 2mvx หารด้วยเวลาชนซ้ำ 2L/vx แล้วรวมทุกทิศทางได้ PV = 1/3 Nmv̄² = nRT',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-gas-equil',
      attribution: 'Synapse Diagram Engine • Kinetic Gas Derivation',
      pinned: true,
      queryUsed: 'ideal gas kinetic theory wall collision',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'chem-ch-energetics': [
    {
      id: 'vis-chem-ch-energetics',
      nodeId: 'chem-ch-energetics',
      sectionKey: 'overview',
      title: 'Reaction Enthalpy & Activation Energy Profile',
      caption: 'What to look for: ΔH วัดเฉพาะผลต่างระดับเริ่ม-จบ (Hess State Function) ไม่ขึ้นกับเส้นทาง',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-enthalpy',
      attribution: 'Synapse Diagram Engine • Energetics',
      pinned: true,
      queryUsed: 'reaction enthalpy energy profile',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'chem-sub-equilibrium': [
    {
      id: 'vis-chem-equil',
      nodeId: 'chem-sub-equilibrium',
      sectionKey: 'process',
      title: 'Dynamic Equilibrium Rate Balance (Kc = kf / kr)',
      caption: 'What to look for: เมื่อ rf = rr อัตราส่วนความเข้มข้นคงที่เท่ากับ kf/kr โดยอุณหภูมิเท่านั้นที่เปลี่ยน K ได้',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-gas-equil',
      attribution: 'Synapse Diagram Engine • Chemical Equilibrium',
      pinned: true,
      queryUsed: 'dynamic equilibrium forward reverse rate curve',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'chem-ch-kinetics': [
    {
      id: 'vis-chem-ch-kinetics',
      nodeId: 'chem-ch-kinetics',
      sectionKey: 'overview',
      title: 'Maxwell-Boltzmann Curve & Activation Barrier',
      caption: 'What to look for: พื้นที่ใต้กราฟที่เกินเส้น Ea คือสัดส่วนการชนที่เกิดปฏิกิริยาได้จริง',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-boltzmann',
      attribution: 'Synapse Diagram Engine • Chemical Kinetics',
      pinned: true,
      queryUsed: 'maxwell boltzmann distribution activation energy',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'chem-sub-arrhenius': [
    {
      id: 'vis-chem-arrhenius',
      nodeId: 'chem-sub-arrhenius',
      sectionKey: 'formula',
      title: 'Boltzmann Tail Area, Temperature Shift & Catalysis',
      caption: 'What to look for: การเพิ่ม T ยืดหางกราฟขวา ส่วน Catalyst ลดเกณฑ์ Ea จึงเพิ่มจำนวนอนุภาคที่ข้ามด่านได้ทันที',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-boltzmann',
      attribution: 'Synapse Diagram Engine • Arrhenius & Catalysis',
      pinned: true,
      queryUsed: 'arrhenius equation maxwell boltzmann catalyst',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'chem-ch-acid-electro': [
    {
      id: 'vis-chem-ch-ae',
      nodeId: 'chem-ch-acid-electro',
      sectionKey: 'overview',
      title: 'Buffer Titration & Galvanic Cell Electron Flow',
      caption: 'What to look for: การถ่ายโอน H⁺ ในระบบบัฟเฟอร์เทียบคู่กับการถ่ายโอน e⁻ จาก Anode → Cathode',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-acid-electro',
      attribution: 'Synapse Diagram Engine • Acids & Electrochemistry',
      pinned: true,
      queryUsed: 'acid base buffer galvanic cell',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'chem-sub-acid-base': [
    {
      id: 'vis-chem-acid-base',
      nodeId: 'chem-sub-acid-base',
      sectionKey: 'formula',
      title: 'Weak Acid Titration & Half-Equivalence Buffer Region',
      caption: 'What to look for: ที่ V = ½Veq ได้ [HA] = [A⁻] ⇒ pH = pKa และจุดสมมูลกรดอ่อน-เบสแก่มี pH > 7',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-acid-electro',
      attribution: 'Synapse Diagram Engine • Acid–Base Equilibria',
      pinned: true,
      queryUsed: 'weak acid titration buffer half equivalence',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'chem-sub-electrochem': [
    {
      id: 'vis-chem-electrochem',
      nodeId: 'chem-sub-electrochem',
      sectionKey: 'process',
      title: 'Galvanic Cell Anode/Cathode & Salt Bridge Circuit',
      caption: 'What to look for: e⁻ วิ่งตามสายไฟจาก Anode (Oxidation) → Cathode (Reduction) ขณะที่ไอออนในสะพานเกลือปิดวงจร',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-acid-electro',
      attribution: 'Synapse Diagram Engine • Electrochemistry',
      pinned: true,
      queryUsed: 'galvanic cell anode cathode salt bridge',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'chem-ch-organic': [
    {
      id: 'vis-chem-ch-organic',
      nodeId: 'chem-ch-organic',
      sectionKey: 'overview',
      title: 'Organic Functional Polarity, Cis/Trans & Carbocation Mechanism',
      caption: 'What to look for: ดูลูกศรโค้งที่อิเล็กตรอน Nucleophile วิ่งเข้าศูนย์ δ⁺ และเสถียรภาพ 2° > 1° Carbocation',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-organic-isomers',
      attribution: 'Synapse Diagram Engine • Organic Overview',
      pinned: true,
      queryUsed: 'organic functional groups markovnikov cis trans',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'chem-sub-organic': [
    {
      id: 'vis-chem-organic',
      nodeId: 'chem-sub-organic',
      sectionKey: 'process',
      title: 'Cis/Trans Geometry & Markovnikov Electrophilic Addition',
      caption: 'What to look for: พันธะ π ห้ามการหมุนจึงเกิด Cis/Trans และการเติม H⁺ เลือกสร้าง 2°/3° Carbocation ที่เสถียรกว่า',
      sourceType: 'svg_generated',
      svgPresetId: 'chem-organic-isomers',
      attribution: 'Synapse Diagram Engine • Organic Mechanisms',
      pinned: true,
      queryUsed: 'alkene markovnikov carbocation cis trans',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
};
