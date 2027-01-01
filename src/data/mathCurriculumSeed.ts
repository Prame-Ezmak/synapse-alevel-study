import type {
  FormulaEntry,
  NodeSourceMaterial,
  StructuredSummary,
  StudyNode,
  VisualAid,
} from '../types/study';

const NOW = 1766910000000;

export const MATH_EXTRA_CHAPTER_NODES: StudyNode[] = [
  {
    id: 'math-ch-algebra',
    parentId: 'subj-math1',
    subject: 'math1',
    kind: 'chapter',
    title: 'พีชคณิต ตรรกศาสตร์ เอกซ์โพฯ & เมทริกซ์',
    subtitle: 'Sets, Logic, Completing Square, Log, Trig & Matrices',
    mastery: 'reviewing',
    x: -620,
    y: 630,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const MATH_SUBTOPIC_NODES: StudyNode[] = [
  {
    id: 'math-sub-sets-logic-real',
    parentId: 'math-ch-algebra',
    subject: 'math1',
    kind: 'subtopic',
    title: 'เซต ตรรกศาสตร์ จำนวนจริง & กำลังสองสมบูรณ์',
    subtitle: 'Truth Tables, Inequality Signs & Root Proof',
    mastery: 'mastered',
    x: -950,
    y: 780,
    collapsed: false,
    order: 0,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'math-sub-expo-log',
    parentId: 'math-ch-algebra',
    subject: 'math1',
    kind: 'subtopic',
    title: 'เอกซ์โพเนนเชียล ลอการิทึม & ดอกเบี้ย e',
    subtitle: 'Inverse Symmetry, Base Change & Growth',
    mastery: 'reviewing',
    x: -950,
    y: 950,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'math-sub-trig-matrix',
    parentId: 'math-ch-algebra',
    subject: 'math1',
    kind: 'subtopic',
    title: 'ตรีโกณมิติวงกลม เมทริกซ์ & เวกเตอร์ 3 มิติ',
    subtitle: 'Unit Circle, Determinant Area & Dot/Cross',
    mastery: 'reviewing',
    x: -620,
    y: 1020,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'math-sub-integration',
    parentId: 'math-ch-calculus',
    subject: 'math1',
    kind: 'subtopic',
    title: 'ปริพันธ์ (Riemann) ลำดับอนุกรม & ค่างวด',
    subtitle: 'Area Limit, Sn−rSn Proof & Compound Annuities',
    mastery: 'reviewing',
    x: -240,
    y: 1020,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'math-sub-conics',
    parentId: 'math-ch-kinematics',
    subject: 'math1',
    kind: 'subtopic',
    title: 'เรขาคณิตวิเคราะห์ & ภาคตัดกรวย (Locus)',
    subtitle: 'Parabola PF=PM, Ellipse a²=b²+c² & Hyperbola',
    mastery: 'not_started',
    x: 680,
    y: 860,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'math-sub-prob-stats',
    parentId: 'math-ch-kinematics',
    subject: 'math1',
    kind: 'subtopic',
    title: 'ความน่าจะเป็น ทวินาม สถิติ & โค้งปกติ Z',
    subtitle: 'Counting Symmetry, Variance & 68–95–99.7%',
    mastery: 'not_started',
    x: 240,
    y: 1020,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const MATH_CURRICULUM_SOURCES: Record<string, NodeSourceMaterial> = {
  'math-ch-algebra': {
    nodeId: 'math-ch-algebra',
    sourceType: 'text',
    rawText: `ภาพรวมบทพีชคณิต: จากสัจพจน์จำนวนจริง → ลอการิทึม → เมทริกซ์

คณิตศาสตร์ประยุกต์ 1 ไม่ใช่การจำสูตรแยกบท แต่คือเครื่องมือจำลองความสัมพันธ์เชิงโครงสร้าง:
1. ตรรกศาสตร์ & จำนวนจริง: วางกติกาว่าเมื่อไรจึงคูณไขว้อสมการไม่ได้ (เพราะอาจติดลบทำให้เครื่องหมายพลิก) และทำไมกำลังสองสมบูรณ์ถึงไขรากสมการพหุนามได้ทุกข้อ
2. เอกซ์โพเนนเชียล & ลอการิทึม: เกิดจากการสะท้อนกราฟ y = aˣ ข้ามเส้น y = x จึงเปลี่ยนการคูณให้กลายเป็นการบวกที่คำนวณง่ายขึ้น
3. ตรีโกณมิติ & เมทริกซ์: เชื่อมเรขาคณิตของมุมหมุนบนวงกลม 1 หน่วยเข้ากับการแปลงเชิงเส้นของระบบสมการและพื้นที่ |det A|

[[fig:svg/math-algebra-log|ซ้าย: พิสูจน์สูตรกำลังสองด้วยการเติมกำลังสองสมบูรณ์ ขวา: สมมาตร eˣ และ ln x ข้ามเส้น y = x]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'math-sub-sets-logic-real': {
    nodeId: 'math-sub-sets-logic-real',
    sourceType: 'text',
    rawText: `เซต ตรรกศาสตร์ จำนวนจริง & ที่มาสูตรสมการกำลังสอง

1. ตรรกศาสตร์: เหตุใด “ถ้าจริง แล้วเท็จ (T → F)” จึงเป็นเท็จกรณีเดียว?
มองเป็น “คำสัญญา”: เช่น แม่สัญญาว่า “ถ้าสอบได้ A (p) แม่จะซื้อไอแพดให้ (q)”:
- สอบได้ A แล้วได้ไอแพด (T → T) = ทำตามสัญญา (True)
- สอบได้ A แต่ไม่ซื้อให้ (T → F) = ผิดสัญญา! (False)
- สอบไม่ได้ A (F → T หรือ F → F) = ไม่ว่าแม่จะซื้อให้หรือไม่ แม่ก็ไม่เคยผิดสัญญา (True)!
และจากความหมายนี้ จึงได้กฎสมมูลสำคัญที่สุดในข้อสอบ: p → q ≡ ~p ∨ q ≡ ~q → ~p (Contrapositive)!

2. ที่มาของสูตรแก้สมการกำลังสอง x = [−b ± √(b² − 4ac)] / 2a (Completing the Square)
หลายคนท่องสูตรนี้โดยไม่รู้ที่มา — แค่แบ่งสัมประสิทธิ์แล้วสร้าง “สี่เหลี่ยมจัตุรัสสมบูรณ์”:
  ax² + bx + c = 0
  หารด้วย a (เนื่องจาก a ≠ 0): x² + (b/a)x + c/a = 0
  บวกเข้าด้วย (b / 2a)² ทั้งสองข้างเพื่อปิดรูปกำลังสองสมบูรณ์:
  (x + b/2a)² = (b² / 4a²) − (c/a) = (b² − 4ac) / (4a²)
  ถอดรากที่สองทั้งคู่ (ต้องใส่ ± เพราะทั้งค่าบวกและลบยกกำลังสองได้ค่าเดิม!):
  x + b/2a = ± √(b² − 4ac) / (2a) ⇒ x = [−b ± √(b² − 4ac)] / (2a)!
และสังเกตค่าใต้ราก Δ = b² − 4ac (Discriminant): ถ้า < 0 ก็ถอดรากในจำนวนจริงไม่ได้ ⇒ กราฟพาราโบลาลอยไม่ตัดแกน x!

[[fig:svg/math-algebra-log|ซ้าย: การเติมกำลังสอง (x + b/2a)² และเงื่อนไข Δ = b² − 4ac ชี้จำนวนจุดตัดแกน x]]

3. อสมการพหุนาม–เศษส่วน & ค่าสัมบูรณ์ (ห้ามคูณไขว้เด็ดขาด!)
ทำไมห้ามคูณ (x − 2) ทะแยงข้ามเครื่องหมายอสมการ < หรือ > ?
เพราะเราไม่รู้ว่า (x − 2) เป็น “บวก” หรือ “ลบ”! ถ้าบังเอิญติดลบ อสมการจะต้องกลับข้างทันที
วิธีที่ปลอดภัย 100% เสมอ: ย้ายทุกพจน์มาฝั่งเดียวให้ด้านขวาเป็น 0 ทำเป็นเศษส่วนเดียว P(x)/Q(x) ≥ 0 (ห้ามส่วน = 0) แล้ววางจุดวิกฤตลงบนเส้นจำนวน ใส่เครื่องหมาย + − + จากขวาไปซ้าย (ถ้าดีกรีเลขคู่ที่จุดวิกฤต เช่น (x−1)² เครื่องหมายไม่เปลี่ยนข้าง!)`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'math-sub-expo-log': {
    nodeId: 'math-sub-expo-log',
    sourceType: 'text',
    rawText: `เอกซ์โพเนนเชียล, ลอการิทึม & ที่มาของเลขธรรมชาติ e

1. ลอการิทึมคือ “ฟังก์ชันผกผัน (Inverse)” ของเลขยกกำลัง — สะท้อนข้ามเส้น y = x
นิยาม y = log_a(x) ไม่มีอะไรซับซ้อน แค่ตั้งคำถามย้อนกลับว่า “ต้องยกกำลัง a ด้วยเลขใดจึงจะได้ x?” หรือ x = a^y!
ดังนั้นกราฟ y = log_a(x) จึงเกิดจากการสะท้อนกราฟ y = aˣ ข้ามเส้นสมมาตร y = x:
- ใน y = aˣ: โดเมนคือ R และเรนจ์คือ (0, ∞) (ไม่มีวันเป็นลบหรือ 0) ผ่านจุด (0, 1) เสมอ
- พอสลับแกนเป็น y = log_a(x): โดเมนจึงหดเหลือ (0, ∞) (หลัง log ต้อง > 0 เสมอ!) และผ่านจุด (1, 0) เสมอ

[[fig:svg/math-algebra-log|ขวา: กราฟ eˣ กับ ln x สะท้อนสมมาตรข้าม y = x แสดงเหตุผลที่หลัง log ต้อง > 0]]

2. พิสูจน์สมบัติ log(XY) = log X + log Y และสูตรเปลี่ยนฐาน
- ให้ M = log_a(X) ⇒ X = a^M และ N = log_a(Y) ⇒ Y = a^N
  นำมาคูณกัน: X·Y = a^(M+N) ⇒ แปลงกลับรูป log ได้ log_a(XY) = M + N = log_a(X) + log_a(Y)!
- พิสูจน์สูตรเปลี่ยนฐาน log_b(x): ให้ y = log_b(x) ⇒ b^y = x จากนั้นใส่ log_a ทั้งสองข้าง:
  y · log_a(b) = log_a(x)  ⇒  log_b(x) = log_a(x) / log_a(b)!

3. ที่มาของค่าคงที่ e ≈ 2.71828 จากดอกเบี้ยทบต้นต่อเนื่อง (Continuous Compounding)
ถ้าฝากเงิน 1 บาท ดอกเบี้ย 100% ต่อปี:
- ทบต้นปีละครั้ง: (1 + 1)¹ = 2.00 บาท
- ทบต้นเดือนละครั้ง: (1 + 1/12)¹² = 2.61 บาท
- ทบต้นทุกเสี้ยววินาที (n → ∞): lim(n→∞) (1 + 1/n)^n = e ≈ 2.7182818...!
และนี่คือฟังก์ชันมหัศจรรย์เพียงหนึ่งเดียวที่ความชันของเส้นโค้งเท่ากับความสูงของตัวเองพอดี: d/dx (eˣ) = eˣ และ d/dx (ln x) = 1/x!`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'math-sub-trig-matrix': {
    nodeId: 'math-sub-trig-matrix',
    sourceType: 'text',
    rawText: `ตรีโกณมิติวงกลม 1 หน่วย, เมทริกซ์ (det A) & เวกเตอร์

1. ทำไม sin²θ + cos²θ = 1 และสูตรมุมประกอบ sin(α + β) มาจากไหน?
บนวงกลมรัศมี 1 หน่วย จุดปลายส่วนโค้งมุม θ มีพิกัด (x, y) = (cos θ, sin θ):
จากทฤษฎีบทพีทาโกรัสในสามเหลี่ยมมุมฉากด้านประกอบ x, y และด้านตรงข้ามมุมฉาก 1:
  x² + y² = 1²  ⇒  cos²θ + sin²θ = 1!
จากเอกลักษณ์หลักนี้ เพียงหารตลอดด้วย cos²θ ก็ได้ทันทีว่า 1 + tan²θ = sec²θ (และหารด้วย sin²θ ได้ cot²θ + 1 = cosec²θ — ไม่ต้องจำแยก 3 สูตร!)
สำหรับสูตรผลบวกมุม: เมื่อหมุนแกนอ้างอิงเพิ่มอีกมุม β บนสามเหลี่ยม 2 ชั้น หรือใช้เมทริกซ์การหมุน R(α)·R(β) = R(α+β) จะได้:
  sin(α ± β) = sin α cos β ± cos α sin β
  cos(α ± β) = cos α cos β ∓ sin α sin β  (*แทน β = α ได้ทันทีว่า cos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α!*)

[[fig:svg/math-trig-matrix|ซ้าย: พิสูจน์ sin²θ + cos²θ = 1 บนวงกลม 1 หน่วย ขวา: ความหมายเรขาคณิตของ |det A| เป็นพื้นที่สี่เหลี่ยมด้านขนาน]]

2. ความหมายเรขาคณิตของเมทริกซ์ & Determinant |det A|
เมทริกซ์ 2×2 [a b; c d] ไม่ใช่แค่ตารางตัวเลข — มันคือ “การแปลงพื้นที่ระนาบ 2 มิติ” ที่พากรอบสี่เหลี่ยม 1×1 ไปเป็นสี่เหลี่ยมด้านขนานที่มีเวกเตอร์ (a, c) และ (b, d) เป็นขอบ!
พื้นที่ของสี่เหลี่ยมด้านขนานนั้นคือ ad − bc = det A!
- เหตุใดระบบสมการ Ax = B มีคำตอบเดียวเมื่อ det A ≠ 0? เพราะถ้า det A = 0 แปลว่าพื้นที่ถูกบี้แบนเหลือ 0 มิติ (เส้น 2 เส้นทับหรือขนานกัน) จึงย้อนกลับ (A⁻¹) ไม่ได้!
- ในเวกเตอร์ 3 มิติ: Dot Product u·v = |u||v|cos θ วัด “การฉายตั้งฉาก” (ถ้า = 0 แปลว่าตั้งฉากกัน), ส่วน Cross Product |u×v| = |u||v|sin θ คือ “พื้นที่สี่เหลี่ยมด้านขนาน” ที่มีทิศตั้งฉากระนาบตามกฎมือขวา!`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'math-ch-calculus': {
    nodeId: 'math-ch-calculus',
    sourceType: 'text',
    rawText: `ภาพรวมบทแคลคูลัส & ลำดับ–อนุกรม: สองด้านของเหรียญเดียวกัน

แคลคูลัสแก้ปัญหา 2 เรื่องที่ดูเหมือนแยกกัน:
1. อนุพันธ์ (Differentiation): “ความชัน ณ จุดเดียว” ของเส้นโค้ง y = f(x) โดยบีบความกว้าง Δx = h เข้าใกล้ 0 — ใช้หาความเร็วขณะใด จุดสูงสุด–ต่ำสุด และเส้นสัมผัส/เส้นตั้งฉาก
2. ปริพันธ์ (Integration): “ผลบวกสะสมของแท่งเล็กๆ” (Riemann Sum) — ทฤษฎีบทหลักแคลคูลัสพิสูจน์ว่าพื้นที่สะสมใต้กราฟก็คือการย้อนกลับอนุพันธ์ (Antiderivative)!
3. ในโลกไม่ต่อเนื่อง (Discrete): เราบวกทีละพจน์แทนการอินทิเกรต กลายเป็นลำดับ–อนุกรมเลขคณิต เรขาคณิต และดอกเบี้ย–ค่างวดรายงวด

[[fig:svg/math-tangent|เส้นตัด Secant ที่บีบระยะ h → 0 กลายเป็นเส้นสัมผัส f′(x₁) และเส้นปกติตั้งฉาก −1/f′(x₁)]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'math-sub-tangents': {
    nodeId: 'math-sub-tangents',
    sourceType: 'text',
    rawText: `อนุพันธ์จากนิยาม (First Principles), เส้นสัมผัส เส้นปกติ & จุดวิกฤต

1. ทำไมเราต้องใช้ลิมิต h → 0 ในการหานิยามอนุพันธ์?
การหาความชันระหว่างจุด 2 จุด P(x, f(x)) และ Q(x+h, f(x+h)) ใช้สูตร Δy / Δx = [f(x+h) − f(x)] / h
แต่ถ้าอยากรู้ “ความชัน ณ จุด P จุดเดียว” การแทน h = 0 ตรงๆ จะได้ 0/0 ที่หาค่าไม่ได้!
นิวตันและไลบ์นิซจึงใช้ลิมิต: แยกตัวประกอบ h แล้วตัดกับตัวส่วน h “ก่อน” ที่จะส่ง h → 0:
  f′(x) = lim(h→0) [f(x+h) − f(x)] / h
(*ตัวอย่างกับ x²: [(x+h)² − x²]/h = [2xh + h²]/h = 2x + h → 2x เมื่อ h → 0!*)

[[fig:svg/math-tangent|การบีบระยะ h → 0 เปลี่ยนคอร์ด Secant ให้แนบสนิทเป็นเส้นสัมผัส และเส้น Normal ทำมุม 90° กับความชัน −1/f′(x₁)]]

2. เส้นสัมผัส (Tangent) vs เส้นปกติ (Normal) & การทดสอบจุดวิกฤต
- ที่จุด (x₁, y₁) เส้นสัมผัสมีความชัน m_T = f′(x₁)
- เส้นตั้งฉาก 2 เส้นใดๆ (ที่ไม่ขนานแกน) มีผลคูณความชัน m_T · m_N = −1 (พิสูจน์จากหมุนสามเหลี่ยมฐาน dx, dy ไป 90° เป็น −dy, dx) ⇒ m_N = −1 / f′(x₁)
- จุดนิ่ง (Stationary Point) เกิดเมื่อความชันแนวราบ f′(x) = 0 จากนั้นใช้ f″(x) ดูความเว้า:
  • f″(x) > 0: ความชันกำลังเปลี่ยนจาก − → 0 → + (โค้งหงาย ∪) ⇒ จุดต่ำสุดสัมพัทธ์
  • f″(x) < 0: ความชันกำลังเปลี่ยนจาก + → 0 → − (โค้งคว่ำ ∩) ⇒ จุดสูงสุดสัมพัทธ์
  • *กับดัก:* ถ้า f″(x) = 0 ห้ามฟันธงว่าจุดเปลี่ยนเว้า! (เช่น y = x⁴ ที่ x=0 ได้ f″=0 แต่เป็นจุดต่ำสุด!) ต้องเช็กเครื่องหมาย f′(x) ซ้าย–ขวาเสมอ`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'math-sub-integration': {
    nodeId: 'math-sub-integration',
    sourceType: 'text',
    rawText: `ปริพันธ์ (Riemann Sum → FTC), ลำดับอนุกรม & ดอกเบี้ยค่างวด

1. พิสูจน์ทำไม “พื้นที่ใต้กราฟ” จึงเป็นส่วนกลับของอนุพันธ์ (ทฤษฎีบทหลักแคลคูลัส)
สมมติ A(x) คือฟังก์ชันพื้นที่ใต้โค้ง f(t) จาก a ถึง x เมื่อขยับขวาเพิ่มเล็กน้อย h:
พื้นที่ที่งอกเพิ่มมา ΔA = A(x+h) − A(x) มีรูปร่างใกล้เคียงสี่เหลี่ยมผืนผ้าสูง f(x) กว้าง h ⇒ ΔA ≈ f(x)·h
หารด้วย h แล้วส่ง h → 0 (Riemann Sum ที่แท่งซอยละเอียดอนันต์ Δx → 0):
  A′(x) = lim(h→0) [A(x+h) − A(x)] / h = f(x)!
นี่คือทฤษฎีบทหลักของแคลคูลัส (FTC): อยากหาพื้นที่สะสมจาก a ถึง b ให้หา Antiderivative F(x) ที่ F′ = f แล้วคิดผลต่างปลายขอบ ∫(a→b) f(x)dx = F(b) − F(a)!
*ข้อควรระวัง:* พื้นที่ที่ต่ำกว่าแกน x อินทิกรัลให้ค่าติดลบ — ถ้าโจทย์ถาม “พื้นที่ปิดล้อม (Area)” ต้องแยกอินทิกรัลตรงจุดตัดแกน x แล้วใส่ค่าสัมบูรณ์ หรือตั้ง ∫ (กราฟบน − กราฟล่าง) dx!

[[fig:svg/math-integral-series|ซ้าย: ซอยแท่ง Riemann กว้าง Δx → 0 ลู่เข้าพื้นที่อินทิกรัล ขวา: วิธีกำจัดพจน์ Sn − rSn ของอนุกรมเรขาคณิต]]

2. ที่มาของสูตรอนุกรมเรขาคณิต & การผ่อนชำระ–เงินฝากรายงวด (Annuity)
อนุกรมเรขาคณิต S_n = a₁ + a₁r + a₁r² + … + a₁r^(n−1):
คูณ r ทั้งสมการได้ r S_n = a₁r + a₁r² + … + a₁rⁿ
จับตั้งลบกันเพื่อตัดพจน์ตรงกลางเกลี้ยงเกลา (Telescoping):
  S_n − r S_n = a₁ − a₁rⁿ  ⇒  S_n (1 − r) = a₁(1 − rⁿ)  ⇒  S_n = a₁(1 − rⁿ) / (1 − r)
และถ้า |r| < 1 เมื่อ n → ∞ พจน์ rⁿ → 0 เหลืออนุกรมอนันต์ S_∞ = a₁ / (1 − r)
- ในข้อสอบ A-Level “เงินงวด/ผ่อนรถ”: เงินฝากแต่ละงวด R บาท ทบต้นคนละจำนวนงวด (R(1+i)ⁿ, R(1+i)^(n−1), …, R(1+i)¹) เมื่อเขียนเรียงรวมกันมันคือ “อนุกรมเรขาคณิตที่มีอัตราส่วนร่วม r = 1+i” นั่นเอง! จับใส่สูตร S_n ก็แก้โจทย์การเงินได้ทุกข้อโดยไม่ต้องจำสูตรแยก!`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'math-ch-kinematics': {
    nodeId: 'math-ch-kinematics',
    sourceType: 'text',
    rawText: `ภาพรวมเรขาคณิต–กลศาสตร์–สถิติ (Applied Math Branch)

ฝั่งนี้เชื่อมโครงสร้างทางเรขาคณิตและสถิติเข้ากับปัญหาจริง:
1. กลศาสตร์จลศาสตร์ & เวกเตอร์ (SUVAT & Pulleys): อ่านความเร่งจากความชันกราฟ v–t, อ่านระยะทางจากพื้นที่สี่เหลี่ยมคางหมูใต้กราฟ v–t, และตั้งระบบ F = ma บนรอกที่สายตึงความเร่งเท่ากัน
2. ภาคตัดกรวย (Conics): ไม่ใช่แค่สูตรทรงกลม/วงรี แต่เกิดจากนิยาม “ทางเดินจุด (Locus)” ด้วยสูตรระยะทางระหว่าง 2 จุดล้วนๆ
3. ความน่าจะเป็น & โค้งปกติ Z: นับกรณีไม่ซ้ำด้วย Symmetry (nCr = nPr / r!) และแปลงข้อมูลใดๆ เข้าสู่โค้งปกติมาตรฐาน Z = (x − μ)/σ

[[fig:svg/math-suvat|พื้นที่ใต้กราฟ v–t เป็นสี่เหลี่ยมคางหมูพิสูจน์ SUVAT และสมดุลรอกเชือกไม่ยืด]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'math-sub-suvat': {
    nodeId: 'math-sub-suvat',
    sourceType: 'text',
    rawText: `กลศาสตร์การเคลื่อนที่แนวตรง (SUVAT), กราฟ v–t & ระบบรอก

1. พิสูจน์สมการ SUVAT ทั้ง 5 สูตรจากกราฟความเร็ว–เวลา (v–t)
เมื่อความเร่ง a คงที่ กราฟความเร็ว v(t) ที่เริ่มจาก u ไปยัง v ในเวลา t จะเป็น “เส้นตรง” ความชันคงที่ a:
- สมการที่ 1 (นิยามความชัน): a = (v − u) / t  ⇒  v = u + at
- สมการที่ 2 (พื้นที่สี่เหลี่ยมคางหมูใต้กราฟ = การกระจัด s):
  s = ½ (ผลบวกด้านคู่ขนาน) × สูง = ½ (u + v) t
- สมการที่ 3 (แทน v = u + at ลงในสมการ 2):
  s = ½ (u + u + at) t = ut + ½ a t²
- สมการที่ 4 (แทน u = v − at ลงในสมการ 2): s = vt − ½ a t²
- สมการที่ 5 (กำจัดเวลา t = (v − u)/a แทนลงในสมการ 2):
  s = ½ (v + u)(v − u)/a  ⇒  v² = u² + 2as!
(หรือถ้าอินทิเกรต dv = a dt และ ds = v dt ก็ได้ทั้ง 5 สูตรตรงกันเป๊ะ!)

[[fig:svg/math-suvat|พื้นที่สี่เหลี่ยมคางหมูและสามเหลี่ยมใต้กราฟ v–t พร้อมแผนภาพแรงตึงเชือก T บนรอกไม่ยืด]]

2. ระบบมวลคล้องผ่านรอกลื่น (Connected Particles)
- สายเชือก “ไม่ยืด (Inextensible)”: มวลทั้งสองเคลื่อนที่ด้วยระยะทาง ความเร็ว และขนาดความเร่ง a เท่ากัน
- รอก “เบาลื่น (Smooth, Light Pulley)”: แรงตึงเชือก T เท่ากันตลอดเส้นทั้งซ้าย–ขวา
หลักแก้โจทย์ที่ปลอดภัยสุด: ห้ามคิดรวมรวดเดียวหากถามแรงตึง T! ให้เขียน F = ma แยกทีละก้อน (m₂g − T = m₂a และ T − m₁g = m₁a) แล้วจับสองสมการบวกกัน เพื่อตัด T หาค่า a ก่อน แล้วแทนกลับหา T!`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'math-sub-conics': {
    nodeId: 'math-sub-conics',
    sourceType: 'text',
    rawText: `เรขาคณิตวิเคราะห์ & พิสูจน์ภาคตัดกรวยจากนิยามทางเดินจุด (Locus)

สูตรทุกสูตรของภาคตัดกรวยมาจากสูตรระยะทางระหว่างสองจุด d = √[(x−x₀)² + (y−y₀)²] และระยะจุดถึงเส้นตรง d = |Ax+By+C|/√(A²+B²) เท่านั้น!
1. วงกลม: จุด P(x,y) ห่างจุดศูนย์กลาง C(h,k) เป็นระยะคงที่ r ⇒ (x − h)² + (y − k)² = r²
2. พาราโบลา (PF = PM): จุดที่ห่างจากโฟกัส F(p, 0) เท่ากับระยะตั้งฉากถึงเส้นไดเรกทริกซ์ x = −p:
   √[(x − p)² + y²] = |x + p|  ยกกำลังสองทั้งคู่: x² − 2px + p² + y² = x² + 2px + p²
   ตัด x² + p² สองข้างเกลี้ยง ⇒ y² = 4px! (ระยะโฟกัส p หาความกว้าง Latus Rectum = |4p| ได้เลย)

[[fig:svg/math-conics-locus|ซ้าย: สามเหลี่ยมมุมฉากที่จุดยอดแกนโทวงรีพิสูจน์ a² = b² + c² ขวา: นิยาม PF = PM พิสูจน์พาราโบลา y² = 4px]]

3. วงรี (PF₁ + PF₂ = 2a) — ทำไม a² = b² + c² ?
ผลบวกระยะทางจากจุด P ถึงโฟกัส F₁(−c, 0) และ F₂(c, 0) คงที่เท่ากับ 2a เสมอ:
- ลองเลือกจุด P อยู่ที่จุดยอดบนสุดของแกนโท B(0, b) ดู!
  เพราะ B อยู่บนแกนสมมาตร y ดังนั้นระยะ BF₁ = BF₂ เมื่อบวกกันได้ 2a ⇒ BF₂ = a พอดี!
- ดูสามเหลี่ยมมุมฉาก BOF₂: ด้านตรงข้ามมุมฉาก = a, ด้านตั้ง = b, ด้านนอน = c
  จากพีทาโกรัสจึงเห็นด้วยตาเปล่าทันทีว่า: a² = b² + c² (ในวงรี a ยาวที่สุดเสมอ!)
4. ไฮเพอร์โบลา (|PF₁ − PF₂| = 2a) — ทำไมสลับเป็น c² = a² + b² ?
โฟกัสอยู่ไกลออกไปนอกจุดยอด (c > a) และเส้นกำกับ (Asymptote) มีความชัน ±b/a จึงได้ c² = a² + b² โดย c เป็นตัวที่ยาวที่สุดของไฮเพอร์โบลา!`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'math-sub-prob-stats': {
    nodeId: 'math-sub-prob-stats',
    sourceType: 'text',
    rawText: `ความน่าจะเป็น, การนับ (nCr), ทวินาม & สถิติโค้งปกติ Z

1. ทำไม C(n, r) = P(n, r) / r! และความน่าจะเป็นแบบมีเงื่อนไข P(A|B)
- เรียงสับเปลี่ยน P(n, r) = n! / (n−r)! คิดลำดับการนั่ง: เช่น เลือก 3 คนจาก 5 คนมานั่งเก้าอี้ 3 ตัว = 5×4×3 วิธี
- แต่การจัดหมู่ C(n, r) “ไม่สนลำดับ” (จับเข้ากลุ่มเฉยๆ) ซึ่ง 1 กลุ่มของ r คน สามารถสลับที่ในกลุ่มกันเองได้ r! แบบเหมือนกันหมด! จึงต้องหาร r! ออกเพื่อตัดการนับซ้ำ:
  C(n, r) = n! / [r! (n − r)!]
- ความน่าจะเป็นมีเงื่อนไข P(A|B) = P(A ∩ B) / P(B): เพราะเมื่อรู้ว่าเหตุการณ์ B เกิดขึ้นแล้ว “Sample Space ทั้งหมดหดเหลือแค่ B” ไม่ใช่ S ทั้งก้อนอีกต่อไป!

[[fig:svg/math-prob-normal|ซ้าย: แผนภาพนับ nCr = nPr/r! และกฎโค้งปกติ 68–95–99.7% ขวา: แปลง Z = (x − μ)/σ เข้าตารางมาตรฐานเดียวกัน]]

2. การแจกแจงทวินาม (Binomial) & ตัวแปรสุ่มต่อเนื่อง Normal (Z-Score)
- ทวินาม X ~ B(n, p): ทดลองอิสระ n ครั้ง โอกาสสำเร็จครั้งละ p: P(X = k) = C(n, k) p^k (1−p)^(n−k) โดย E(X) = np และ Var(X) = np(1−p)
- ส่วนเบี่ยงเบนมาตรฐาน s / σ: ทำไมสูตร S.D. ถึงยกกำลังสองก่อนถอดราก? เพราะผลรวมค่าเบี่ยงเบน Σ(x_i − x̄) เท่ากับ 0 เสมอ (บวกลบหักล้างกันหมด!) จึงต้องยกกำลังสองเพื่อบังคับบวกทั้งหมด แล้วค่อยถอดรากให้หน่วยกลับมาเท่าข้อมูลเดิม
- โค้งปกติมาตรฐาน Z = (X − μ) / σ: แปลงข้อมูลทุกชุดให้มีค่าเฉลี่ย 0 และ S.D. = 1 ทำให้เปิดตารางพื้นที่ใต้โค้งเดียวกันได้ (กฎ 68% ใน ±1σ, 95% ใน ±2σ, 99.7% ใน ±3σ)`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
};

export const MATH_CURRICULUM_SUMMARIES: Record<string, StructuredSummary> = {
  'math-ch-algebra': {
    nodeId: 'math-ch-algebra',
    bigPicture:
      'รากฐานคณิตศาสตร์ประยุกต์ 1 เริ่มจากสัจพจน์ตรรกศาสตร์–อสมการ กำลังสองสมบูรณ์ $ax^2+bx+c=0$ ฟังก์ชันผกผัน $e^x \\leftrightarrow \\ln x$ จนถึงวงกลม 1 หน่วยและพื้นที่ $|\\det A|$',
    subtopicOutline: [
      {
        id: 'out-math-alg-1',
        title: '1. ตรรกศาสตร์ อสมการ & กำลังสองสมบูรณ์',
        summary: 'เข้าใจ $p\\to q \\equiv \\sim p \\lor q$, เส้นจำนวนห้ามคูณไขว้, และพิสูจน์สูตรราก $\\Delta = b^2-4ac$',
        linkedNodeId: 'math-sub-sets-logic-real',
        figureKey: 'math-algebra-log',
        figureCaption: 'พิสูจน์กำลังสองสมบูรณ์และสมมาตร eˣ ↔ ln x',
      },
      {
        id: 'out-math-alg-2',
        title: '2. เอกซ์โพเนนเชียล ลอการิทึม & ดอกเบี้ย $e$',
        summary: 'สะท้อนข้ามเส้น $y=x$ จำกัดโดเมน $\\log(>0)$ และที่มา $\\lim(1+1/n)^n = e$',
        linkedNodeId: 'math-sub-expo-log',
      },
      {
        id: 'out-math-alg-3',
        title: '3. ตรีโกณมิติวงกลม เมทริกซ์ & เวกเตอร์',
        summary: 'พิสูจน์ $\\sin^2\\theta+\\cos^2\\theta=1$ จากพีทาโกรัส และพื้นที่สี่เหลี่ยมด้านขนาน $|\\det A|$',
        linkedNodeId: 'math-sub-trig-matrix',
        figureKey: 'math-trig-matrix',
        figureCaption: 'วงกลม 1 หน่วยและพื้นที่จาก |det A|',
      },
    ],
    whatsNext: [
      {
        id: 'next-math-alg',
        label: 'แคลคูลัส & ลำดับ–อนุกรม',
        targetNodeId: 'math-ch-calculus',
        rationale: 'นำพหุนาม ฟังก์ชัน eˣ และตรีโกณมิติมาหาความชันและพื้นที่ใต้กราฟ',
      },
    ],
    takeaways: [
      {
        id: 'tk-math-alg-1',
        text: 'ทุกครั้งที่แก้สมการ log หรือ รูทคู่ ต้องนำคำตอบมาเช็ก “หลัง log > 0” และ “ฐาน ≠ 1, ฐาน > 0” เสมอ เพื่อคัดคำตอบหลอกออก!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'math-sub-sets-logic-real': {
    nodeId: 'math-sub-sets-logic-real',
    bigPicture:
      'ตรรกศาสตร์สมมูลสร้างทางลัดพิสูจน์ด้วย Contrapositive ($\\sim q \\to \\sim p$), การเติมกำลังสองสมบูรณ์พิสูจน์สูตรรากกำลังสอง และเส้นจำนวนอสมการป้องกันการคูณตัวแปรที่ไม่ทราบเครื่องหมาย',
    subtopicOutline: [
      {
        id: 'out-math-slr-1',
        title: '1. สมมูลหลัก $p\\to q \\equiv \\sim p \\lor q \\equiv \\sim q \\to \\sim p$',
        summary: 'T → F เป็นเท็จกรณีเดียว (ผิดสัญญา) และนิเสธของ $\\forall x, P(x)$ คือ $\\exists x, \\sim P(x)$',
      },
      {
        id: 'out-math-slr-2',
        title: '2. พิสูจน์รากกำลังสองจาก Completing the Square',
        summary: 'บวก $(b/2a)^2$ ทั้งสองฝั่งของ $x^2 + \\frac{b}{a}x = -\\frac{c}{a}$ ได้ $\\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$',
        figureKey: 'math-algebra-log',
        figureCaption: 'การเติมกำลังสองสมบูรณ์และความหมายจุดตัดแกนของ Δ = b²−4ac',
      },
      {
        id: 'out-math-slr-3',
        title: '3. เส้นจำนวนอสมการเศษส่วนพหุนาม',
        summary: 'ห้ามคูณไขว้ตัวแปรเด็ดขาด! ย้ายข้างให้ขวาเป็น $0$ แยกตัวประกอบแล้วสลับ + − บนเส้นจำนวน (ระวังรากกำลังคู่)',
      },
    ],
    whatsNext: [
      {
        id: 'next-math-slr',
        label: 'เอกซ์โพเนนเชียล & ลอการิทึม',
        targetNodeId: 'math-sub-expo-log',
        rationale: 'แก้อสมการที่มีตัวแปรบนเลขชี้กำลังโดยอิงหลักฐาน > 1 (คงทิศ) vs 0 < a < 1 (สลับทิศ)',
      },
    ],
    takeaways: [
      {
        id: 'tk-math-slr-1',
        text: 'ในอสมการ P(x)/Q(x) ≥ 0 ตัวส่วน Q(x) = 0 ต้องเป็น “วงกลมโปร่ง” ห้ามรวมเป็นคำตอบ แม้เครื่องหมายอสมการจะมี ≥ ก็ตาม!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'math-sub-expo-log': {
    nodeId: 'math-sub-expo-log',
    bigPicture:
      'ลอการิทึม $y = \\log_a x$ คือฟังก์ชันผกผันของ $y = a^x$ เมื่อสะท้อนข้ามเส้น $y=x$ จึงเปลี่ยนการคูณเป็นบวก และลิมิตดอกเบี้ยทบต้นต่อเนื่อง $(1 + 1/n)^n$ ให้กำเนิดฐานธรรมชาติ $e$',
    subtopicOutline: [
      {
        id: 'out-math-el-1',
        title: '1. สมมาตรผกผัน $e^x \\leftrightarrow \\ln x$ & เงื่อนไขโดเมน',
        summary: 'เพราะ $a^y > 0$ เสมอ หลัง $\\log_a(x)$ จึงต้อง $> 0$ และฐาน $a > 0, a \\ne 1$',
        figureKey: 'math-algebra-log',
        figureCaption: 'กราฟสมมาตร eˣ และ ln x สะท้อนข้ามเส้น y = x',
      },
      {
        id: 'out-math-el-2',
        title: '2. พิสูจน์ $\\log_b x = \\frac{\\log_a x}{\\log_a b}$ และอสมการฐานเศษส่วน',
        summary: 'หากฐาน $0 < a < 1$ ฟังก์ชันเป็นฟังก์ชันลด: เวลาปลด $\\log_a$ หรือ $a^{\\Box}$ ต้องกลับเครื่องหมายอสมการ!',
      },
    ],
    whatsNext: [
      {
        id: 'next-math-el',
        label: 'ตรีโกณมิติวงกลม & เมทริกซ์',
        targetNodeId: 'math-sub-trig-matrix',
        rationale: 'ขยายจากฟังก์ชันเชิงเลขชี้กำลังสู่ฟังก์ชันเป็นคาบบนวงกลม 1 หน่วย',
      },
    ],
    takeaways: [
      {
        id: 'tk-math-el-1',
        text: 'อย่าเผลอทำ log(A + B) = log A + log B เด็ดขาด! log แจกแจงผลคูณและผลหารเท่านั้น ไม่ใช่ผลบวก!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'math-sub-trig-matrix': {
    nodeId: 'math-sub-trig-matrix',
    bigPicture:
      'พิกัดวงกลม 1 หน่วย $(x, y) = (\\cos\\theta, \\sin\\theta)$ สร้างเอกลักษณ์พีทาโกรัสทุกสูตร ขณะที่ $|\\det A|$ วัดพื้นที่ที่ถูกยืดหดและชี้ว่าเมทริกซ์ผกผัน $A^{-1}$ มีอยู่จริงเมื่อไร',
    subtopicOutline: [
      {
        id: 'out-math-tm-1',
        title: '1. วงกลม 1 หน่วย $\\cos^2\\theta + \\sin^2\\theta = 1$ & Double Angle',
        summary: 'จากสูตร $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$ ได้รูป $1 - 2\\sin^2\\theta$ และ $2\\cos^2\\theta - 1$ สำหรับอินทิกรัลและแก้มุม',
        figureKey: 'math-trig-matrix',
        figureCaption: 'พิสูจน์ sin²θ + cos²θ = 1 และพื้นที่สี่เหลี่ยมด้านขนาน |det A|',
      },
      {
        id: 'out-math-tm-2',
        title: '2. Determinant $|\\det A|$, $A^{-1}$ & กฎคราเมอร์',
        summary: 'พื้นที่กลายเป็น $0 \\iff \\det A = 0$ (Singular Matrix ไม่มีอินเวอร์ส)',
      },
      {
        id: 'out-math-tm-3',
        title: '3. เวกเตอร์ Dot ($|\\vec{u}||\\vec{v}|\\cos\\theta$) vs Cross ($|\\vec{u}||\\vec{v}|\\sin\\theta$)',
        summary: '$\\vec{u}\\cdot\\vec{v} = 0 \\iff$ ตั้งฉาก; $|\\vec{u}\\times\\vec{v}|$ เท่ากับพื้นที่สี่เหลี่ยมด้านขนาน 3 มิติ',
      },
    ],
    whatsNext: [
      {
        id: 'next-math-tm',
        label: 'อนุพันธ์ เส้นสัมผัส & จุดวิกฤต',
        targetNodeId: 'math-sub-tangents',
        rationale: 'ประยุกต์ฟังก์ชันตรีโกณมิติและพีชคณิตหาค่าสูงสุด–ต่ำสุดด้วยแคลคูลัส',
      },
    ],
    takeaways: [
      {
        id: 'tk-math-tm-1',
        text: 'det(kA) สำหรับเมทริกซ์มิติ n×n เท่ากับ kⁿ det(A) ไม่ใช่ k·det(A)! (เพราะดึงตัวร่วมออกมาได้ทีละแถวรวม n แถว!)',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'math-ch-calculus': {
    nodeId: 'math-ch-calculus',
    bigPicture:
      'แคลคูลัสเชื่อม “การเปลี่ยนแปลงชั่วขณะ” (อนุพันธ์ $f\'(x)$) เข้ากับ “การสะสมพื้นที่ต่อเนื่อง” (ปริพันธ์ Riemann $\\int f(x)dx$) และต่อยอดสู่ผลบวกไม่ต่อเนื่องของอนุกรมและดอกเบี้ยค่างวด',
    subtopicOutline: [
      {
        id: 'out-math-cal-1',
        title: '1. นิยามลิมิตอนุพันธ์ เส้นสัมผัส & จุดวิกฤต',
        summary: 'บีบเส้นตัด $h \\to 0$, เส้นปกติ $-1/f\'(x_1)$ และทดสอบความเว้า $f\'\'(x)$',
        linkedNodeId: 'math-sub-tangents',
        figureKey: 'math-tangent',
        figureCaption: 'Secant chord → Tangent & Normal at 90°',
      },
      {
        id: 'out-math-cal-2',
        title: '2. ปริพันธ์ Riemann Sum & อนุกรม–ค่างวด',
        summary: 'พิสูจน์ $A\'(x) = f(x)$ และสูตร $S_n = \\frac{a_1(1-r^n)}{1-r}$ จาก $S_n - rS_n$',
        linkedNodeId: 'math-sub-integration',
        figureKey: 'math-integral-series',
        figureCaption: 'Riemann sum rectangles and geometric series cancellation',
      },
    ],
    whatsNext: [
      {
        id: 'next-math-cal-ch',
        label: 'จลศาสตร์ SUVAT & ภาคตัดกรวย',
        targetNodeId: 'math-ch-kinematics',
        rationale: 'ประยุกต์อนุพันธ์ ds/dt = v และพื้นที่ใต้กราฟ v–t สู่สมการ SUVAT โดยตรง',
      },
    ],
    takeaways: [
      {
        id: 'tk-math-cal-ch1',
        text: 'ทั้งการอินทิเกรตพื้นที่ปิดล้อมและการหาค่างวดรายงวด ใช้หลักคิดเดียวกัน: “หั่นปัญหาใหญ่เป็นแท่ง/งวดย่อยๆ แล้วรวมผลทั้งหมดเข้าด้วยกัน”',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'math-sub-tangents': {
    nodeId: 'math-sub-tangents',
    bigPicture:
      'การหาอนุพันธ์จับอัตราการเปลี่ยนแปลงชั่วขณะโดยบีบคอร์ด Secant กว้าง $h \\to 0$ จนเกิดเส้นสัมผัส $f\'(x_1)$, เส้นตั้งฉาก $-1/f\'(x_1)$ และการจำแนกค่าสูงสุด–ต่ำสุดด้วยอนุพันธ์อันดับ 2',
    subtopicOutline: [
      {
        id: 'out-math-1',
        title: '1. First Principles Limit $\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}$',
        summary: 'ตัดตัวประกอบ $h$ ออกจากเศษและส่วนก่อนแทน $h=0$ เพื่อกำจัดรูปไม่กำหนด $0/0$',
        figureKey: 'math-tangent',
        figureCaption: 'คอร์ด Secant บีบเข้าเป็น Tangent และ Normal ตั้งฉาก 90°',
      },
      {
        id: 'out-math-2',
        title: '2. เส้นตั้งฉาก $m_N = -1/f\'(x_1)$ & การทดสอบ $f\'\'(x)$',
        summary: 'จุดนิ่ง $dy/dx = 0$: ถ้า $d^2y/dx^2 > 0$ เป็นจุดต่ำสุด, $< 0$ สูงสุด, $= 0$ ต้องตรวจความชันซ้าย–ขวา',
      },
    ],
    whatsNext: [
      {
        id: 'next-math-1',
        label: 'ปริพันธ์ Riemann & อนุกรม–ค่างวด',
        targetNodeId: 'math-sub-integration',
        rationale: 'เดินย้อนกลับจากอนุพันธ์เพื่อสะสมพื้นที่ใต้โค้งและประยุกต์อนุกรมเรขาคณิต',
      },
    ],
    takeaways: [
      {
        id: 'tk-math-1',
        text: 'If d²y/dx² = 0 at a stationary point, it is NOT automatically an inflection point—you must test the sign of dy/dx before and after.',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'math-sub-integration': {
    nodeId: 'math-sub-integration',
    bigPicture:
      'อัตราการขยายของพื้นที่สะสม $A\'(x)$ เท่ากับความสูงกราฟ $f(x)$ พิสูจน์ทฤษฎีบทหลักแคลคูลัส $\\int_a^b f(x)dx = F(b)-F(a)$ ส่วนในแบบไม่ต่อเนื่องวิธีจับ $S_n - rS_n$ พิสูจน์สูตรอนุกรมเรขาคณิตและค่างวดการเงิน',
    subtopicOutline: [
      {
        id: 'out-math-int-1',
        title: '1. Riemann Sum & Fundamental Theorem ($A\'(x) = f(x)$)',
        summary: 'พื้นที่งอก $\\Delta A \\approx f(x)h$ ทำให้ $dA/dx = f(x)$ เชื่อมพื้นที่ใต้กราฟกับ Antiderivative',
        figureKey: 'math-integral-series',
        figureCaption: 'ผลบวกรีมันน์เทียบกับอนุกรมเรขาคณิต Sn − rSn',
      },
      {
        id: 'out-math-int-2',
        title: '2. พื้นที่ปิดล้อมระหว่าง 2 กราฟ $\\int (y_{\\text{top}} - y_{\\text{bottom}})dx$',
        summary: 'ห้ามปล่อยให้พื้นที่ใต้แกน x หักล้างกัน! หาจุดตัดกราฟแล้วแบ่งช่วงคิดค่าบวกเสมอ',
      },
      {
        id: 'out-math-int-3',
        title: '3. พิสูจน์ $S_n = \\frac{a_1(1-r^n)}{1-r}$ และเงินงวด Annuity',
        summary: 'นำ $S_n$ ลบ $rS_n$ ตัดพจน์กลางเกลี้ยง; เงินฝาก/ผ่อนเท่ากันทุกงวดคือผลบวกเรขาคณิตที่ $r = 1+i$',
      },
    ],
    whatsNext: [
      {
        id: 'next-math-int',
        label: 'จลศาสตร์กราฟ v–t & SUVAT',
        targetNodeId: 'math-sub-suvat',
        rationale: 'ประยุกต์ ∫ v dt = s กับกราฟความเร่งคงที่เพื่อสร้างสมการ SUVAT ทั้ง 5 สูตร',
      },
    ],
    takeaways: [
      {
        id: 'tk-math-int-1',
        text: 'สำหรับ Indefinite Integral อย่าลืม + C เสมอ! ถ้าโจทย์ให้เงื่อนไขขอบ (เช่น กราฟผ่านจุด (1, 5)) ให้แทนหาค่า C ก่อนตอบ!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'math-ch-kinematics': {
    nodeId: 'math-ch-kinematics',
    bigPicture:
      'บทประยุกต์รวมเรขาคณิตวิเคราะห์ ($d$ ระหว่างจุด–เส้นตรง), จลศาสตร์พื้นที่ใต้กราฟ $v$–$t$, และสถิติ–ความน่าจะเป็นเพื่อการตัดสินใจภายใต้ความไม่แน่นอน',
    subtopicOutline: [
      {
        id: 'out-math-km-1',
        title: '1. สมการ SUVAT จากพื้นที่คางหมู $v$–$t$ & รอก',
        summary: 'ไม่ต้องจำ 5 สูตรลอยๆ — ทั้งหมดออกมาจากความชัน $a$ และพื้นที่ $\\frac{1}{2}(u+v)t$',
        linkedNodeId: 'math-sub-suvat',
        figureKey: 'math-suvat',
        figureCaption: 'กราฟความเร็ว-เวลาและแรงตึงเชือกในระบบรอก',
      },
      {
        id: 'out-math-km-2',
        title: '2. ภาคตัดกรวยจากทางเดินจุด (Locus Proof)',
        summary: 'พิสูจน์ $y^2 = 4px$ ($PF=PM$), วงรี ($a^2=b^2+c^2$) และไฮเพอร์โบลา ($c^2=a^2+b^2$)',
        linkedNodeId: 'math-sub-conics',
        figureKey: 'math-conics-locus',
        figureCaption: 'เรขาคณิตวงรีและพาราโบลาจากจุดโฟกัส',
      },
      {
        id: 'out-math-km-3',
        title: '3. ความน่าจะเป็น ทวินาม & โค้งปกติ Z',
        summary: 'การนับ $nCr = nPr/r!$, $P(A|B)$, และแปลงค่ามาตรฐาน $Z = (x-\\mu)/\\sigma$',
        linkedNodeId: 'math-sub-prob-stats',
        figureKey: 'math-prob-normal',
        figureCaption: 'กฎ 68–95–99.7% และสมมาตรการนับ',
      },
    ],
    whatsNext: [
      {
        id: 'next-math-km',
        label: 'ทบทวนกลศาสตร์ในฟิสิกส์',
        targetNodeId: 'phys-sub-energy-momentum',
        rationale: 'เชื่อม SUVAT v² = u² + 2as เข้ากับสมการพลังงานจลน์ ½mv² ในฟิสิกส์',
      },
    ],
    takeaways: [
      {
        id: 'tk-math-km-1',
        text: 'จุดร่วมของ SUVAT, ภาคตัดกรวย และโค้งปกติ Z คือการแปลงระบบพิกัด (หรือตัวแปร t, จุดศูนย์กลาง (h,k), ค่า μ,σ) ให้เหลือรูปมาตรฐานที่อ่านคำตอบได้ทันที!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'math-sub-suvat': {
    nodeId: 'math-sub-suvat',
    bigPicture:
      'สมการเคลื่อนที่ความเร่งคงตัวทั้ง 5 สูตรเกิดจากเรขาคณิตของกราฟ $v$–$t$ เพียงรูปเดียว ($a$ = ความชัน, $s$ = พื้นที่คางหมู) และในระบบรอกเชือกไม่ยืด แยกสมการ $F=ma$ ของแต่ละก้อนแล้วบวกตัดแรงตึง $T$',
    subtopicOutline: [
      {
        id: 'out-math-suv-1',
        title: '1. กราฟ $v$–$t$ $\\implies$ พิสูจน์ SUVAT ทั้ง 5 สูตร',
        summary: '$a = \\frac{v-u}{t}$ (ชัน) คู่กับ $s = \\frac{1}{2}(u+v)t$ (พื้นที่) เมื่อกำจัดตัวแปรได้ $ut+\\frac{1}{2}at^2$ และ $v^2=u^2+2as$',
        figureKey: 'math-suvat',
        figureCaption: 'กราฟ v–t รูปสี่เหลี่ยมคางหมูและแผนภาพรอกมวลคล้อง',
      },
      {
        id: 'out-math-suv-2',
        title: '2. ระบบรอกลื่นเชือกไม่ยืด (Connected Particles)',
        summary: 'ตั้งสมการแยกก้อน $m_2g - T = m_2a$ กับ $T - m_1g = m_1a$ แล้วบวกกันหาความเร่ง $a$ ก่อนแทนหา $T$',
      },
    ],
    whatsNext: [
      {
        id: 'next-math-suv',
        label: 'ภาคตัดกรวยจากทางเดินจุด',
        targetNodeId: 'math-sub-conics',
        rationale: 'ขยายการวิเคราะห์สมการกำลังสองในวิถีการเคลื่อนที่สู่เรขาคณิตพาราโบลา วงรี และไฮเพอร์โบลา',
      },
    ],
    takeaways: [
      {
        id: 'tk-math-suv-1',
        text: 'สำหรับโจทย์รอกลื่นที่เอามวลแขวนคนละฝั่ง แรงดึงที่กระทำต่อ “ตัวรอกเอง” เท่ากับ 2T (ไม่ใช่น้ำหนักรวมมวล เมื่อมวลกำลังเร่ง a ≠ 0 เพราะ 2T < (m₁+m₂)g!)',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'math-sub-conics': {
    nodeId: 'math-sub-conics',
    bigPicture:
      'ทุกสมการภาคตัดกรวยพิสูจน์จากสูตรระยะทางระหว่างจุด: พาราโบลา ($PF=PM$), วงรี ($PF_1+PF_2=2a$ ให้สามเหลี่ยมจุดยอดโท $a^2=b^2+c^2$) และไฮเพอร์โบลา ($|PF_1-PF_2|=2a$ ให้ $c^2=a^2+b^2$)',
    subtopicOutline: [
      {
        id: 'out-math-con-1',
        title: '1. พาราโบลา $y^2 = 4px$ จากนิยาม $PF = PM$',
        summary: 'ยกกำลังสองสมการระยะถึงโฟกัส $(p,0)$ กับเส้นไดเรกทริกซ์ $x=-p$; Latus Rectum ยาว $|4p|$ เสมอ',
        figureKey: 'math-conics-locus',
        figureCaption: 'พิสูจน์ a² = b² + c² ของวงรี และระยะ PF = PM ของพาราโบลา',
      },
      {
        id: 'out-math-con-2',
        title: '2. วงรี ($a^2=b^2+c^2$) vs ไฮเพอร์โบลา ($c^2=a^2+b^2$)',
        summary: 'วงรีค่า $a$ ยาวสุดและแกนเอกอยู่ใต้ตัวส่วนมากกว่า; ไฮเพอร์โบลาค่า $c$ ยาวสุดและแกนตามขวางอยู่หน้าเครื่องหมาย $+$',
      },
    ],
    whatsNext: [
      {
        id: 'next-math-con',
        label: 'ความน่าจะเป็น & โค้งปกติ Z',
        targetNodeId: 'math-sub-prob-stats',
        rationale: 'ก้าวสู่บทสถิติความน่าจะเป็นที่เป็นตัวเก็บคะแนนหลักใน A-Level คณิต 1',
      },
    ],
    takeaways: [
      {
        id: 'tk-math-con-1',
        text: 'วิธีแยกวงรีกับไฮเพอร์โบลาในพริบตา: วงรีตัว a² เป็นตัวส่วนที่ใหญ่กว่า (อยู่ใต้ x หรือ y ก็ได้), แต่ไฮเพอร์โบลาตัว a² คือตัวส่วนของพจน์ที่เป็นบวก (+) เสมอ แม้ค่าน้อยกว่า b² ก็ตาม!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'math-sub-prob-stats': {
    nodeId: 'math-sub-prob-stats',
    bigPicture:
      'การนับ $C(n,r) = P(n,r)/r!$ ตัดการเรียงซ้ำออกอย่างเป็นระบบ ส่วนสถิติการแจกแจงปกติแปลงค่า $Z = (X-\\mu)/\\sigma$ เพื่อเทียบพื้นที่มาตรฐานเดียว (68–95–99.7%) และ $S.D.$ วัดการกระจายโดยไม่หักล้างบวกลบ',
    subtopicOutline: [
      {
        id: 'out-math-ps-1',
        title: '1. ทำไม $nCr = \\frac{nPr}{r!}$ & เงื่อนไข $P(A|B)$',
        summary: 'หารด้วย $r!$ เพื่อยุบกลุ่มลำดับซ้ำ; $P(A|B) = \\frac{P(A\\cap B)}{P(B)}$ เพราะเงื่อนไข $B$ บีบ Sample Space ลง',
      },
      {
        id: 'out-math-ps-2',
        title: '2. โค้งปกติ $Z = \\frac{x-\\mu}{\\sigma}$ & กฎ 68–95–99.7%',
        summary: 'ปรับข้อมูลใดๆ ให้ $\\mu=0, \\sigma=1$; $\\pm 1\\sigma \\approx 68\\%$, $\\pm 2\\sigma \\approx 95\\%$, $\\pm 3\\sigma \\approx 99.7\\%$',
        figureKey: 'math-prob-normal',
        figureCaption: 'สมมาตรการนับ nCr และพื้นที่ใต้โค้งปกติมาตรฐาน Z',
      },
      {
        id: 'out-math-ps-3',
        title: '3. ทวินาม $X\\sim B(n,p)$ & สมบัติ $\\sigma^2$',
        summary: 'เปลี่ยนข้อมูล $Y = aX + b$: ค่าเฉลี่ย $\\bar{y} = a\\bar{x} + b$ แต่ $S.D.$ ขยายเฉพาะ $|a|$ ($\\sigma_Y = |a|\\sigma_X$ — ไม่ขึ้นกับ $+b$!)',
      },
    ],
    whatsNext: [
      {
        id: 'next-math-ps',
        label: 'ทบทวนจลศาสตร์แก๊ส Boltzmann',
        targetNodeId: 'chem-sub-arrhenius',
        rationale: 'สังเกตความคล้ายของการแจกแจงทางสถิติในคณิตศาสตร์กับ Maxwell-Boltzmann ในเคมี',
      },
    ],
    takeaways: [
      {
        id: 'tk-math-ps-1',
        text: 'การบวกคะแนนเพิ่มทุกคนเท่าๆ กัน (+10 คะแนน) จะทำให้ค่าเฉลี่ย x̄, มัธยฐาน, ฐานนิยม เพิ่มขึ้น 10 แต่ “S.D. และความแปรปรวนยังคงเท่าเดิมเป๊ะ!”',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },
};

export const MATH_CURRICULUM_FORMULAS: FormulaEntry[] = [
  {
    id: 'fm-math-quad-proof',
    nodeId: 'math-sub-sets-logic-real',
    subject: 'math1',
    title: 'Quadratic Formula (Completing the Square Proof) & Equivalence',
    latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\qquad (p \\to q) \\equiv (\\sim p \\lor q) \\equiv (\\sim q \\to \\sim p)',
    variables: [
      { symbol: 'a,\\;b,\\;c', name: 'สัมประสิทธิ์สมการกำลังสอง ($a \\ne 0$)', unit: 'จำนวนจริง' },
      { symbol: '\\Delta', name: 'ดิสคริมิแนนต์ $b^2 - 4ac$ (ชี้จำนวนรากจริง)', unit: 'จำนวนจริง' },
    ],
    derivationSteps: [
      {
        step: 'หารตลอด $ax^2 + bx + c = 0$ ด้วย $a \\ne 0$ แล้วบวก $(b/2a)^2$ ทั้งสองฝั่งเพื่อเติมกำลังสองสมบูรณ์',
        latex: '\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2}{4a^2} - \\frac{c}{a} = \\frac{b^2 - 4ac}{4a^2}',
      },
      {
        step: 'ถอดรากที่สองใส่ $\\pm$ แล้วย้าย $\\frac{b}{2a}$ ไปลบฝั่งขวา จะได้สูตรคำตอบทั่วไปทันที',
        latex: 'x = -\\frac{b}{2a} \\pm \\frac{\\sqrt{b^2 - 4ac}}{2a} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      },
    ],
    conditionsAndTraps: [
      {
        condition: '$a \\ne 0$ และสมการมีรากจริงก็ต่อเมื่อ $\\Delta = b^2 - 4ac \\ge 0$; ผลบวกราก $= -b/a$, ผลคูณราก $= c/a$',
        examTrap: 'ใช้สูตรอสมการ $\\frac{P(x)}{Q(x)} \\ge 0$ แล้วคูณ $Q(x)$ ไขว้ขึ้นไป! ห้ามคูณไขว้ตัวแปรที่ไม่รู้เครื่องหมายเด็ดขาด ต้องย้ายมาลบฝั่งเดียวกัน',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-math-log-rules',
    nodeId: 'math-sub-expo-log',
    subject: 'math1',
    title: 'Logarithm Change of Base & Euler Constant e',
    latex: '\\log_b(x) = \\frac{\\log_a(x)}{\\log_a(b)}, \\qquad e = \\lim_{n \\to \\infty}\\left(1 + \\frac{1}{n}\\right)^n \\approx 2.71828',
    variables: [
      { symbol: 'a,\\;b', name: 'ฐานของลอการิทึม ($a, b > 0$ และ $\\ne 1$)', unit: 'จำนวนจริงบวก' },
      { symbol: 'x', name: 'อาร์กิวเมนต์หลัง $\\log$ ($x > 0$ เท่านั้น)', unit: 'จำนวนจริงบวก' },
    ],
    derivationSteps: [
      {
        step: 'สมมติให้ $y = \\log_b(x)$ แปลว่า $b^y = x$ จากนั้นใส่ $\\log_a$ ทั้งสองข้างของสมการ',
        latex: '\\log_a(b^y) = \\log_a(x) \\implies y\\log_a(b) = \\log_a(x) \\implies y = \\frac{\\log_a(x)}{\\log_a(b)}',
      },
      {
        step: 'ดอกเบี้ยทบต้น 100% แบ่งจ่ายถี่อนันต์ $n\\to\\infty$ ลู่เข้าค่าคงตัว $e$ ซึ่งให้ความชัน $\\frac{d}{dx}(e^x) = e^x$',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'หลังลอการิทึมต้อง $> 0$ และฐาน $> 0, \\ne 1$; สำหรับอสมการถ้าฐาน $0 < a < 1$ ต้องกลับเครื่องหมายอสมการตอนปลด',
        examTrap: 'แก้สมการ $\\log_2(x-1) + \\log_2(x-3) = 3$ แล้วได้ $x = 5, -1$ เผลอตอบ $-1$ ด้วย (ต้องทิ้ง $-1$ เพราะทำให้หลัง log ติดลบ!)',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-math-trig-compound',
    nodeId: 'math-sub-trig-matrix',
    subject: 'math1',
    title: 'Unit Circle Identity & Double-Angle Derivation',
    latex: '\\sin^2\\theta + \\cos^2\\theta = 1, \\qquad \\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta',
    variables: [
      { symbol: '\\theta', name: 'มุมหมุนทวนเข็มนาฬิกาบนวงกลม 1 หน่วย', unit: 'rad (หรือ deg)' },
      { symbol: '(\\cos\\theta,\\;\\sin\\theta)', name: 'พิกัด $(x, y)$ ของจุดปลายส่วนโค้ง', unit: 'ไร้หน่วย' },
    ],
    derivationSteps: [
      {
        step: 'จุดปลายมุม $\\theta$ บนวงกลม $x^2 + y^2 = 1$ มีพิกัด $(\\cos\\theta, \\sin\\theta)$ จึงได้ $\\cos^2\\theta + \\sin^2\\theta = 1$ ทันที',
      },
      {
        step: 'แทน $\\alpha = \\beta = \\theta$ ในสูตร $\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$ แล้วใช้ $\\cos^2\\theta + \\sin^2\\theta = 1$ แปลงเป็น 3 รูป',
        latex: '\\cos 2\\theta = \\cos^2\\theta - (1 - \\cos^2\\theta) = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'สูตร $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ นิยามเฉพาะ $\\cos\\theta \\ne 0$ ($\theta \\ne \\frac{\\pi}{2} + n\\pi$)',
        examTrap: 'ถอดราก $\\sqrt{1 - \\cos^2\\theta} = \\sin\\theta$ เลยโดยไม่เช็กจตุภาค (Quadrant)! ต้องเป็น $|\\sin\\theta|$ (เช่น $\\theta \\in (\\pi, 2\\pi)$ ค่า $\\sin\\theta$ ติดลบ!)',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-math-matrix-det',
    nodeId: 'math-sub-trig-matrix',
    subject: 'math1',
    title: 'Matrix Inverse & Vector Geometric Products',
    latex: 'A^{-1} = \\frac{1}{\\det A}\\operatorname{adj}(A), \\qquad \\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|\\cos\\theta, \\qquad |\\vec{u}\\times\\vec{v}| = |\\vec{u}||\\vec{v}|\\sin\\theta',
    variables: [
      { symbol: '\\det A', name: 'ดีเทอร์มิแนนต์ (อัตราขยายพื้นที่/ปริมาตร)', unit: 'สเกลาร์' },
      { symbol: '\\vec{u}\\cdot\\vec{v}', name: 'ผลคูณเชิงสเกลาร์ (Scalar / Dot Product)', unit: 'สเกลาร์' },
      { symbol: '\\vec{u}\\times\\vec{v}', name: 'ผลคูณเชิงเวกเตอร์ตั้งฉาก 2 เวกเตอร์', unit: 'เวกเตอร์ 3D' },
    ],
    derivationSteps: [
      {
        step: 'เมทริกซ์ $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ พาสี่เหลี่ยมฐาน $(1,0), (0,1)$ ไปเป็นด้านขนานขนาด $|ad - bc| = |\\det A|$; ถ้า $\\det A = 0$ พื้นที่ยุบเหลือ 0 จึงย้อน $A^{-1}$ ไม่ได้',
      },
      {
        step: 'ใน $\\mathbb{R}^3$ ใช้กฎของโคไซน์กับสามเหลี่ยมเวกเตอร์ $|\\vec{u}-\\vec{v}|^2 = |\\vec{u}|^2 + |\\vec{v}|^2 - 2|\\vec{u}||\\vec{v}|\\cos\\theta$ พิสูจน์ $\\vec{u}\\cdot\\vec{v} = u_1v_1 + u_2v_2 + u_3v_3$',
      },
    ],
    conditionsAndTraps: [
      {
        condition: '$A^{-1}$ มีจริง $\\iff \\det A \\ne 0$; กฎ $\\det(kA) = k^n\\det(A)$ เมื่อ $A$ เป็นเมทริกซ์มิติ $n\\times n$',
        examTrap: 'คูณเมทริกซ์ $AB = BA$ สลับที่กัน! เมทริกซ์ไม่สลับที่ และ $(AB)^{-1} = B^{-1}A^{-1}$ ต้องสลับลำดับตอนกระจายอินเวอร์ส!',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-math-riemann-ftc',
    nodeId: 'math-sub-integration',
    subject: 'math1',
    title: 'Riemann Sum & Fundamental Theorem of Calculus',
    latex: '\\int_a^b f(x)\\,dx = \\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i)\\Delta x = F(b) - F(a)',
    variables: [
      { symbol: 'f(x)', name: 'ฟังก์ชันต่อเนื่องบนช่วง $[a, b]$', unit: 'ความสูงแท่ง' },
      { symbol: '\\Delta x', name: 'ความกว้างแต่ละแท่งสี่เหลี่ยม $(b-a)/n$', unit: 'หน่วย x' },
      { symbol: 'F(x)', name: 'ปฏิยานุพันธ์ (Antiderivative) โดย $F\'(x) = f(x)$', unit: 'พื้นที่สะสม' },
    ],
    derivationSteps: [
      {
        step: 'นิยามพื้นที่สะสม $A(x) = \\int_a^x f(t)\\,dt$: เมื่อเพิ่มความกว้าง $h$ พื้นที่ส่วนต่าง $\\Delta A = A(x+h) - A(x) \\approx f(x)\\cdot h$',
      },
      {
        step: 'หารด้วย $h$ แล้วส่ง $h\\to 0$ ได้ $A\'(x) = f(x)$ แปลว่า $A(x) = F(x) + C$ โดย $A(a) = 0 \\implies C = -F(a)$',
        latex: '\\int_a^b f(x)\\,dx = A(b) = F(b) - F(a)',
      },
    ],
    conditionsAndTraps: [
      {
        condition: '$F(b) - F(a)$ คิดค่าพื้นที่สุทธิ (Net Signed Area: เหนือแกน $+$, ใต้แกน $-$); ถ้าหาพื้นที่เรขาคณิตต้องแยกจุดตัดแกน $x$',
        examTrap: 'อินทิเกรตข้ามจุดที่ $f(x)$ ไม่ต่อเนื่อง (เช่น $\\int_{-1}^1 \\frac{1}{x^2}\\,dx$) หรือลืมสลับเป็น $\\int (y_{\\text{top}} - y_{\\text{bottom}})\\,dx$',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-math-series-annuity',
    nodeId: 'math-sub-integration',
    subject: 'math1',
    title: 'Geometric Series Proof (Sn − rSn) & Annuity Value',
    latex: 'S_n = \\frac{a_1(1 - r^n)}{1 - r}, \\qquad S_{\\infty} = \\frac{a_1}{1 - r} \\;(|r| < 1)',
    variables: [
      { symbol: 'a_1', name: 'พจน์แรกของลำดับเรขาคณิต (หรืองวดแรกหลังทบต้น)', unit: 'ตามบริบท' },
      { symbol: 'r', name: 'อัตราส่วนร่วม ($1 + i$ ในโจทย์ดอกเบี้ยทบต้น)', unit: 'ไร้หน่วย' },
      { symbol: 'n', name: 'จำนวนพจน์หรือจำนวนงวดทั้งหมด', unit: 'จำนวนเต็มบวก' },
    ],
    derivationSteps: [
      {
        step: 'เขียนผลบวก $S_n = a_1 + a_1 r + a_1 r^2 + \\dots + a_1 r^{n-1}$ แล้วคูณ $r$ ทั้งสมการ',
        latex: 'rS_n = a_1 r + a_1 r^2 + \\dots + a_1 r^n',
      },
      {
        step: 'จับสมการแรกลบสมการที่สอง พจน์กลางตัดกันหมด: $(1 - r)S_n = a_1(1 - r^n) \\implies S_n = \\frac{a_1(1-r^n)}{1-r}$',
      },
    ],
    conditionsAndTraps: [
      {
        condition: '$S_\\infty$ ลู่เข้าหาค่าได้เฉพาะเมื่อ $|r| < 1$ เท่านั้น; สูตร $S_n$ ด้านบนใช้ได้เมื่อ $r \\ne 1$',
        examTrap: 'โจทย์ดอกเบี้ย “ฝากต้นงวด” vs “ฝากปลายงวด” จำนวนครั้งที่ได้ดอกเบี้ยต่างกัน 1 งวด ($a_1 = R(1+i)$ vs $R$)! ต้องวาดไทม์ไลน์ก่อนแทนสูตร',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-math-suvat-area',
    nodeId: 'math-sub-suvat',
    subject: 'math1',
    title: 'Constant Acceleration SUVAT (Trapezium Graph Proof)',
    latex: 'v = u + at, \\qquad s = \\frac{1}{2}(u+v)t = ut + \\frac{1}{2}at^2, \\qquad v^2 = u^2 + 2as',
    variables: [
      { symbol: 's', name: 'การกระจัด (Displacement — วัดมีทิศ)', unit: 'm' },
      { symbol: 'u,\\;v', name: 'ความเร็วต้น และความเร็วปลาย', unit: 'm s⁻¹' },
      { symbol: 'a,\\;t', name: 'ความเร่งคงที่ และช่วงเวลา', unit: 'm s⁻² , s' },
    ],
    derivationSteps: [
      {
        step: 'กราฟ $v$–$t$ ความเร่งคงที่เป็นเส้นตรง: ความชัน $a = \\frac{v-u}{t} \\implies v = u + at$',
      },
      {
        step: 'พื้นที่สี่เหลี่ยมคางหมูใต้กราฟคือระยะกระจัด $s = \\frac{u+v}{2}t$ เมื่อแทน $v=u+at$ ได้ $s = ut + \\frac{1}{2}at^2$',
      },
      {
        step: 'แทน $t = \\frac{v-u}{a}$ ลงในพื้นที่คางหมูได้ $s = \\frac{(v+u)(v-u)}{2a} \\implies v^2 = u^2 + 2as$',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'ใช้ได้เฉพาะการเคลื่อนที่ในแนวเส้นตรงที่มี “ความเร่ง $a$ คงตัวทั้งขนาดและทิศ” เท่านั้น',
        examTrap: 'ใช้สูตร $s$ แล้วเข้าใจว่าคือ “ระยะทางทั้งหมด” เมื่อวัตถุโยนขึ้นแล้ววกกลับลงมา! ถ้ากลับทิศต้องแยกขาขึ้นและขาลงก่อนเสมอ',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-math-conics-locus',
    nodeId: 'math-sub-conics',
    subject: 'math1',
    title: 'Conic Sections Locus Equations & Focus Relation',
    latex: 'y^2 = 4px, \\qquad \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\;(a^2=b^2+c^2), \\qquad \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1 \\;(c^2=a^2+b^2)',
    variables: [
      { symbol: 'p', name: 'ระยะจากจุดยอดถึงโฟกัสของพาราโบลา ($\\text{LR}=|4p|$)', unit: 'หน่วยยาว' },
      { symbol: 'a,\\;b,\\;c', name: 'ครึ่งแกนเอก/ขวาง, ครึ่งแกนโท/สังยุค, และระยะโฟกัส', unit: 'หน่วยยาว' },
    ],
    derivationSteps: [
      {
        step: 'พาราโบลา ($PF=PM$): $\\sqrt{(x-p)^2+y^2} = |x+p|$ ยกกำลังสองตัด $x^2+p^2$ ออกได้ $y^2 = 4px$',
      },
      {
        step: 'วงรี ($PF_1+PF_2=2a$): เมื่อจุด $P$ อยู่ยอดบนสุด $(0,b)$ ระยะถึงโฟกัส $(\\pm c,0)$ ยาวเท่ากันคือ $a$ จากพีทาโกรัสสามเหลี่ยมกลางได้ $a^2 = b^2 + c^2$',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'วงรีแกนเอกตามด้านตัวส่วนที่ “ใหญ่กว่า” ($a > b$); ไฮเพอร์โบลาแกนตามขวางอยู่หน้าเครื่องหมาย $+$ เสมอ ($c > a$)',
        examTrap: 'จัดรูปสมการทั่วไป $Ax^2 + Cy^2 + Dx + Ey + F = 0$ ด้วยกำลังสองสมบูรณ์แล้วลืมคูณตัวเลข $A$ หรือ $C$ ที่ดึงออกเข้าฝั่งขวา!',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-math-prob-normal',
    nodeId: 'math-sub-prob-stats',
    subject: 'math1',
    title: 'Counting Symmetry, Conditional Prob & Normal Z-Score',
    latex: '\\binom{n}{r} = \\frac{n!}{r!(n-r)!}, \\qquad P(A|B) = \\frac{P(A\\cap B)}{P(B)}, \\qquad Z = \\frac{X - \\mu}{\\sigma}',
    variables: [
      { symbol: '\\binom{n}{r}', name: 'จำนวนวิธีจัดหมู่เลือก $r$ ชิ้นจาก $n$ ชิ้น (ไม่สนลำดับ)', unit: 'วิธี' },
      { symbol: 'P(A|B)', name: 'ความน่าจะเป็นที่จะเกิด $A$ เมื่อรู้ว่าเกิด $B$ แล้ว', unit: '[0, 1]' },
      { symbol: 'Z,\\;\\mu,\\;\\sigma', name: 'ค่ามาตรฐาน Z, ค่าเฉลี่ยประชากร, ส่วนเบี่ยงเบนมาตรฐาน', unit: 'ไร้หน่วย , ตาม X' },
    ],
    derivationSteps: [
      {
        step: 'การเรียง $P(n,r) = \\frac{n!}{(n-r)!}$ นับทุกวิธีที่ $r$ ชิ้นสลับกันเองได้ $r!$ แบบ จึงหาร $r!$ ออกได้ $\\binom{n}{r} = \\frac{P(n,r)}{r!}$',
      },
      {
        step: 'แปลงเชิงเส้น $Z = \\frac{X - \\mu}{\\sigma}$ ย้ายจุดศูนย์กลางไปที่ $0$ และปรับสเกลให้ $S.D. = 1$ จึงใช้ตารางพื้นที่มาตรฐานเดียวกันได้หมด (68% ใน $\\pm 1\\sigma$, 95% ใน $\\pm 2\\sigma$)',
      },
    ],
    conditionsAndTraps: [
      {
        condition: '$\\mu$ และ $\\sigma$ ใน $Z$ แทนค่าเฉลี่ยและส่วนเบี่ยงเบน (ไม่ใช่ความแปรปรวน $\\sigma^2$!)',
        examTrap: 'ใช้ค่า $\\sigma^2$ มาหารใน $Z = (x-\\mu)/\\sigma$ โดยลืมถอดรูท (เช่น โจทย์ให้ $X \\sim N(50, 16)$ ต้องใช้ $\\sigma = \\sqrt{16} = 4$ ไม่ใช่ 16!)',
      },
    ],
    createdAt: NOW,
  },
];

export const MATH_CURRICULUM_VISUALS: Record<string, VisualAid[]> = {
  'math-ch-algebra': [
    {
      id: 'vis-math-ch-alg',
      nodeId: 'math-ch-algebra',
      sectionKey: 'overview',
      title: 'Completing the Square Proof & Inverse Reflection eˣ ↔ ln x',
      caption: 'What to look for: การเติมกำลังสองสมบูรณ์พิสูจน์สูตรรากกำลังสอง และฟังก์ชัน eˣ กับ ln x สะท้อนสมมาตรข้ามเส้น y = x',
      sourceType: 'svg_generated',
      svgPresetId: 'math-algebra-log',
      attribution: 'Synapse Diagram Engine • Pure Algebra & Functions',
      pinned: true,
      queryUsed: 'completing the square proof inverse function exponential log',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'math-sub-sets-logic-real': [
    {
      id: 'vis-math-slr',
      nodeId: 'math-sub-sets-logic-real',
      sectionKey: 'formula',
      title: 'Quadratic Root Geometric Proof & Discriminant Regions',
      caption: 'What to look for: เติม (b/2a)² เพื่อสร้างกำลังสองสมบูรณ์และดูว่า b²−4ac ชี้จำนวนจุดตัดแกน x',
      sourceType: 'svg_generated',
      svgPresetId: 'math-algebra-log',
      attribution: 'Synapse Diagram Engine • Real Numbers & Quadratics',
      pinned: true,
      queryUsed: 'quadratic formula completing square discriminant',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'math-sub-expo-log': [
    {
      id: 'vis-math-expo-log',
      nodeId: 'math-sub-expo-log',
      sectionKey: 'overview',
      title: 'Exponential–Logarithm Mirror Across y = x',
      caption: 'What to look for: โดเมนและเรนจ์สลับข้างกันผ่านเส้น y = x ทำให้อาร์กิวเมนต์หลัง log ต้อง > 0 เสมอ',
      sourceType: 'svg_generated',
      svgPresetId: 'math-algebra-log',
      attribution: 'Synapse Diagram Engine • Exponential & Logarithms',
      pinned: true,
      queryUsed: 'exponential logarithm inverse mirror graph',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'math-sub-trig-matrix': [
    {
      id: 'vis-math-trig-matrix',
      nodeId: 'math-sub-trig-matrix',
      sectionKey: 'formula',
      title: 'Unit Circle Pythagoras Proof & |det A| Area Transform',
      caption: 'What to look for: สามเหลี่ยมมุมฉากบนวงกลม 1 หน่วยพิสูจน์ sin²θ + cos²θ = 1 และ |det A| วัดพื้นที่สี่เหลี่ยมด้านขนาน',
      sourceType: 'svg_generated',
      svgPresetId: 'math-trig-matrix',
      attribution: 'Synapse Diagram Engine • Trigonometry & Matrices',
      pinned: true,
      queryUsed: 'unit circle trigonometry matrix determinant area',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'math-ch-calculus': [
    {
      id: 'vis-math-ch-calc',
      nodeId: 'math-ch-calculus',
      sectionKey: 'overview',
      title: 'Riemann Sum Integral & Tangent Derivative Duality',
      caption: 'What to look for: ซอยความกว้าง Δx → 0 ให้พื้นที่อินทิกรัล ขณะที่บีบคอร์ด h → 0 ให้ความชันเส้นสัมผัส',
      sourceType: 'svg_generated',
      svgPresetId: 'math-integral-series',
      attribution: 'Synapse Diagram Engine • Calculus & Series',
      pinned: true,
      queryUsed: 'riemann sum definite integral geometric series proof',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'math-sub-integration': [
    {
      id: 'vis-math-integration',
      nodeId: 'math-sub-integration',
      sectionKey: 'formula',
      title: 'Riemann Rectangles (∫f(x)dx) & Geometric Series Sn − rSn',
      caption: 'What to look for: ยิ่งซอย Δx แคบลงความคลาดเคลื่อนยิ่งเข้าใกล้ 0 และจับ Sn − rSn ตัดพจน์กลางของอนุกรมเรขาคณิต',
      sourceType: 'svg_generated',
      svgPresetId: 'math-integral-series',
      attribution: 'Synapse Diagram Engine • Integration & Series',
      pinned: true,
      queryUsed: 'riemann integral rectangles geometric series cancellation',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'math-ch-kinematics': [
    {
      id: 'vis-math-ch-kin',
      nodeId: 'math-ch-kinematics',
      sectionKey: 'overview',
      title: 'Velocity–Time Trapezium Area & Connected Pulley System',
      caption: 'What to look for: พื้นที่คางหมูใต้กราฟ v–t พิสูจน์สมการ SUVAT และเชือกไม่ยืดบังคับให้ขนาดความเร่งเท่ากัน',
      sourceType: 'svg_generated',
      svgPresetId: 'math-suvat',
      attribution: 'Synapse Diagram Engine • Kinematics & Applied Geometry',
      pinned: true,
      queryUsed: 'velocity time graph suvat pulley system',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'math-sub-suvat': [
    {
      id: 'vis-math-suvat',
      nodeId: 'math-sub-suvat',
      sectionKey: 'formula',
      title: 'SUVAT Trapezium Derivation & Connected Pulleys',
      caption: 'What to look for: ความชันกราฟ v–t คือความเร่ง a = (v−u)/t และพื้นที่สี่เหลี่ยมคางหมูคือระยะกระจัด s = ½(u+v)t',
      sourceType: 'svg_generated',
      svgPresetId: 'math-suvat',
      attribution: 'Synapse Diagram Engine • Mechanics Kinematics',
      pinned: true,
      queryUsed: 'suvat velocity time trapezium area pulley tension',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'math-sub-conics': [
    {
      id: 'vis-math-conics',
      nodeId: 'math-sub-conics',
      sectionKey: 'formula',
      title: 'Ellipse Triangle Proof (a² = b² + c²) & Parabola Locus',
      caption: 'What to look for: สามเหลี่ยมที่จุดยอดแกนโทพิสูจน์ a² = b² + c² ของวงรี และระยะ PF = PM สร้างสมการ y² = 4px',
      sourceType: 'svg_generated',
      svgPresetId: 'math-conics-locus',
      attribution: 'Synapse Diagram Engine • Conic Sections',
      pinned: true,
      queryUsed: 'ellipse foci triangle theorem parabola directrix',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'math-sub-prob-stats': [
    {
      id: 'vis-math-prob-stats',
      nodeId: 'math-sub-prob-stats',
      sectionKey: 'overview',
      title: 'Empirical Rule (68–95–99.7%), Z-Score & nCr Symmetry',
      caption: 'What to look for: การแปลง Z = (x − μ)/σ ปรับทุกโค้งปกติสู่ตารางเดียวกัน และหาร r! ใน nCr เพื่อตัดการจัดลำดับซ้ำ',
      sourceType: 'svg_generated',
      svgPresetId: 'math-prob-normal',
      attribution: 'Synapse Diagram Engine • Probability & Statistics',
      pinned: true,
      queryUsed: 'normal distribution z score empirical rule combinations',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
};
