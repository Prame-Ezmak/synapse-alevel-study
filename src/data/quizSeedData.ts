import type { PracticeQuestion } from '../types/study';

export const CURATED_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  // ==================== BIOLOGY (8 questions) ====================
  {
    id: 'qz-bio-xylem-1',
    nodeId: 'bio-sub-xylem',
    subject: 'biology',
    trapTag: 'Casparian Strip Trap',
    prompt:
      'ที่ชั้น Endodermis ของรากพืช โครงสร้าง Casparian strip ที่เคลือบ Suberin ทำหน้าที่สำคัญข้อใดต่อการดูดซึมแร่ธาตุ?',
    choices: [
      'เร่งให้แร่ธาตุไหลผ่าน Apoplast เข้าสู่ Xylem เร็วขึ้น',
      'ปิดกั้นเส้นทาง Apoplast เพื่อบังคับให้น้ำและไอออนผ่านเยื่อหุ้มเซลล์แบบ Symplast',
      'เปลี่ยนท่อ Xylem ให้มีชีวิตและลำเลียงซูโครสแบบสองทิศทาง',
      'สลายไฮโดรเจนบอนด์ของน้ำเพื่อลดแรงดึงจากการคายน้ำ',
    ],
    correctIndex: 1,
    explanation:
      'แถบ Suberin กันน้ำในผนังเซลล์ Endodermis ทำให้ Apoplast ถูกบล็อก น้ำและแร่ธาตุจึงต้องผ่าน Plasma membrane เข้าสู่ Symplast เพื่อให้โปรตีนพาเลือกลำเลียงและกันเชื้อโรคก่อนเข้าสู่ Stele',
    sourceType: 'curated',
  },
  {
    id: 'qz-bio-biochem-1',
    nodeId: 'bio-sub-biomolecules',
    subject: 'biology',
    trapTag: 'Reducing vs Non-reducing Sugar',
    prompt:
      'น้ำตาลคู่ (Disaccharide) ชนิดใดไม่เกิดตะกอนสีส้มแดงเมื่อต้มกับสารละลาย Benedict โดยตรง จนกว่าจะต้มกับกรดเจือจาง (Acid Hydrolysis) เสียก่อน?',
    choices: ['Maltose', 'Lactose', 'Sucrose', 'Cellobiose'],
    correctIndex: 2,
    explanation:
      'Sucrose (Glucose + Fructose) ใช้หมู่ฟังก์ชันรีดิวซ์ทั้งคู่ (C1 ของ Glucose และ C2 ของ Fructose) สร้างพันธะ $\\alpha$-1,2-glycosidic หมดแล้ว จึงเป็น Non-reducing sugar ต้องไฮโดรไลซ์ด้วย HCl แล้วทำให้เป็นกลางก่อนตรวจ Benedict',
    sourceType: 'curated',
  },
  {
    id: 'qz-bio-calvin-1',
    nodeId: 'bio-sub-calvin-c4cam',
    subject: 'biology',
    trapTag: 'C3 vs C4 vs CAM',
    prompt:
      'ข้อใดเปรียบเทียบกลไกลด Photorespiration ระหว่างพืช $C_4$ และพืช CAM ได้ถูกต้องที่สุด?',
    choices: [
      'พืช $C_4$ แยกตรึงคาร์บอนตามเวลา (กลางคืน/กลางวัน) ส่วน CAM แยกตามตำแหน่งเซลล์',
      'พืช $C_4$ แยกตามตำแหน่ง (Mesophyll PEPcase $\\to$ Bundle Sheath Calvin) ส่วน CAM แยกตามเวลา',
      'ทั้งพืช $C_4$ และ CAM ไม่ใช้เอนไซม์ RuBisCO ในวัฏจักรคัลวินเลย',
      'พืช $C_4$ เปิดปากใบเฉพาะกลางคืนเพื่อสะสม Malate ใน Vacuole',
    ],
    correctIndex: 1,
    explanation:
      'จำแม่น: $C_4$ แยก **สถานที่ (Spatial)** ตรึงเบื้องต้นด้วย PEPcase ใน Mesophyll แล้วส่งเข้า Bundle Sheath; ส่วน CAM แยก **เวลา (Temporal)** เปิดปากใบตรึงกลางคืนแล้วปิดปากใบทำ Calvin ตอนกลางวัน',
    sourceType: 'curated',
  },
  {
    id: 'qz-bio-bohr-1',
    nodeId: 'bio-sub-digestion-circ-resp',
    subject: 'biology',
    trapTag: 'Bohr Shift',
    prompt:
      'เมื่อออกกำลังกายหนัก กล้ามเนื้อปล่อย $CO_2$ มากขึ้นทำให้ค่า $pH$ ในเลือดบริเวณนั้นลดลง เส้นกราฟ Oxygen-Hemoglobin Dissociation จะเกิดผลอย่างไร?',
    choices: [
      'เลื่อนไปทางซ้าย ทำให้ Hemoglobin จับกับ $O_2$ แน่นขึ้น',
      'เลื่อนไปทางขวา (Bohr effect) ทำให้ Hemoglobin ปล่อย $O_2$ ให้เนื้อเยื่อมากขึ้น',
      'ไม่เลื่อนตำแหน่ง เพราะความอิ่มตัวขึ้นอยู่กับความดัน $O_2$ เท่านั้น',
      'เปลี่ยนรูปจาก Sigmoid เป็นเส้นตรงทันที',
    ],
    correctIndex: 1,
    explanation:
      'ค่า $pH$ ต่ำลง ($H^+$ สูงจากกรดคาร์บอนิก) ทำให้โครงสร้าง Hemoglobin คลายตัวและลด Affinity ต่อ $O_2$ กราฟจึง **เลื่อนขวา (Bohr shift)** ช่วยปลดปล่อย $O_2$ ส่งให้กล้ามเนื้อที่ใช้งานหนักได้มากขึ้น',
    sourceType: 'curated',
  },
  {
    id: 'qz-bio-nephron-1',
    nodeId: 'bio-sub-immune-excretion',
    subject: 'biology',
    trapTag: 'Nephron & ADH',
    prompt:
      'ฮอร์โมน ADH (Antidiuretic Hormone) ออกฤทธิ์เพิ่มการดูดน้ำกลับโดยตรงที่ตำแหน่งใดของหน่วยไต (Nephron)?',
    choices: [
      'เพิ่มแรงดันกรองที่ Glomerulus',
      'กระตุ้นการแทรกช่อง Aquaporin ที่ท่อรวม (Collecting Duct) และ DCT ส่วนปลาย',
      'ปั๊มกลูโคสกลับทั้งหมดที่ Proximal Convoluted Tubule',
      'ปิดกั้นการดูดกลับ $Na^+$ และ $Cl^-$ ที่ Ascending Loop of Henle',
    ],
    correctIndex: 1,
    explanation:
      'Loop of Henle ขาขึ้นปั๊ม $NaCl$ ออกไปสร้างความเข้มข้นสูงในชั้น Medulla ไว้ก่อน แล้ว ADH จึงสั่งเพิ่มช่อง Aquaporin-2 ที่Collecting Duct เพื่อดูดน้ำกลับแบบ Osmosis ทำให้ปัสสาวะเข้มข้นขึ้น',
    sourceType: 'curated',
  },
  {
    id: 'qz-bio-neuron-1',
    nodeId: 'bio-sub-nervous-endocrine',
    subject: 'biology',
    trapTag: 'Action Potential',
    prompt:
      'ช่วง Depolarization ของ Action Potential ที่ทำให้ศักย์เยื่อหุ้มเซลล์ประสาทพุ่งจาก $-55\\text{ mV}$ ไปถึง $+30\\text{ mV}$ เกิดจากเหตุการณ์ใดเป็นหลัก?',
    choices: [
      'ช่อง $\\text{Na}^+$ แบบ Voltage-gated เปิดให้นาโซเดียมไอออนไหลเข้าเซลล์อย่างรวดเร็ว',
      'ช่อง $\\text{K}^+$ แบบ Voltage-gated เปิดให้โพแทสเซียมไหลเข้าเซลล์',
      'ปั๊ม $\\text{Na}^+/\\text{K}^+$ หยุดทำงานถาวร',
      'แคลเซียมไอออน ($\\text{Ca}^{2+}$) ไหลออกจาก Axon terminal',
    ],
    correctIndex: 0,
    explanation:
      'เมื่อถึง Threshold ($-55\\text{ mV}$) ช่อง $\\text{Na}^+$ เปิดพรวดพราด เกิด $\\text{Na}^+$ influx จึงเกิด Depolarization สู่ $+30\\text{ mV}$ ก่อนที่ช่อง $\\text{Na}^+$ จะปิดและช่อง $\\text{K}^+$ เปิดเพื่อ Repolarization',
    sourceType: 'curated',
  },
  {
    id: 'qz-bio-muscle-1',
    nodeId: 'bio-sub-muscle-repro',
    subject: 'biology',
    trapTag: 'Sarcomere Contraction',
    prompt:
      'ตามทฤษฎี Sliding Filament ขณะกล้ามเนื้อลายหดตัวสั้นลง แถบใดใน Sarcomere ที่มี **ความยาวเท่าเดิมไม่เปลี่ยนแปลง**?',
    choices: [
      'I-band และ H-zone',
      'A-band (ความยาวของเส้นใยหนา Myosin)',
      'ระยะระหว่าง Z-line ถึง Z-line',
      'ช่องว่างระหว่าง Myosin หัวกลมกับ Actin',
    ],
    correctIndex: 1,
    explanation:
      'เมื่อกล้ามเนื้อหดตัว เส้นใย Actin ไถลเข้าหากันทำให้ **Z-line ชิดเข้า, I-band และ H-zone แคบลง** แต่ความยาวของเส้นใยหนา Myosin (**A-band**) ไม่หดสั้นลงจึงคงเดิมเสมอ!',
    sourceType: 'curated',
  },
  {
    id: 'qz-bio-genetics-1',
    nodeId: 'bio-sub-genetics',
    subject: 'biology',
    trapTag: 'Hardy-Weinberg Trap',
    prompt:
      'ในประชากรที่อยู่ในสมดุล Hardy–Weinberg พบผู้มีลักษณะด้อย (Recessive phenotype, $aa$) ร้อยละ $16\\%$ จงหาสัดส่วนของประชากรที่เป็น **พาหะ (Heterozygote, $Aa$)**?',
    choices: ['16%', '36%', '48%', '64%'],
    correctIndex: 2,
    explanation:
      'เริ่มจาก $q^2 = 0.16 \\implies q = \\sqrt{0.16} = 0.4$ (กับดัก: ห้ามเอา $0.16$ มาใช้เป็น $q$ ตรงๆ!) ดังนั้น $p = 1 - 0.4 = 0.6$ จะได้สัดส่วน Heterozygote $= 2pq = 2(0.6)(0.4) = 0.48 = 48\\%$',
    sourceType: 'curated',
  },

  // ==================== CHEMISTRY (9 questions) ====================
  {
    id: 'qz-chem-atom-1',
    nodeId: 'chem-sub-atom-periodic',
    subject: 'chemistry',
    trapTag: 'Transition Ion & IE1 Exception',
    prompt:
      'ข้อใดเรียงลำดับพลังงานไอออไนเซชันลำดับที่ 1 ($IE_1$) และการเสียอิเล็กตรอนของธาตุ $\\text{Fe}$ ($Z=26$) เป็น $\\text{Fe}^{2+}$ ได้ถูกต้อง?',
    choices: [
      '$IE_1$: $\\text{N} < \\text{O}$ และ $\\text{Fe}^{2+}$ ดึง $e^-$ ออกจาก $3d^6$ ก่อน',
      '$IE_1$: $\\text{N} > \\text{O}$ (เพราะ $2p^3$ Half-filled เสถียร) และ $\\text{Fe}^{2+}$ ดึง $e^-$ ออกจาก $4s^2$ ก่อนเหลือ $3d^6$',
      '$IE_1$: $\\text{Be} < \\text{B}$ และ $\\text{Fe}^{2+}$ ดึง $4s^1$ กับ $3d^1$',
      '$IE_1$: เพิ่มขึ้นเป็นเส้นตรงข้ามคาบไม่มีข้อยกเว้น',
    ],
    correctIndex: 1,
    explanation:
      'ในคาบเดียวกัน $IE_1$ ของ $\\text{N} (2p^3) > \\text{O} (2p^4)$ เพราะ $2p^4$ มีคู่ $e^-$ ผลักกันในห้องเดียวกัน; และเมื่อเป็นไอออนโลหะทรานซิชันต้องดึงอิเล็กตรอนชั้นนอกสุด $4s$ ออกก่อน $3d$ เสมอ',
    sourceType: 'curated',
  },
  {
    id: 'qz-chem-bond-1',
    nodeId: 'chem-sub-bonding',
    subject: 'chemistry',
    trapTag: 'VSEPR Lone Pair Angle',
    prompt:
      'เหตุใดมุมพันธะของ $\\text{CH}_4$ ($109.5^\\circ$), $\\text{NH}_3$ ($107^\\circ$) และ $\\text{H}_2\\text{O}$ ($104.5^\\circ$) จึงค่อยๆ แคบลงทั้งที่มี 4 กลุ่มอิเล็กตรอน ($sp^3$) เท่ากัน?',
    choices: [
      'ขนาดอะตอมกลาง $\\text{O}$ ใหญ่กว่า $\\text{C}$ มากจึงกางออกได้น้อย',
      'อิเล็กตรอนคู่โดดเดี่ยว (Lone pair) บวมกว้างใกล้นิวเคลียสเดียว จึงมีแรงผลักมากกว่า Bonding pair (LP–LP > LP–BP > BP–BP)',
      'พันธะ $\\text{O–H}$ เป็นพันธะ $\\pi$ ที่แข็งและตึงกว่าพันธะ $\\sigma$',
      'ความสามารถเกิด H-bond ดึงอะตอม H เข้าหากันภายในโมเลกุลเดียวกัน',
    ],
    correctIndex: 1,
    explanation:
      'Bonding pair ถูกนิวเคลียส 2 ตัวดึงให้เรียวยาว ส่วน Lone pair อยู่ใต้แรงดึงนิวเคลียสเดียวจึงแผ่ออกกว้างใกล้อะตอมกลาง กดมุมพันธะให้หุบลงทีละ ~2.5° ต่อ Lone pair 1 คู่',
    sourceType: 'curated',
  },
  {
    id: 'qz-chem-gas-1',
    nodeId: 'chem-sub-stoich-gas',
    subject: 'chemistry',
    trapTag: 'SI Units in PV = nRT',
    prompt:
      'ต้องการคำนวณจำนวนโมล $n$ ของแก๊สในปริมาตร $2.50\\text{ dm}^3$ ความดัน $100\\text{ kPa}$ ที่ $27\\text{ °C}$ โดยใช้ $R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$ ต้องแทนค่า $P, V, T$ อย่างไร?',
    choices: [
      '$P = 100$, $V = 2.50$, $T = 27$',
      '$P = 100\\,000\\text{ Pa}$, $V = 2.50\\times 10^{-3}\\text{ m}^3$, $T = 300.15\\text{ K}$',
      '$P = 100\\text{ Pa}$, $V = 2500\\text{ m}^3$, $T = 300.15\\text{ K}$',
      '$P = 100\\,000\\text{ Pa}$, $V = 2.50\\text{ m}^3$, $T = 27\\text{ K}$',
    ],
    correctIndex: 1,
    explanation:
      'กับดักสุดคลาสสิกของ $R = 8.314$ ($\\text{Pa}\\cdot\\text{m}^3/(\\text{mol}\\cdot\\text{K})$): ต้องแปลง $\\text{kPa} \\xrightarrow{\\times 1000} \\text{Pa}$, $\\text{dm}^3 \\xrightarrow{\\div 1000} \\text{m}^3$ และ $\\text{°C} \\xrightarrow{+273.15} \\text{K}$ เสมอ!',
    sourceType: 'curated',
  },
  {
    id: 'qz-chem-cal-1',
    nodeId: 'chem-sub-calorimetry',
    subject: 'chemistry',
    trapTag: 'Hess Combustion vs Formation Sign',
    prompt:
      'เมื่อกำหนดค่าเอนทัลปีมาตรฐานของการเผาไหม้ ($\\Delta H^\\circ_c$) ของสารตั้งต้นและผลิตภัณฑ์มาให้ การคำนวณ $\\Delta H^\\circ_{\\text{rxn}}$ ตามกฎของเฮสส์ต้องตั้งอย่างไร?',
    choices: [
      '$\\sum \\Delta H^\\circ_c(\\text{ผลิตภัณฑ์}) - \\sum \\Delta H^\\circ_c(\\text{สารตั้งต้น})$',
      '$\\sum \\Delta H^\\circ_c(\\text{สารตั้งต้น}) - \\sum \\Delta H^\\circ_c(\\text{ผลิตภัณฑ์})$',
      '$\\sum \\Delta H^\\circ_c(\\text{สารตั้งต้น}) + \\sum \\Delta H^\\circ_c(\\text{ผลิตภัณฑ์})$',
      'หารจำนวนโมลทั้งหมดแล้วคูณ $4.18$',
    ],
    correctIndex: 1,
    explanation:
      'จำทิศลูกศร Hess Cycle: สำหรับ $\\Delta H^\\circ_f$ ลูกศรชี้ **เข้าหา** สารจากธาตุ จึงตั้ง (Prod − React) แต่สำหรับ $\\Delta H^\\circ_c$ และ Bond Enthalpy ลูกศรชี้ **ออกจาก** สารสู่ $CO_2/H_2O$ หรืออะตอมเดี่ยว จึงตั้ง **Reactants − Products**!',
    sourceType: 'curated',
  },
  {
    id: 'qz-chem-equil-1',
    nodeId: 'chem-sub-equilibrium',
    subject: 'chemistry',
    trapTag: 'What Changes Kc?',
    prompt:
      'สำหรับปฏิกิริยาแก๊สผันกลับได้ $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ ($\\Delta H < 0$) การกระทำใดทำให้ **ค่าคงที่สมดุล $K_c$ เปลี่ยนแปลง**?',
    choices: [
      'เพิ่มความดันรวมโดยบีบปริมาตรภาชนะลงครึ่งหนึ่ง',
      'เติมแก๊ส $\\text{N}_2$ เพิ่มเข้าไปในระบบที่สมดุล',
      'เติมตัวเร่งปฏิกิริยาเหล็ก (Fe catalyst)',
      'ลดอุณหภูมิ $T$ ของภาชนะปฏิกิริยาลง',
    ],
    correctIndex: 3,
    explanation:
      '$K_c = k_f / k_r$: ความเข้มข้นและความดันเปลี่ยนเฉพาะค่า $Q$ ชั่วคราว ส่วนตัวเร่งลด $E_a$ ทั้งไปหน้าและย้อนกลับเท่ากัน มีเพียง **อุณหภูมิ $T$** เท่านั้นที่เปลี่ยน $k_f/k_r$ และเปลี่ยนค่า $K_c$ ได้!',
    sourceType: 'curated',
  },
  {
    id: 'qz-chem-arrh-1',
    nodeId: 'chem-sub-arrhenius',
    subject: 'chemistry',
    trapTag: 'Arrhenius Linear Plot',
    prompt:
      'จากสมการอาร์เรเนียส $k = A e^{-E_a/RT}$ เมื่อพล็อตกราฟเส้นตรงระหว่าง $\\ln k$ (แกนตั้ง) กับ $\\frac{1}{T}$ (แกนนอน) ความชันของเส้นตรงมีค่าเท่าใด?',
    choices: ['$-E_a$', '$-E_a / R$', '$E_a / (2.303 R)$', '$\\ln A$'],
    correctIndex: 1,
    explanation:
      'ใส่ $\\ln$ สองข้างจะได้ $\\ln k = \\left(-\\frac{E_a}{R}\\right)\\frac{1}{T} + \\ln A$ เทียบ $y = mx + c$ จะได้ความชัน $m = -\\frac{E_a}{R}$ (และอย่าลืมหน่วย J/mol แล้ว $\\div 1000$ เป็น kJ/mol)',
    sourceType: 'curated',
  },
  {
    id: 'qz-chem-acid-1',
    nodeId: 'chem-sub-acid-base',
    subject: 'chemistry',
    trapTag: 'Titration & Half-Equivalence',
    prompt:
      'ในการไทเทรตกรดอ่อน $\\text{CH}_3\\text{COOH}$ ด้วยเบสแก่ $\\text{NaOH}$ ปริมาตรที่จุดสมมูลคือ $25.0\\text{ cm}^3$ ข้อใดกล่าวถูกต้อง ณ ปริมาตรเติม $\\text{NaOH} = 12.5\\text{ cm}^3$?',
    choices: [
      'ได้ค่า $\\text{pH} = 7.0$ พอดีและต้องใช้ Methyl Orange',
      '$[\\text{HA}] = [\\text{A}^-]$ ทำให้ระบบเป็นบัฟเฟอร์สูงสุดและ $\\text{pH} = \\text{p}K_a$',
      'กรดถูกสะเทินหมดแล้ว เหลือเฉพาะ $\\text{OH}^-$ อิสระ',
      'เป็นจุดยุติที่ไม่สามารถต้านทานการเปลี่ยน $\\text{pH}$ ได้อีก',
    ],
    correctIndex: 1,
    explanation:
      'ที่จุดครึ่งสมมูล ($V = \\frac{1}{2}V_{\\text{eq}} = 12.5\\text{ cm}^3$) ครึ่งหนึ่งของ HA ถูกเปลี่ยนเป็น $\\text{A}^-$ พอดี ทำให้ $[\\text{A}^-]/[\\text{HA}] = 1 \\implies \\log(1) = 0 \\implies \\text{pH} = \\text{p}K_a$',
    sourceType: 'curated',
  },
  {
    id: 'qz-chem-ecell-1',
    nodeId: 'chem-sub-electrochem',
    subject: 'chemistry',
    trapTag: 'Do Not Multiply E°',
    prompt:
      'กำหนดครึ่งเซลล์ $\\text{Ag}^+ + e^- \\to \\text{Ag}$ ($E^\\circ = +0.80\\text{ V}$) และ $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$ ($E^\\circ = +0.34\\text{ V}$) สำหรับสมการดุล $\\text{Cu} + 2\\text{Ag}^+ \\to \\text{Cu}^{2+} + 2\\text{Ag}$ ค่า $E^\\circ_{\\text{cell}}$ เป็นเท่าใด?',
    choices: [
      '$2(0.80) - 0.34 = +1.26\\text{ V}$',
      '$0.80 - 0.34 = +0.46\\text{ V}$',
      '$0.34 - 0.80 = -0.46\\text{ V}$',
      '$0.80 + 0.34 = +1.14\\text{ V}$',
    ],
    correctIndex: 1,
    explanation:
      'ศักย์ไฟฟ้า $E^\\circ$ มีหน่วยเป็น J ต่อ 1 คูลอมบ์ (Intensive Property) **ห้ามคูณ 2 ตามสัมประสิทธิ์สมการเด็ดขาด!** คำนวณตรงๆ $E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = 0.80 - 0.34 = +0.46\\text{ V}$',
    sourceType: 'curated',
  },
  {
    id: 'qz-chem-organic-1',
    nodeId: 'chem-sub-organic',
    subject: 'chemistry',
    trapTag: 'Alcohol Oxidation Trap',
    prompt:
      'แอลกอฮอล์ชนิดใด **ไม่เกิดปฏิกิริยาออกซิเดชัน** เมื่อนำไปต้มกรด $\\text{K}_2\\text{Cr}_2\\text{O}_7 / \\text{H}^+$ (สารละลายยังคงสีส้ม)?',
    choices: [
      'Propan-1-ol ($1^\\circ$)',
      'Propan-2-ol ($2^\\circ$)',
      '2-Methylpropan-2-ol ($3^\\circ$)',
      'Ethanol ($1^\\circ$)',
    ],
    correctIndex: 2,
    explanation:
      '2-Methylpropan-2-ol เป็น $3^\\circ$ alcohol คาร์บอนที่เกาะกับหมู่ $-\\text{OH}$ ไม่มีไฮโดรเจน ($\\alpha$-H) เหลือให้ดึงออกเพื่อสร้างพันธะคู่ $\\text{C}=\\text{O}$ จึงไม่ถูกออกซิไดซ์ด้วยไดโครเมต',
    sourceType: 'curated',
  },

  // ==================== PHYSICS (9 questions) ====================
  {
    id: 'qz-phys-inclined-1',
    nodeId: 'phys-sub-inclined',
    subject: 'physics',
    trapTag: 'Normal Reaction Trap',
    prompt:
      'กล่องมวล $m$ ถูกลากขึ้นพื้นเอียงมุม $\\theta$ ด้วยแรงดึง $F$ ที่ทำมุม $\\alpha$ **เฉียงขึ้นเหนือแนวพื้นเอียง** แรงปฏิกิริยาตั้งฉาก $R$ จากพื้นเอียงมีค่าเท่าใด?',
    choices: [
      '$R = mg\\cos\\theta$',
      '$R = mg\\cos\\theta - F\\sin\\alpha$',
      '$R = mg\\cos\\theta + F\\sin\\alpha$',
      '$R = mg\\sin\\theta - F\\cos\\alpha$',
    ],
    correctIndex: 1,
    explanation:
      'อย่าท่องว่า $R = mg\\cos\\theta$ เสมอ! เมื่อแรงดึง $F$ เอียงเฉียงขึ้นจากผิวพื้น องค์ประกอบตั้งฉาก $F\\sin\\alpha$ จะช่วยยกวัตถุขึ้น ทำให้ $R + F\\sin\\alpha = mg\\cos\\theta \\implies R = mg\\cos\\theta - F\\sin\\alpha$',
    sourceType: 'curated',
  },
  {
    id: 'qz-phys-work-1',
    nodeId: 'phys-sub-energy-momentum',
    subject: 'physics',
    trapTag: 'Elastic Collision & Vector Sign',
    prompt:
      'ลูกบอลมวล $0.5\\text{ kg}$ พุ่งเข้าชนกำแพงด้วยความเร็ว $+10\\text{ m/s}$ แล้วสะท้อนกลับทางเดิมด้วยอัตราเร็ว $8\\text{ m/s}$ ขนาดของการดล (Impulse) ที่กำแพงทำต่อลูกบอลเป็นเท่าใด?',
    choices: ['1 N·s', '5 N·s', '9 N·s', '18 N·s'],
    correctIndex: 2,
    explanation:
      'โมเมนตัมเป็นเวกเตอร์! ตั้งทิศเข้าหาเป็น $+$ และสะท้อนกลับเป็น $v = -8\\text{ m/s}$ ดังนั้น $|\\Delta p| = |m(v - u)| = 0.5 \\times |-8 - (+10)| = 0.5 \\times 18 = 9\\text{ N}\\cdot\\text{s}$',
    sourceType: 'curated',
  },
  {
    id: 'qz-phys-shm-1',
    nodeId: 'phys-sub-circular-shm',
    subject: 'physics',
    trapTag: 'Pendulum Mass & Orbit Radius',
    prompt:
      'หากนำลูกตุ้มนาฬิกามวล $m$ ไปเปลี่ยนเป็นลูกตุ้มมวล $4m$ ที่ความยาวเชือก $L$ เท่าเดิม (มุมแกว่งเล็ก $< 8^\\circ$) คาบการแกว่ง $T$ จะเปลี่ยนเป็นอย่างไร?',
    choices: [
      'เพิ่มขึ้นเป็น $4T$',
      'เพิ่มขึ้นเป็น $2T$',
      'ลดลงเหลือ $T/2$',
      'คงเดิมเท่ากับ $T$ ($T = 2\\pi\\sqrt{L/g}$ ไม่ขึ้นกับมวล)',
    ],
    correctIndex: 3,
    explanation:
      'ในสมการ $ma = -mg\\sin\\theta \\approx -mg\\frac{x}{L}$ มวล $m$ ตัดกันทั้งสองข้างพอดี ทำให้คาบ $T = 2\\pi\\sqrt{L/g}$ ไม่ขึ้นกับมวลลูกตุ้ม (แต่สำหรับสปริง $T = 2\\pi\\sqrt{m/k}$ มวลเพิ่ม 4 เท่า คาบเพิ่ม 2 เท่า!)',
    sourceType: 'curated',
  },
  {
    id: 'qz-phys-wave-1',
    nodeId: 'phys-sub-waves-optics',
    subject: 'physics',
    trapTag: 'Closed Pipe Harmonics',
    prompt:
      'ท่อออร์แกนปลายปิด 1 ด้าน ยาว $L$ จะเกิดคลื่นนิ่งเสียงได้เฉพาะความถี่ฮาร์มอนิกใด และความถี่พื้นฐาน $f_1$ เท่ากับเท่าใด?',
    choices: [
      'เกิดทุกฮาร์มอนิก ($n=1,2,3,\\dots$) และ $f_1 = \\frac{v}{2L}$',
      'เกิดเฉพาะฮาร์มอนิกเลขคี่ ($n=1,3,5,\\dots$) และ $f_1 = \\frac{v}{4L}$',
      'เกิดเฉพาะฮาร์มอนิกเลขคู่ ($n=2,4,6,\\dots$) และ $f_1 = \\frac{v}{L}$',
      'เกิดเฉพาะเมื่อท่อปิดทั้ง 2 ด้านเท่านั้น',
    ],
    correctIndex: 1,
    explanation:
      'ท่อปิด 1 ด้านบังคับให้ปลายปิดเป็น Node และปลายเปิดเป็น Antinode ช่องสั้นที่สุดคือ $\\frac{\\lambda_1}{4} = L \\implies \\lambda_1 = 4L \\implies f_1 = \\frac{v}{4L}$ และขั้นถัดไปต้องเพิ่มทีละ $\\frac{\\lambda}{2}$ จึงได้เฉพาะ $\\frac{3v}{4L}, \\frac{5v}{4L}, \\dots$',
    sourceType: 'curated',
  },
  {
    id: 'qz-phys-optics-1',
    nodeId: 'phys-sub-light-lenses',
    subject: 'physics',
    trapTag: 'TIR & Normal Angle',
    prompt:
      'เงื่อนไขใดที่ทำให้แสงเกิด **การสะท้อนกลับหมด (Total Internal Reflection)** ได้?',
    choices: [
      'แสงวิ่งจากอากาศ ($n=1.0$) เข้าน้ำ ($n=1.33$) ด้วยมุมมากกว่ามุมวิกฤต',
      'แสงวิ่งจากตัวกลางดัชนีหักเหสูงไปสู่ตัวกลางดัชนีหักเหต่ำ ($n_1 > n_2$) และมุมตกกระทบเทียบเส้นปกติ $\\theta_1 > \\theta_c$',
      'ใช้แสงความถี่ต่ำกว่าความถี่ขีดเริ่ม',
      'ความยาวโฟกัสเลนส์นูนมีค่าเป็นลบ',
    ],
    correctIndex: 1,
    explanation:
      'ตามกฎสเนลล์ $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ หาก $\\theta_2$ จะแตะ $90^\\circ$ ได้ $\\sin\\theta_c = n_2/n_1$ ต้องน้อยกว่า 1 จึงเกิดได้เฉพาะตอนแสงพุ่งจาก $n_1$ มาก ไป $n_2$ น้อย และวัดมุมเทียบเส้นปกติเท่านั้น!',
    sourceType: 'curated',
  },
  {
    id: 'qz-phys-cap-1',
    nodeId: 'phys-sub-electrostatics',
    subject: 'physics',
    trapTag: 'Capacitor ½QV vs Battery Work',
    prompt:
      'ชาร์จตัวเก็บประจุความจุ $C$ จากแหล่งจ่ายแบตเตอรี่แรงดันคงตัว $V$ จนมีประจุสะสม $Q = CV$ พลังงานที่เก็บได้ในตัวเก็บประจุเทียบกับงานทั้งหมดที่แบตเตอรี่จ่ายออกมาเป็นสัดส่วนเท่าใด?',
    choices: [
      'เก็บได้เท่ากับ $100\\%$ ของงานแบตเตอรี่ ($QV$)',
      'เก็บได้เพียง $50\\%$ ของงานแบตเตอรี่ ($\\frac{1}{2}QV$) อีกครึ่งหนึ่งสูญเสียเป็นความร้อนในวงจร',
      'เก็บได้ $25\\%$ ของงานแบตเตอรี่',
      'ขึ้นอยู่กับขนาดความต้านทานสายไฟ $R$',
    ],
    correctIndex: 1,
    explanation:
      'แบตเตอรี่ดันประจุ $Q$ ที่ศักย์คงตัว $V$ จ่ายงาน $W_{\\text{batt}} = QV$ แต่ตัวเก็บประจุสะสมตามพื้นที่สามเหลี่ยมใต้กราฟ $V$–$Q$ ได้เพียง $U_C = \\frac{1}{2}QV$ อีก $\\frac{1}{2}QV$ หายเป็นความร้อน $I^2R$ แน่นอนเสมอ!',
    sourceType: 'curated',
  },
  {
    id: 'qz-phys-dc-1',
    nodeId: 'phys-sub-circuits',
    subject: 'physics',
    trapTag: 'Internal Resistance r & Bulb Brightness',
    prompt:
      'ต่อหลอดไฟ 1 ดวงกับแบตเตอรี่จริงที่มี $\\varepsilon$ และความต้านทานภายใน $r > 0$ หากนำหลอดไฟดวงที่ 2 มาต่อ **ขนาน** เพิ่มเข้าไป จะเกิดผลใดกับแรงดันขั้วเซลล์ $V$?',
    choices: [
      'ความต้านทานรวมเพิ่มขึ้น กระแสลดลง แรงดันขั้ว $V$ เพิ่มขึ้น',
      'ความต้านทานรวมลดลง กระแสจากแบตเตอรี่เพิ่มขึ้น ทำให้ $Ir$ มากขึ้น และแรงดันขั้ว $V = \\varepsilon - Ir$ ลดลง',
      'แรงดันขั้ว $V$ คงที่เท่ากับ $\\varepsilon$ ตลอดเวลา',
      'ความต้านทานภายใน $r$ หายไปเป็นศูนย์',
    ],
    correctIndex: 1,
    explanation:
      'การต่อขนานเพิ่มทำให้ $R_{\\text{eq}}$ ลดลง $\\implies I = \\frac{\\varepsilon}{R_{\\text{eq}} + r}$ พุ่งสูงขึ้น แรงดันสูญเสียภายใน $Ir$ จึงเพิ่ม ทำให้ $V_{\\text{terminal}} = \\varepsilon - Ir$ ตกลงเล็กน้อย (ไฟดวงแรกรี่ลง)',
    sourceType: 'curated',
  },
  {
    id: 'qz-phys-mag-1',
    nodeId: 'phys-sub-magnetism',
    subject: 'physics',
    trapTag: 'Lorentz Force Does Zero Work',
    prompt:
      'โปรตอนเคลื่อนที่เข้าไปในสนามแม่เหล็กสม่ำเสมอ $\\vec{B}$ ในทิศตั้งฉากกับ $\\vec{B}$ ปริมาณใดของโปรตอนที่ **ไม่เปลี่ยนแปลง** ขณะอยู่ในสนามแม่เหล็ก?',
    choices: [
      'ทิศทางของความเร็ว และทิศทางของแรง',
      'อัตราเร็ว (Speed) และพลังงานจลน์ ($E_k$)',
      'องค์ประกอบความเร็วแกน $x$ และแกน $y$ แยกแกน',
      'ตำแหน่งเทียบจุดศูนย์กลางวงโคจร',
    ],
    correctIndex: 1,
    explanation:
      'แรงแม่เหล็ก Lorentz $\\vec{F} = q(\\vec{v}\\times\\vec{B})$ ตั้งฉากกับ $\\vec{v}$ ตลอดเวลา งานที่แรงทำ $W = \\vec{F}\\cdot\\Delta\\vec{s} = 0$ จึงเปลี่ยนแค่ทิศทางให้วิ่งเป็นวงกลม แต่อัตราเร็วและ $E_k$ คงเดิม 100%!',
    sourceType: 'curated',
  },
  {
    id: 'qz-phys-quant-1',
    nodeId: 'phys-sub-quantum-nuclear',
    subject: 'physics',
    trapTag: 'Photoelectric Intensity Trap',
    prompt:
      'ในการทดลองโฟโตอิเล็กทริกที่ใช้แสงความถี่ $f > f_0$ เมื่อเร่ง **ความเข้มแสง (Intensity) เป็น 2 เท่า** โดยใช้ความถี่เดิม ผลลัพธ์ใดถูกต้อง?',
    choices: [
      'พลังงานจลน์สูงสุด $K_{\\max}$ และศักย์หยุดยั้ง $V_s$ เพิ่มขึ้นเป็น 2 เท่า',
      'กระแสโฟโตอิเล็กตรอนเพิ่มขึ้น แต่ $K_{\\max}$ และ $V_s$ คงเดิม',
      'ความชันของกราฟ $K_{\\max}$ กับ $f$ เพิ่มขึ้นเป็น $2h$',
      'ฟังก์ชันงาน $\\phi$ ของโลหะลดลงครึ่งหนึ่ง',
    ],
    correctIndex: 1,
    explanation:
      'เพิ่มความเข้มแสง = เพิ่ม “จำนวนโฟตอน” ต่อวินาที จึงชนหลุดเป็นกระแสมากขึ้น แต่พลังงานของโฟตอน 1 ตัว ($hf$) ยังเท่าเดิม $K_{\\max} = hf - \\phi$ จึงไม่เปลี่ยน!',
    sourceType: 'curated',
  },

  // ==================== APPLIED MATH 1 (8 questions) ====================
  {
    id: 'qz-math-logic-1',
    nodeId: 'math-sub-sets-logic-real',
    subject: 'math1',
    trapTag: 'Rational Inequality Open Circle',
    prompt:
      'จงหาเซตคำตอบของอสมการ $\\frac{x - 3}{x + 2} \\ge 0$ ข้อใดระวังกับดักตัวส่วนได้ถูกต้อง?',
    choices: [
      '$(-\\infty, -2] \\cup [3, \\infty)$',
      '$(-\\infty, -2) \\cup [3, \\infty)$',
      '$[-2, 3]$',
      '$(-2, 3]$',
    ],
    correctIndex: 1,
    explanation:
      'ห้ามคูณ $(x+2)$ ไขว้ขึ้นไปเด็ดขาด! วางจุดวิกฤต $-2$ (ตัวส่วนต้อง **วงกลมโปร่ง** ห้ามเท่ากับ $0$) และ $3$ (ตัวเศษทึบได้เพราะมี $\\ge$) ช่วงบวกคือ $(-\\infty, -2) \\cup [3, \\infty)$',
    sourceType: 'curated',
  },
  {
    id: 'qz-math-log-1',
    nodeId: 'math-sub-expo-log',
    subject: 'math1',
    trapTag: 'Log Domain & Base < 1',
    prompt:
      'คำตอบของสมการ $\\log_2(x - 1) + \\log_2(x - 3) = 3$ ที่ถูกต้องมีกี่คำตอบ?',
    choices: [
      '2 คำตอบ คือ $x = 5$ และ $x = -1$',
      '1 คำตอบ คือ $x = 5$ (ต้องคัด $x = -1$ ทิ้งเพราะหลัง $\\log$ ติดลบ)',
      '1 คำตอบ คือ $x = -1$',
      'ไม่มีคำตอบในจำนวนจริง',
    ],
    correctIndex: 1,
    explanation:
      'ยุบได้ $(x-1)(x-3) = 2^3 = 8 \\implies x^2 - 4x - 5 = 0 \\implies (x-5)(x+1) = 0$ แต่เมื่อเช็กเงื่อนไขโดเมน $x - 1 > 0$ และ $x - 3 > 0 \\implies x > 3$ จึงเหลือ $x = 5$ เพียงตัวเดียว!',
    sourceType: 'curated',
  },
  {
    id: 'qz-math-trig-1',
    nodeId: 'math-sub-trig-matrix',
    subject: 'math1',
    trapTag: 'Matrix det(kA) & (AB)⁻¹',
    prompt:
      'กำหนดให้ $A$ เป็นเมทริกซ์มิติ $3\\times 3$ โดย $\\det(A) = 4$ ค่าของ $\\det(2A)$ และรูปกระจายของ $(AB)^{-1}$ คือข้อใด?',
    choices: [
      '$\\det(2A) = 8$ และ $(AB)^{-1} = A^{-1}B^{-1}$',
      '$\\det(2A) = 32$ และ $(AB)^{-1} = B^{-1}A^{-1}$',
      '$\\det(2A) = 12$ และ $(AB)^{-1} = B^{-1}A^{-1}$',
      '$\\det(2A) = 32$ และ $(AB)^{-1} = A^{-1}B^{-1}$',
    ],
    correctIndex: 1,
    explanation:
      'สำหรับเมทริกซ์ $n\\times n$: $\\det(kA) = k^n \\det(A)$ (ดึง $k$ ออกมาได้ทีละแถวรวม 3 แถว $\\implies 2^3 \\times 4 = 32$) และการอินเวอร์สผลคูณเมทริกซ์ต้องสลับลำดับ $(AB)^{-1} = B^{-1}A^{-1}$',
    sourceType: 'curated',
  },
  {
    id: 'qz-math-calc-1',
    nodeId: 'math-sub-tangents',
    subject: 'math1',
    trapTag: 'd²y/dx² = 0 Trap',
    prompt:
      'พิจารณากราฟ $y = x^4$ ที่จุด $x = 0$ พบว่า $\\frac{dy}{dx} = 0$ และ $\\frac{d^2y}{dx^2} = 0$ จุด $(0, 0)$ นี้เป็นจุดประเภทใด?',
    choices: [
      'เป็นจุดเปลี่ยนเว้า (Inflection point) ทันทีเพราะ $\\frac{d^2y}{dx^2} = 0$',
      'เป็นจุดต่ำสุดสัมบูรณ์ (Local/Global Minimum) เพราะ $y\' = 4x^3$ เปลี่ยนจากลบทางซ้ายเป็นบวกทางขวา',
      'เป็นจุดสูงสุดสัมพัทธ์',
      'เส้นโค้งขาดความต่อเนื่องที่ $x = 0$',
    ],
    correctIndex: 1,
    explanation:
      'กับดักสุดโหด: เมื่อ $f\'\'(x) = 0$ ห้ามฟันธงว่าเป็นจุดเปลี่ยนเว้า! ต้องตรวจเครื่องหมายของ $f\'(x) = 4x^3$ รอบจุด $x=0$: ซ้ายติดลบ ($\\searrow$), ขวาเป็นบวก ($\\nearrow$) $\\implies$ เป็นรูปตัว U (จุดต่ำสุด)!',
    sourceType: 'curated',
  },
  {
    id: 'qz-math-int-1',
    nodeId: 'math-sub-integration',
    subject: 'math1',
    trapTag: 'Signed Area vs Geometric Area',
    prompt:
      'ต้องการหา **พื้นที่ปิดล้อม (Geometric Area)** ระหว่างกราฟ $y = x^2 - 4$ กับแกน $x$ ตั้งแต่ $x = 0$ ถึง $x = 3$ วิธีใดถูกต้อง?',
    choices: [
      'อินทิเกรตทีเดียว $\\int_0^3 (x^2 - 4)\\,dx$',
      'แยกตรงจุดตัดแกน $x = 2$: คิด $-\\int_0^2 (x^2 - 4)\\,dx + \\int_2^3 (x^2 - 4)\\,dx$',
      'หาเฉพาะ $\\left[x^2 - 4\\right]_0^3$',
      'แทนค่า $x=3$ ลงในอนุพันธ์ $2x$',
    ],
    correctIndex: 1,
    explanation:
      'ในช่วง $[0, 2]$ กราฟ $y = x^2 - 4$ อยู่ **ใต้แกน $x$** อินทิกรัลจะได้ค่าติดลบมาหักล้างช่วง $[2, 3]$ ถ้าโจทย์ถาม “พื้นที่” ต้องแบ่งช่วงตรงจุดตัด $x=2$ แล้วกลับเครื่องหมายส่วนใต้แกนเป็นบวก!',
    sourceType: 'curated',
  },
  {
    id: 'qz-math-suvat-1',
    nodeId: 'math-sub-suvat',
    subject: 'math1',
    trapTag: 'Connected Pulley Force on Pulley',
    prompt:
      'มวล $3\\text{ kg}$ และ $5\\text{ kg}$ คล้องผ่านรอกลื่นน้ำหนักเบาในแนวดิ่งแล้วปล่อยให้เคลื่อนที่ด้วยความเร่ง $a$ แรงตึงเชือก $T$ มีความสัมพันธ์กับน้ำหนัก $5g$ อย่างไร?',
    choices: [
      '$T = 5g$ พอดี',
      '$T = 3g$ พอดี',
      '$3g < T < 5g$ (เพราะมวล $5\\text{ kg}$ เร่งลง $5g - T = 5a$ และ $3\\text{ kg}$ เร่งขึ้น $T - 3g = 3a$)',
      '$T = 8g$ เท่ากับผลรวมน้ำหนักทั้งสองก้อน',
    ],
    correctIndex: 2,
    explanation:
      'จับสมการบวกกันได้ $(5-3)g = (5+3)a \\implies a = g/4$ แทนกลับได้ $T = 3g + 3(g/4) = 3.75g$ จะเห็นว่า $3g < T < 5g$ และแรงกดลงบนแกนรอก $= 2T = 7.5g < 8g$!',
    sourceType: 'curated',
  },
  {
    id: 'qz-math-conics-1',
    nodeId: 'math-sub-conics',
    subject: 'math1',
    trapTag: 'Ellipse a² vs Hyperbola a²',
    prompt:
      'สมการภาคตัดกรวย $\\frac{y^2}{9} - \\frac{x^2}{16} = 1$ มีแกนตามขวาง (Transverse axis) และระยะโฟกัส $c$ เท่ากับเท่าใด?',
    choices: [
      'เป็นวงรีที่ $a = 4$, $c = \\sqrt{16 - 9} = \\sqrt{7}$',
      'เป็นไฮเพอร์โบลาแนวตั้ง ($a = 3$, $b = 4$) และ $c = \\sqrt{a^2 + b^2} = \\sqrt{9 + 16} = 5$',
      'เป็นไฮเพอร์โบลาแนวนอนเพราะ $16 > 9$ จึงได้ $a = 4$',
      'เป็นพาราโบลาที่มีโฟกัส $p = 4$',
    ],
    correctIndex: 1,
    explanation:
      'กับดักยอดฮิต! ใน **ไฮเพอร์โบลา** ตัว $a^2$ ไม่ใช่เลขที่ใหญ่กว่า แต่คือ **ตัวส่วนของพจน์ที่เป็นบวก (+)** เสมอ! ดังนั้น $a^2 = 9$ (แกนตั้ง $y$) และ $b^2 = 16 \\implies c^2 = a^2 + b^2 = 25 \\implies c = 5$',
    sourceType: 'curated',
  },
  {
    id: 'qz-math-prob-1',
    nodeId: 'math-sub-prob-stats',
    subject: 'math1',
    trapTag: 'Normal Variance vs S.D.',
    prompt:
      'กำหนดคะแนนสอบมีการแจกแจงปกติ $X \\sim N(60,\\, 25)$ ต้องการหาค่ามาตรฐาน $Z$ ของนักเรียนที่ได้ $70$ คะแนน ค่า $Z$ เท่ากับข้อใด?',
    choices: [
      '$Z = (70 - 60) / 25 = 0.4$',
      '$Z = (70 - 60) / \\sqrt{25} = 2.0$',
      '$Z = (60 - 70) / 5 = -2.0$',
      '$Z = 70 / 60 = 1.17$',
    ],
    correctIndex: 1,
    explanation:
      'สัญลักษณ์ $X \\sim N(\\mu, \\sigma^2)$ ตัวหลังคือ **ความแปรปรวน ($\\sigma^2 = 25$)** ไม่ใช่ส่วนเบี่ยงเบนมาตรฐาน! ต้องถอดรากเป็น $\\sigma = \\sqrt{25} = 5$ ก่อนแทนใน $Z = \\frac{70 - 60}{5} = +2.0$',
    sourceType: 'curated',
  },
];
