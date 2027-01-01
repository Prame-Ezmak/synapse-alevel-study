import type {
  FormulaEntry,
  NodeSourceMaterial,
  StructuredSummary,
  StudyNode,
  VisualAid,
} from '../types/study';

const NOW = 1766910000000;

export const PHYS_EXTRA_CHAPTER_NODES: StudyNode[] = [
  {
    id: 'phys-ch-em',
    parentId: 'subj-physics',
    subject: 'physics',
    kind: 'chapter',
    title: 'บทไฟฟ้าสถิต วงจร & แม่เหล็กไฟฟ้า',
    subtitle: 'Fields, Capacitors, DC Circuits & Faraday Induction',
    mastery: 'not_started',
    x: 860,
    y: 440,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'phys-ch-thermo-modern',
    parentId: 'subj-physics',
    subject: 'physics',
    kind: 'chapter',
    title: 'ความร้อน แก๊ส ควอนตัม & นิวเคลียร์',
    subtitle: 'First Law Thermo, Photoelectric & Nuclear Decay',
    mastery: 'not_started',
    x: 860,
    y: 640,
    collapsed: false,
    order: 3,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const PHYS_SUBTOPIC_NODES: StudyNode[] = [
  {
    id: 'phys-sub-energy-momentum',
    parentId: 'phys-ch-mechanics',
    subject: 'physics',
    kind: 'subtopic',
    title: 'งาน พลังงาน โมเมนตัม & การชน',
    subtitle: 'Work-Energy Integral, Impulse & Collisions',
    mastery: 'reviewing',
    x: 1490,
    y: -40,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'phys-sub-circular-shm',
    parentId: 'phys-ch-mechanics',
    subject: 'physics',
    kind: 'subtopic',
    title: 'การเคลื่อนที่วงกลม แรงโน้มถ่วง & SHM',
    subtitle: 'Centripetal Δv, Orbits & Harmonic Oscillators',
    mastery: 'reviewing',
    x: 1490,
    y: 110,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'phys-sub-waves-optics',
    parentId: 'phys-ch-waves',
    subject: 'physics',
    kind: 'subtopic',
    title: 'คลื่นกล คลื่นนิ่ง การแทรกสอด & เสียง',
    subtitle: 'Superposition, Double-Slit d·sinθ & Doppler',
    mastery: 'not_started',
    x: 1180,
    y: 200,
    collapsed: false,
    order: 0,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'phys-sub-light-lenses',
    parentId: 'phys-ch-waves',
    subject: 'physics',
    kind: 'subtopic',
    title: 'แสงเชิงเรขาคณิต กฎสเนลล์ & เลนส์–กระจก',
    subtitle: 'Huygens Refraction, TIR & Thin-Lens Proof',
    mastery: 'not_started',
    x: 1500,
    y: 260,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'phys-sub-electrostatics',
    parentId: 'phys-ch-em',
    subject: 'physics',
    kind: 'subtopic',
    title: 'ไฟฟ้าสถิต สนาม E ศักย์ V & ตัวเก็บประจุ',
    subtitle: 'Coulomb Field, V–Q Energy Area & Capacitors',
    mastery: 'not_started',
    x: 1180,
    y: 365,
    collapsed: false,
    order: 0,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'phys-sub-magnetism',
    parentId: 'phys-ch-em',
    subject: 'physics',
    kind: 'subtopic',
    title: 'แม่เหล็กไฟฟ้า กฎฟาราเดย์ เลนซ์ & AC',
    subtitle: 'Lorentz Force, Flux Change & Transformers',
    mastery: 'not_started',
    x: 1180,
    y: 520,
    collapsed: false,
    order: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'phys-sub-thermo',
    parentId: 'phys-ch-thermo-modern',
    subject: 'physics',
    kind: 'subtopic',
    title: 'ความร้อน ทฤษฎีจลน์แก๊ส & กฎข้อ 1 เทอร์โม',
    subtitle: 'Internal Energy U, W = PΔV & Processes',
    mastery: 'not_started',
    x: 1180,
    y: 675,
    collapsed: false,
    order: 0,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'phys-sub-quantum-nuclear',
    parentId: 'phys-ch-thermo-modern',
    subject: 'physics',
    kind: 'subtopic',
    title: 'ฟิสิกส์ควอนตัม โฟโตอิเล็กทริก & นิวเคลียร์',
    subtitle: 'Planck Slope h, de Broglie, E=mc² & Half-Life',
    mastery: 'not_started',
    x: 1500,
    y: 575,
    collapsed: false,
    order: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const PHYS_CURRICULUM_SOURCES: Record<string, NodeSourceMaterial> = {
  'phys-ch-mechanics': {
    nodeId: 'phys-ch-mechanics',
    sourceType: 'text',
    rawText: `ภาพรวมบทกลศาสตร์ (Mechanics): กฎนิวตัน งาน–พลังงาน โมเมนตัม & วงกลม

กฎข้อที่ 2 ของนิวตัน ΣF = d(mv)/dt คือต้นกำเนิดเดียวของกลศาสตร์เกือบทั้งหมด:
1. ถ้ามองเทียบกับ “ระยะทาง s” (คูณ Δx แล้วอินทิเกรต) ⇒ ได้ทฤษฎีงาน–พลังงาน (Work-Energy Theorem: W_net = ΔE_k)
2. ถ้ามองเทียบกับ “เวลา t” (คูณ Δt แล้วอินทิเกรต) ⇒ ได้ทฤษฎีการดลและกฎอนุรักษ์โมเมนตัม (Impulse J = Δp)
3. ถ้าแรงมีขนาดคงที่และตั้งฉากความเร็วตลอดเวลา ⇒ ได้การเคลื่อนที่วงกลม a_c = v²/r และหากแรงดึงกลับแปรผันตรงกับการกระจัดติดลบ (F = −kx) ⇒ ได้การเคลื่อนที่แบบ SHM!

[[fig:svg/phys-energy-circle|ภาพรวมที่มาสูตรกลศาสตร์: พื้นที่ใต้กราฟ F–x (Ek = ½mv²), สามเหลี่ยม Δv (ac = v²/r) และเฟส SHM]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-sub-inclined': {
    nodeId: 'phys-sub-inclined',
    sourceType: 'text',
    rawText: `พื้นเอียง การแตกแรง & การเคลื่อนที่แบบโพรเจกไทล์

1. ทำไมแตกแรงน้ำหนัก mg ลงพื้นเอียงแล้วได้ mg sin θ (ไม่ใช่ mg cos θ)?
ใช้สามเหลี่ยมคล้าย: น้ำหนัก mg ชี้ดิ่งลงตั้งฉากกับพื้นราบ ส่วนแนวตั้งฉากกับพื้นเอียงเอียงทำมุม θ จากแนวดิ่ง (สังเกตมุมยอดของสามเหลี่ยมมุมฉาก เมื่อพื้นเอียง θ → 0° แรงฉุดลงพื้นต้องเข้าใกล้ 0 ดังนั้นด้านฉุดลงพื้น = mg sin θ และด้านกดตั้งฉาก = mg cos θ!)
- แรงปฏิกิริยาตั้งฉาก R: เนื่องจากวัตถุไม่จมหรือลอยหลุดจากพื้นเอียง (a_⊥ = 0) จึงได้ R = mg cos θ (*ยกเว้นมีแรงดึงเฉียงช่วยยก!)
- แรงเสียดทาน F_f ≤ μ_s R: ทิศต้านความพยายามไถลเสมอ

[[fig:svg/phys-inclined|การแตกเวกเตอร์น้ำหนัก mg cos θ และ mg sin θ บนพื้นเอียง คู่กับวิถีโค้งโพรเจกไทล์]]

2. ที่มาของวิถีโพรเจกไทล์: หลักความเป็นอิสระของแกน x และ y
แรงโน้มถ่วง g ดึงลงในแนวดิ่ง (แกน y) เพียงแกนเดียว ไม่มีแรงกระทำในแนวราบ (a_x = 0):
- แนวราบ: v_x = u cos θ คงที่ตลอดเวลา ⇒ x = (u cos θ) t  ⇔  t = x / (u cos θ)
- แนวดิ่ง: a_y = −g คงที่ ⇒ y = (u sin θ) t − ½ g t²
เมื่อแทน t จากแกน x ลงในสมการ y จะเห็นที่มาว่าทำไมวิถีโค้งเป็นพาราโบลาคว่ำ:
  y = x tan θ − [g / (2 u² cos² θ)] x²`,
    highlights: [
      {
        id: 'hl-phys-1',
        text: 'a_x = 0',
        color: 'sky',
        createdAt: 1766718000000,
      },
    ],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-sub-energy-momentum': {
    nodeId: 'phys-sub-energy-momentum',
    sourceType: 'text',
    rawText: `งาน พลังงาน โมเมนตัม & การชน (ที่มาของ ½mv² และ m₁u₁ + m₂u₂)

1. พิสูจน์พลังงานจลน์ E_k = ½ m v² มาจากไหน?
เริ่มต้นจากแรงลัพธ์ F = ma และนิยามงาน W = ∫ F dx:
จากกฎลูกโซ่ a = dv/dt = (dv/dx)(dx/dt) = v (dv/dx)
ดังนั้น พื้นที่ใต้กราฟ F กับระยะทาง x เมื่อเร่งวัตถุมวล m จาก u → v คือ:
  W_net = ∫ F dx = ∫ m [v (dv/dx)] dx = m ∫(u→v) v dv = ½ m v² − ½ m u²
หรือสำหรับแรงคงที่ F = ma และ v² = u² + 2as ⇒ mas = ½mv² − ½mu² ⇒ Fs = ΔE_k!

[[fig:svg/phys-energy-circle|ซ้าย: พื้นที่ใต้กราฟแรง–ระยะทาง (สี่เหลี่ยม/คางหมู) ให้ทฤษฎีบทงาน–พลังงานจลน์ W = ½mv²]]

2. กฎอนุรักษ์พลังงานกล & แรงไม่คงรูป (แรงเสียดทาน)
แรงโน้มถ่วงและแรงสปริง (F = kx ⇒ พื้นที่กราฟสามเหลี่ยม = ½kx²) เป็นแรงอนุรักษ์ (Conservative Force) งานที่ทำไม่ขึ้นกับเส้นทาง จึงย้ายพลังงานศักย์ ΔE_p มาแลกเป็น ΔE_k ได้เต็มร้อย
แต่ถ้ามีแรงเสียดทาน f กระทำระหว่างทาง พลังงานส่วนหนึ่งจะเปลี่ยนเป็นความร้อน f·d:
  E_k1 + E_p1 − W_friction = E_k2 + E_p2

3. ที่มาของกฎอนุรักษ์โมเมนตัมจากกฎข้อ 3 ของนิวตัน
ระหว่างวัตถุ A และ B ชนกันในระบบปิด (ไม่มีแรงภายนอกสุทธิ):
จาก Action = −Reaction จะได้ F_(B→A) = −F_(A→B) ตลอดช่วงเวลาสัมผัส Δt เท่ากัน!
คูณ Δt ทั้งสองฝั่ง (การดล J = ∫ F dt = Δp):
  Δp_A = −Δp_B  ⇔  Δp_A + Δp_B = 0  ⇔  Σ p_ก่อนชน = Σ p_หลังชน
*จุดสำคัญ:* โมเมนตัมอนุรักษ์ใน “ทุกการชน” (ทั้งยืดหยุ่นและไม่ยืดหยุ่น) แต่พลังงานจลน์ E_k อนุรักษ์เฉพาะ “การชนแบบยืดหยุ่น (e = 1)” เท่านั้น ซึ่งลดรูปได้เป็นความเร็วสัมพัทธ์ u₁ − u₂ = v₂ − v₁!`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-sub-circular-shm': {
    nodeId: 'phys-sub-circular-shm',
    sourceType: 'text',
    rawText: `การเคลื่อนที่วงกลม, แรงโน้มถ่วงเคปเลอร์ & SHM

1. พิสูจน์ความเร่งสู่ศูนย์กลาง a_c = v²/r (ทำไมอัตราเร็วคงที่แต่ยังมีความเร่ง?)
แม้ขนาดความเร็ว v จะคงที่ แต่ “ทิศทาง” ของเวกเตอร์ v หมุนเปลี่ยนไปเป็นมุมเล็กๆ Δθ = (v Δt) / r ตลอดเวลา
นำเวกเตอร์ความเร็ว v₁ และ v₂ มาชนหางกัน จะได้สามเหลี่ยมฐานแคบที่คล้ายกับสามเหลี่ยมรัศมีวงกลม (มุมยอด Δθ เท่ากัน):
  |Δv| / v ≈ Δθ = v Δt / r  ⇒  a_c = lim(Δt→0) |Δv|/Δt = v² / r = ω² r
โดยทิศของ Δv ชี้เข้าหาจุดศูนย์กลางวงกลมเสมอ ดังนั้นแรงสู่ศูนย์กลางไม่ใช่แรงชนิดใหม่ แต่คือ “แรงลัพธ์ที่พุ่งเข้าศูนย์กลาง” (เช่น T, N, f หรือ GMm/r²)

[[fig:svg/phys-energy-circle|กลาง: สามเหลี่ยมความเร็วคล้ายกับสามเหลี่ยมรัศมีพิสูจน์ ac = v²/r ขวา: SHM เป็นเงาฉายของวงกลมสม่ำเสมอ]]

2. แรงโน้มถ่วง & กฎเคปเลอร์ข้อ 3 (T² ∝ r³)
ให้แรงดึงดูดนิวตัน GMm / r² ทำหน้าที่เป็นแรงสู่ศูนย์กลาง m ω² r = m (4π² / T²) r:
  GM / r² = 4π² r / T²  ⇒  T² = (4π² / GM) r³!

3. ที่มาของ SHM จากเงาฉายของการเคลื่อนที่วงกลมสม่ำเสมอ
จินตนาการลูกตุ้มหมุนวงกลมรัศมี A ด้วยความเร็วเชิงมุม ω คงที่ แล้วฉายไฟส่องข้างให้เกิดเงาบนแกน x:
- การกระจัด: x = A sin(ωt)
- ความเร็ว (อนุพันธ์เทียบ t): v = dx/dt = ωA cos(ωt) = ±ω√(A² − x²)
- ความเร่ง (อนุพันธ์ซ้ำ): a = dv/dt = −ω² A sin(ωt) = −ω² x!
นี่คือนิยามแท้ของ SHM: ความเร่งแปรผันตรงกับการกระจัดแต่ทิศตรงข้ามเสมอ!
- สปริง: F = −kx = ma ⇒ a = −(k/m)x ⇒ ω = √(k/m) ⇒ T = 2π√(m/k)
- ลูกตุ้มอย่างง่าย (มุมเล็ก sin θ ≈ θ = x/L): F = −mg sin θ ≈ −(mg/L)x ⇒ ω = √(g/L) ⇒ T = 2π√(L/g) (ไม่ขึ้นกับมวลลูกตุ้ม m!)`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-ch-waves': {
    nodeId: 'phys-ch-waves',
    sourceType: 'text',
    rawText: `ภาพรวมบทคลื่น & แสง: การซ้อนทับ เกรตติ้ง และกฎหักเหสเนลล์

สิ่งสำคัญที่สุดในบทคลื่นคือ “หลักการซ้อนทับ (Superposition)”: เมื่อคลื่น 2 ขบวนมาเจอกัน การกระจัดรวมเท่ากับผลบวกเวกเตอร์ของแต่ละคลื่น ทำให้เกิดปรากฏการณ์:
1. คลื่นนิ่ง (Standing Wave) ในสายกีตาร์/ท่อลม จากการแทรกสอดของคลื่นสวนทาง 2 ขบวนที่มีจุดบัพ N ห่างกัน λ/2
2. การแทรกสอดสลิตคู่ (Double Slit) ที่ระยะทางต่าง Δr = d sin θ พิสูจน์ธรรมชาติความเป็นคลื่นของแสง
3. กฎสเนลล์และเลนส์บางที่เกิดจากหน้าคลื่นชะลอความเร็วในตัวกลางที่มีดัชนีหักเห n = c / v สูงกว่า

[[fig:svg/phys-wave|คลื่นนิ่งฮาร์มอนิก แสดงจุดบัพ (Node) และปฏิบัพ (Antinode) ที่ระยะห่าง λ/2]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-sub-waves-optics': {
    nodeId: 'phys-sub-waves-optics',
    sourceType: 'text',
    rawText: `คลื่นกล คลื่นนิ่ง การแทรกสอดสลิตคู่ & เสียง (Doppler)

1. สมการคลื่น & คลื่นนิ่งเกิดขึ้นได้อย่างไร?
คลื่นส่งต่อพลังงานโดยตัวกลางสั่นอยู่กับที่ ความสัมพันธ์หลัก v = f λ มาจากคลื่นเคลื่อนได้ 1 ความยาวคลื่น λ ในเวลา 1 คาบ T (f = 1/T) ⇒ v = λ/T = fλ
เมื่อคลื่นวิ่งไปชนขอบแล้วสะท้อนกลับมาซ้อนทับกับคลื่นขบวนเดิม:
  y₁ + y₂ = A sin(kx − ωt) + A sin(kx + ωt) = [2A sin(kx)] cos(ωt)
จะเห็นตำแหน่งที่ไม่สั่นเลย (Node, sin kx = 0) ห่างกัน λ/2 เสมอ!
- สายขึงตึง / ท่อปลายเปิด 2 ด้าน: บังคับรูปแบบขอบเหมือนกัน → เกิดทุกฮาร์มอนิก n = 1, 2, 3,… โดย f_n = n (v / 2L)
- ท่อปลายปิด 1 ด้าน: ปลายปิดเป็น Node และปลายเปิดเป็น Antinode → ได้เฉพาะฮาร์มอนิกเลขคี่ n = 1, 3, 5,… โดย f_n = n (v / 4L)

[[fig:svg/phys-wave|ตำแหน่ง Node (N) และ Antinode (A) ในคลื่นนิ่ง 1 ช่วง N ถึง N กว้างเท่ากับ λ/2 เสมอ]]

2. ที่มาของสมการแทรกสอดสลิตคู่ d sin θ = nλ และ Diffraction Grating
แสงจากสลิต S₁ และ S₂ ที่ห่างกันระยะ d วิ่งไปรวมกันบนฉากไกลที่มุม θ:
เมื่อลากเส้นตั้งฉากจาก S₁ ลงบนรังสีจาก S₂ จะได้สามเหลี่ยมมุมฉากเล็กมีระยะทางต่าง Path Difference = d sin θ!
- แทรกสอดแบบเสริม (สว่าง): d sin θ = n λ  (โดย n = 0, 1, 2,…)
- แทรกสอดแบบหักล้าง (มืด): d sin θ = (n − ½) λ
- สำหรับมุมเล็กมาก (ฉากไกล D ≫ d): sin θ ≈ tan θ = y / D ⇒ แถบสว่างติดกันห่าง x = λD / d

3. ปรากฏการณ์ดอปเพลอร์ (Doppler Effect) ของเสียง
เมื่อแหล่งกำเนิดวิ่งตามหน้าคลื่นของตัวเองด้วยอัตราเร็ว v_s จะ “บีบอัด” หน้าคลื่นด้านหน้าให้ชิดลง λ′ = (v − v_s)/f₀ จึงได้ยินเสียงความถี่สูงขึ้น f′ = f₀ [v / (v − v_s)]; และเมื่อผู้ฟังวิ่งสวนเข้าหาคลื่น จะตัดหน้าคลื่นถี่ขึ้น f′ = f₀ [(v + v_o) / (v − v_s)]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-sub-light-lenses': {
    nodeId: 'phys-sub-light-lenses',
    sourceType: 'text',
    rawText: `แสงเชิงเรขาคณิต: พิสูจน์กฎสเนลล์ การสะท้อนกลับหมด & เลนส์บาง

1. ทำไมแสงถึงหักเหตามกฎสเนลล์ n₁ sin θ₁ = n₂ sin θ₂?
ใช้หลักของ Huygens (หรือหลักเวลาสั้นที่สุดของ Fermat):
เมื่อหน้าคลื่นกว้าง w ตกกระทบขอบตัวกลางด้วยมุม θ₁ ด้านที่แตะตัวกลางใหม่ก่อนจะเดินช้าลงด้วยอัตราเร็ว v₂ ขณะที่อีกฝั่งยังวิ่งในตัวกลางเดิมด้วย v₁ เป็นเวลา Δt:
จากเรขาคณิตหน้าคลื่น: v₁ Δt / sin θ₁ = แนวหน้าคลื่นบนรอยต่อ = v₂ Δt / sin θ₂
⇒ sin θ₁ / v₁ = sin θ₂ / v₂
คูณอัตราเร็วแสงสุญญากาศ c ทั้งสองข้าง (โดยนิยาม n = c / v):
  n₁ sin θ₁ = n₂ sin θ₂!
เมื่อแสงวิ่งจากดัชนีมาก (n₁) ไปน้อย (n₂) มันเบนหนีเส้นปกติ จนกระทั่งมุมหักเห θ₂ = 90° ที่มุมวิกฤต sin θ_c = n₂ / n₁ หาก θ₁ > θ_c จะเกิดการสะท้อนกลับหมด (Total Internal Reflection, ใช้ในใยแก้วนำแสง!)

[[fig:svg/phys-optics-em|ซ้าย: ระยะทางต่าง d sin θ = nλ และหลักหน้าคลื่นแสงที่เป็นรากฐานของเลนส์และแทรกสอด]]

2. ที่มาของสมการเลนส์บางและกระจกโค้ง (1/f = 1/s + 1/s′)
ลากลำแสงจากยอดวัตถุสูง h (ห่างเลนส์ s):
- เส้นที่ 1 ขนานแกน ⇒ หักผ่านจุดโฟกัส f
- เส้นที่ 2 ผ่านจุดกึ่งกลางเลนส์ตรงไป ⇒ เกิดภาพจริงสูง h′ (ห่างเลนส์ s′)
จากสามเหลี่ยมคล้ายคู่ที่ 1 (ผ่านกึ่งกลางเลนส์): h′ / h = s′ / s
จากสามเหลี่ยมคล้ายคู่ที่ 2 (ผ่านจุดโฟกัส): h′ / h = (s′ − f) / f
จับมาเท่ากันแล้วหารด้วย s′ ตลอดสมการ:
  s′ / s = (s′ / f) − 1  ÷ s′ ⇒  1/s = 1/f − 1/s′  ⇒  1/f = 1/s + 1/s′!
กติกาเครื่องหมาย: แสงมา–ไปจริง (+), เสมือน (−) (โฟกัสเลนส์นูน +f, เลนส์เว้า −f, ภาพหลังเลนส์ในทิศแสงวิ่ง +s′, ภาพเสมือนหน้าเลนส์ −s′)`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-ch-em': {
    nodeId: 'phys-ch-em',
    sourceType: 'text',
    rawText: `ภาพรวมบทไฟฟ้า & แม่เหล็กไฟฟ้า (Electromagnetism)

ประจุไฟฟ้าอยู่กับที่สร้าง “สนามไฟฟ้า E”, ประจุเคลื่อนที่สร้าง “สนามแม่เหล็ก B” และเมื่อสนามแม่เหล็กเปลี่ยนแปลงกลับเหนี่ยวนำแรงเคลื่อนไฟฟ้า ε เกิดเป็นเอกภาพเดียวกันตามสมการ Maxwell:
1. ไฟฟ้าสถิต & ตัวเก็บประจุ: กฎคูลอมบ์ F = kq₁q₂/r² เชื่อมตรงกับศักย์ไฟฟ้า E = −dV/dr และพลังงานสะสม U = ½CV²
2. วงจรไฟฟ้ากระแสตรง (DC): หลักอนุรักษ์ประจุ (Kirchhoff Current Law) และอนุรักษ์พลังงาน (Kirchhoff Voltage Law + Internal Resistance r)
3. แม่เหล็กไฟฟ้า: แรง Lorentz qvB บังคับประจุหมุนเป็นวงกลมและกฎ Faraday–Lenz ε = −N ΔΦ/Δt สร้างเครื่องกำเนิดไฟฟ้าและหม้อแปลง

[[fig:svg/phys-circuit|วงจรแบ่งศักย์ไฟฟ้า (Potential Divider) และแรงเคลื่อนไฟฟ้าภายในเซลล์ V = ε − Ir]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-sub-electrostatics': {
    nodeId: 'phys-sub-electrostatics',
    sourceType: 'text',
    rawText: `ไฟฟ้าสถิต สนาม E ศักย์ V & ตัวเก็บประจุ (U = ½CV²)

1. ความเชื่อมโยงระหว่างแรง F, สนาม E, พลังงานศักย์ U และศักย์ไฟฟ้า V
เริ่มต้นจากกฎคูลอมบ์ F = k q₁ q₂ / r² (k = 1 / 4πε₀ ≈ 8.99×10⁹ N·m²/C²):
- นิยามสนามไฟฟ้า = แรงต่อ 1 ประจุทดสอบบวก: E = F / q = kQ / r² (หน่วย N/C หรือ V/m)
- งานในการเลื่อนประจุ q ต้านสนามไฟฟ้า W = −∫ q E dr = ΔU_E
  ⇒ พลังงานศักย์ U_E = k Q q / r (ติดลบเมื่อประจุต่างชนิดดูดกัน!)
- ศักย์ไฟฟ้า V = U_E / q = kQ / r (เป็นสเกลาร์ บวกลบตรงตามเครื่องหมายประจุ!)
สังเกตความสัมพันธ์อนุพันธ์กลับทาง: E = − dV / dr (สนามไฟฟ้าชี้จาก “ศักย์สูงไปศักย์ต่ำ” เหมือนน้ำไหลจากที่สูงลงต่ำ; ระหว่างแผ่นขนานคู่จึงได้ E = ΔV / d!)

[[fig:svg/phys-optics-em|กลาง: พื้นที่สามเหลี่ยมใต้กราฟ V–Q พิสูจน์ว่าพลังงานสะสมในตัวเก็บประจุ U = ½QV = ½CV² (ไม่ใช่ QV!)]]

2. ทำไมพลังงานตัวเก็บประจุถึงเป็น ½ C V² ไม่ใช่ QV?
ตัวเก็บประจุแผ่นขนานมีความจุ C = Q / V = ε₀ A / d (ค่าคงที่ตามเรขาคณิตแผ่น)
ตอนเริ่มต้นยังไม่มีประจุ (V = 0) การดันประจุก้อนแรกเข้าไปแทบไม่ต้องออกแรง แต่ยิ่งอัดประจุ q มากขึ้น ความต่างศักย์ V(q) = q/C ยิ่งต้านแรงขึ้นเป็นเส้นตรง!
งานสะสมทั้งหมดจึงเท่ากับพื้นที่รูปสามเหลี่ยมใต้กราฟ V กับ Q:
  U = ∫₀^Q V dq = ∫₀^Q (q/C) dq = ½ Q²/C = ½ Q V = ½ C V²!
(ส่วนอีก ½ QV หายไปเป็นความร้อนในสายไฟระหว่างชาร์จจากแหล่งจ่ายศักย์คงที่ V!)
- การต่อตัวเก็บประจุ:
  • ขนาน (Parallel): V เท่ากัน Q รวม = Q₁ + Q₂ ⇒ C_รวม = C₁ + C₂
  • อนุกรม (Series): ประจุสะสมบนทุกแผ่นเท่ากัน Q คงที่, V รวม = V₁ + V₂ ⇒ 1/C_รวม = 1/C₁ + 1/C₂ (*สลับกับตัวต้านทาน R!*)`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-sub-circuits': {
    nodeId: 'phys-sub-circuits',
    sourceType: 'text',
    rawText: `วงจรไฟฟ้ากระแสตรง (DC), ความต้านทานภายใน & กฎเคอร์ชอฟฟ์

1. ที่มาของกฎความต้านทาน R = ρ L / A และตัวต้านทานอนุกรม/ขนาน
อิเล็กตรอนเคลื่อนที่ด้วยความเร็วลอยเลื่อน (Drift Velocity, I = n e A v_d): ท่อยาวขึ้น L ต้านมากขึ้น, พื้นที่หน้าตัดกว้างขึ้น A วิ่งสะดวกขึ้น ⇒ R = ρ L / A
- ต่ออนุกรม: กระแส I เท่ากันทุกตัว ความต่างศักย์แบ่งกัน V = V₁ + V₂ ⇒ IR_eq = IR₁ + IR₂ ⇒ R_eq = R₁ + R₂
- ต่อขนาน: ความต่างศักย์ V เท่ากันทุกกิ่ง กระแสแยกไหล I = I₁ + I₂ ⇒ V/R_eq = V/R₁ + V/R₂ ⇒ 1/R_eq = 1/R₁ + 1/R₂

2. กฎทั้ง 2 ข้อของเคอร์ชอฟฟ์: ไม่มีสูตรใหม่ แค่กฎอนุรักษ์ 2 ข้อ!
- กฎกระแส (KCL — ที่จุดแยก Junction): Σ I_in = Σ I_out (มาจาก “กฎอนุรักษ์ประจุไฟฟ้า” ประจุไม่หายไปไหนกลางทาง)
- กฎแรงดัน (KVL — รอบวงปิด Loop): Σ ε = Σ IR (มาจาก “กฎอนุรักษ์พลังงาน” เดินรอบวงปิดกลับมาจุดเดิม พลังงานศักย์ไฟฟ้าสุทธิต้องเปลี่ยน = 0)

[[fig:svg/phys-circuit|กราฟความชัน −r จาก V = ε − Ir และวงจร Potential Divider V_out = V_in · R₂/(R₁+R₂)]]

3. แรงเคลื่อนไฟฟ้า (EMF ε) ความต้านทานภายใน r และ Potential Divider
แบตเตอรี่จริงมีสารเคมีที่ต้านกระแสเองเรียกว่า Internal Resistance (r) ดังนั้นพลังงานที่จ่ายต่อ 1 คูลอมบ์ (ε) ต้องหักพลังงานที่สูญเสียภายใน (Ir) ก่อนส่งออกขั้ว:
  ε = V + Ir  ⇒  V_ขั้ว = −r · I + ε
- เมื่อพล็อต V (แกน y) กับ I (แกน x): ได้เส้นตรงความชัน = −r และจุดตัดแกนตั้ง = ε!
- วงจรแบ่งแรงดัน (Potential Divider): เนื่องจากกระแสในกิ่งอนุกรมเท่ากัน V_out / V_in = (I R₂) / [I (R₁ + R₂)] = R₂ / (R₁ + R₂) เหมาะใช้จับคู่กับ LDR หรือ Thermistor ทำเซนเซอร์!`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-sub-magnetism': {
    nodeId: 'phys-sub-magnetism',
    sourceType: 'text',
    rawText: `แม่เหล็กไฟฟ้า: แรง Lorentz, กฎฟาราเดย์–เลนซ์ & หม้อแปลง

1. แรงแม่เหล็กต่อประจุเคลื่อนที่ & เส้นลวด (F = qvB sin θ และ F = BIL sin θ)
สนามแม่เหล็กออกแรงเฉพาะกับ “ประจุที่กำลังเคลื่อนที่ขวางสนาม” ด้วยทิศตั้งฉากกับทั้ง v และ B (กฎมือขวา):
  F = q v B sin θ  และเมื่อรวม N ประจุในลวดยาว L (I = n q A v) จะลดรูปเป็น F = B I L sin θ!
เพราะแรง qvB ตั้งฉากกับความเร็ว v ตลอดเวลา แรงแม่เหล็กจึง “ไม่ทำงาน” (W = 0 ⇒ อัตราเร็ว v และ E_k คงที่!) แต่ทำหน้าที่เป็นแรงสู่ศูนย์กลางบิดประจุเป็นวงกลม:
  q v B = m v² / r  ⇒  r = m v / (q B) และคาบการหมุน T = 2πm / (qB) (ไม่ขึ้นกับอัตราเร็ว v — หลักสร้างเครื่องเร่ง Cyclotron!)

[[fig:svg/phys-optics-em|ขวา: แรง Lorentz ตั้งฉากความเร็วบังคับประจุโค้งเป็นวงกลม qvB = mv²/r รอบฟลักซ์แม่เหล็ก]]

2. ที่มาของกฎฟาราเดย์และกฎของเลนซ์ (ε = −N dΦ_B / dt)
เมื่อดึงขดลวดหรือขยับแท่งแม่เหล็กผ่านลวดยาว L ด้วยความเร็ว v ประจุในลวดได้รับแรงแม่เหล็ก qvB แยกขั้วจนเกิดสนามไฟฟ้าต้าน E = vB ⇒ ความต่างศักย์เหนี่ยวนำ ε = E L = B L v = Δ(B A)/Δt = ΔΦ_B/Δt!
- กฎของเลนซ์ (เครื่องหมายลบ −): ธรรมชาติ “ต้านการเปลี่ยนแปลงฟลักซ์แม่เหล็กเสมอ” เพราะถ้ากระแสเหนี่ยวนำช่วยเสริมการเคลื่อนที่ของแม่เหล็ก พลังงานจลน์จะเพิ่มขึ้นฟรีๆ จากศูนย์ ซึ่งขัดกฎอนุรักษ์พลังงาน!

3. ไฟฟ้ากระแสสลับ (AC) ค่า RMS & หม้อแปลงไฟฟ้า (Transformer)
กระแสสลับ I(t) = I₀ sin(ωt) มีค่าเฉลี่ยเป็น 0 จึงวัดกำลังเฉลี่ย P_avg = I²_rms R = ½ I₀² R ⇒ I_rms = I₀ / √2 (และ V_rms = V₀ / √2)
ในหม้อแปลงอุดมคติ ฟลักซ์แม่เหล็ก Φ ร้อยผ่านทั้งขด Primary (N_p) และ Secondary (N_s) ร่วมกัน ⇒ แรงดันต่อรอบเท่ากัน:
  V_p / N_p = ΔΦ/Δt = V_s / N_s  และพลังงานเข้า = ออก (V_p I_p = V_s I_s)`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-ch-thermo-modern': {
    nodeId: 'phys-ch-thermo-modern',
    sourceType: 'text',
    rawText: `ภาพรวมบทความร้อน อุณหพลศาสตร์ ควอนตัม & นิวเคลียร์

สองสุดขั้วของฟิสิกส์สมัยใหม่ที่เชื่อมต่อกันด้วยสถิติและพลังงาน:
1. ระดับอุณหพลศาสตร์ (Thermodynamics): อุณหภูมิ T คือตัววัดพลังงานจลน์เฉลี่ยของโมเลกุล (Ē_k = 3/2 k_B T) และกฎข้อที่ 1 Q = ΔU + W เป็นรูปหนึ่งของกฎอนุรักษ์พลังงานสำหรับแก๊ส
2. ระดับควอนตัม & นิวเคลียร์: แสงและพลังงานมีลักษณะเป็นก้อน (Photon E = hf), สสารมีสมบัติคลื่น (λ = h/p), มวลแปลงเป็นพลังงานมหาศาล (E = Δmc²) และนิวเคลียสไม่เสถียรสลายตัวตามกฎสถิติ (N = N₀ e^(−λt))

[[fig:svg/phys-thermo-quantum|กราฟทฤษฎีจลน์แก๊ส เส้นตรงโฟโตอิเล็กทริก Kmax = hf − φ และเส้นโค้งสลายกัมมันตรังสี]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-sub-thermo': {
    nodeId: 'phys-sub-thermo',
    sourceType: 'text',
    rawText: `ความร้อน ทฤษฎีจลน์แก๊ส & กฎข้อที่ 1 ของเทอร์โมไดนามิกส์

1. พลังงานภายในแก๊สอุดมคติ U ขึ้นกับ “อุณหภูมิ” เพียงอย่างเดียว!
จากทฤษฎีจลน์แก๊ส (โมเลกุลอะตอมเดี่ยว ไม่มีแรงดึงดูดระหว่างกัน ⇒ ไม่มีพลังงานศักย์ระหว่างโมเลกุล E_p = 0):
  U = ผลรวม E_k ทั้งหมด = N (3/2 k_B T) = (3/2) n R T
(สำหรับแก๊สอะตอมคู่ระดับห้องเพิ่มการหมุนอีก 2 แกนเป็น U = 5/2 n R T)
ดังนั้น ตราบใดที่อุณหภูมิคงที่ (Isothermal, ΔT = 0) ⇒ ΔU = 0 ทันที!

2. ที่มาของ W = P ΔV (งานขยายตัว) และกฎข้อที่ 1: Q = ΔU + W
แก๊สความดัน P ดันลูกสูบพื้นที่ A ให้เลื่อนออก Δx ⇒ งานที่ “แก๊สทำต่อสิ่งแวดล้อม” คือ:
  W_by gas = F · Δx = (P A) · Δx = P ΔV = พื้นที่ใต้กราฟ P–V!
จากกฎอนุรักษ์พลังงาน: ความร้อนที่ป้อนให้ระบบ (+Q) แบ่งไปทำ 2 อย่างคือ (1) เพิ่มพลังงานภายใน ΔU และ (2) ใช้ดันขยายตัวทำงา่น W:
  Q = ΔU + W
- กระบวนการที่ห้ามพลาดบนกราฟ P–V:
  • ปริมาตรคงที่ (Isochoric, ΔV = 0): W = 0 ⇒ ความร้อนทั้งหมดไปเพิ่ม U (Q = ΔU)
  • ความดันคงที่ (Isobaric): W = P ΔV = n R ΔT
  • อุณหภูมิคงที่ (Isothermal, ΔT = 0): ΔU = 0 ⇒ Q = W
  • ไม่ถ่ายเทความร้อน (Adiabatic, Q = 0): ขยายตัวทำงานแล้ว U ลด ⇒ แก๊สเย็นลง (ΔU = −W)!

[[fig:svg/phys-thermo-quantum|ซ้าย: พลังงานจลน์และพื้นที่ใต้กราฟ P–V ของระบบแก๊สที่ขยายตัว]]`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },

  'phys-sub-quantum-nuclear': {
    nodeId: 'phys-sub-quantum-nuclear',
    sourceType: 'text',
    rawText: `ฟิสิกส์ควอนตัม, ปรากฏการณ์โฟโตอิเล็กทริก & นิวเคลียร์

1. เหตุใดฟิสิกส์คลาสสิกอธิบายโฟโตอิเล็กทริกไม่ได้ — และคำอธิบายของไอน์สไตน์
คลื่นแม่เหล็กไฟฟ้าคลาสสิกคาดว่าแค่เปิดไฟสว่างมากๆ (Intensity สูง) อิเล็กตรอนก็น่าจะหลุดแม้ความถี่ต่ำ แต่ผลการทดลองชี้ว่า:
- ถ้าความถี่ f < ความถี่ขีดเริ่ม f₀ ต่อให้เปิดแสงจ้าแค่ไหน ก็ไม่มีอิเล็กตรอนหลุดแม้แต่ตัวเดียว!
- เพิ่มความเข้มแสง = เพิ่มเฉพาะจำนวนโฟตอน ⇒ กระแส i เพิ่ม แต่พลังงานจลน์สูงสุด K_max ของอิเล็กตรอน “เท่าเดิม”
ไอน์สไตน์ (1905) เสนอว่าแสงส่งพลังงานเป็นก้อนโฟตอน E = h f แบบ 1 ต่อ 1 อิเล็กตรอนรับทั้งก้อนแล้วจ่ายค่าปลดปล่อยตัว (Work Function φ = h f₀) ที่เหลือคือ K_max:
  K_max = e V_s = h f − φ
เมื่อพล็อตกราฟ K_max กับ f ได้เส้นตรงความชันเท่ากับ h (ค่าคงตัวพลังค์) และจุดตัดแกนตั้ง = −φ!

[[fig:svg/phys-thermo-quantum|กลาง: เส้นตรง Kmax = hf − φ มีความชันเท่ากับ h ขวา: การสลายแบบเอ็กซ์โปเนนเชียล N(t) = N₀e^(−λt)]]

2. ทวิภาพคลื่น–อนุภาคของเดอบรอยล์ (λ = h / p) & ระดับพลังงานอะตอม
จากโฟตอน E = hν = hc/λ = pc ⇒ โมเมนตัมของแสง p = h/λ เดอบรอยล์จึงเสนอว่าอนุภาคที่มีมวล m วิ่งเร็ว v ก็มีความยาวคลื่น λ = h / (mv) เหมือนกัน (เป็นเหตุผลว่าทำไมวงโคจรอะตอม Bohr ต้องยาวเป็นจำนวนเต็มเท่า 2πr = nλ!)

3. ฟิสิกส์นิวเคลียร์: มวลพร่อง (E = Δmc²) & การสลายกัมมันตรังสี
มวลของนิวเคลียสฮีเลียมที่ประกอบเสร็จ “น้อยกว่า” ผลรวมมวลโปรตอน 2 + นิวตรอน 2 อิสระ! มวลที่หายไป (Mass Defect, Δm) ถูกปล่อยออกเป็นพลังงานยึดเหนี่ยว (Binding Energy): E_B = Δm c²
- นิวเคลียสที่มี Binding Energy per Nucleon สูงสุด (~Fe-56) เสถียรสุด: ธาตุเบาเกิด Fusion พุ่งขึ้นหา Fe, ธาตุหนักเกิด Fission แตกตัวพุ่งขึ้นหา Fe (ทั้งสองแบบคาย ΔE มหาศาล!)
- กัมมันตภาพรังสี: อัตราการสลายตัว A = −dN/dt แปรผันตรงกับจำนวนนิวเคลียสที่เหลืออยู่ λN:
  ∫(N₀→N) dN/N = −λ ∫(0→t) dt ⇒ N(t) = N₀ e^(−λt)  และแทน N = ½N₀ ได้ครึ่งชีวิต T_(1/2) = ln 2 / λ ≈ 0.693 / λ`,
    highlights: [],
    tickedVocabLines: [],
    updatedAt: NOW,
  },
};

export const PHYS_CURRICULUM_SUMMARIES: Record<string, StructuredSummary> = {
  'phys-ch-mechanics': {
    nodeId: 'phys-ch-mechanics',
    bigPicture:
      'กลศาสตร์ทั้งหมดแตกแขนงมาจากกฎนิวตัน $\\vec{F} = \\frac{d\\vec{p}}{dt}$: อินทิเกรตเทียบระยะทางได้งาน–พลังงาน, อินทิเกรตเทียบเวลาได้โมเมนตัม, แรงตั้งฉากคงตัวได้วงกลม และแรงดึงกลับเชิงเส้นได้ SHM',
    subtopicOutline: [
      {
        id: 'out-phys-ch1-1',
        title: '1. พื้นเอียง & โพรเจกไทล์อิสระ',
        summary: 'แตกแรงตามแนวฉุด $mg\\sin\\theta$ กับแนวตั้งฉาก $mg\\cos\\theta$ และแยกแกน x–y อิสระ',
        linkedNodeId: 'phys-sub-inclined',
        figureKey: 'phys-inclined',
        figureCaption: 'เวกเตอร์แรงบนพื้นเอียงและวิถีพาราโบลา',
      },
      {
        id: 'out-phys-ch1-2',
        title: '2. งาน–พลังงาน ($W = \\Delta E_k$) & โมเมนตัม',
        summary: 'พิสูจน์ $E_k = \\frac{1}{2}mv^2$ จาก $\\int F dx$ และกฎอนุรักษ์โมเมนตัมจาก Action = −Reaction',
        linkedNodeId: 'phys-sub-energy-momentum',
        figureKey: 'phys-energy-circle',
        figureCaption: 'Work-Energy integral และสามเหลี่ยมความเร็ววงกลม',
      },
      {
        id: 'out-phys-ch1-3',
        title: '3. วงกลม แรงโน้มถ่วง & SHM',
        summary: 'พิสูจน์ $a_c = v^2/r$ จากสามเหลี่ยม $\\Delta v$ และ $a = -\\omega^2 x$ จากเงาฉายวงกลม',
        linkedNodeId: 'phys-sub-circular-shm',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-ch1',
        label: 'คลื่นนิ่ง & การแทรกสอด',
        targetNodeId: 'phys-ch-waves',
        rationale: 'ประยุกต์การสั่นแบบ SHM ต่อเนื่องในตัวกลางเพื่อสร้างคลื่นกลและคลื่นนิ่ง',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-ch1',
        text: 'อย่าเขียน “แรงสู่ศูนย์กลาง Fc” แยกเป็นแรงพิเศษใน Free-body diagram — Fc คือผลรวมของแรงจริง (T, N, mg, f) ที่ชี้เข้าศูนย์กลาง!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-sub-inclined': {
    nodeId: 'phys-sub-inclined',
    bigPicture:
      'แรงโน้มถ่วงแยกตั้งฉากตามระนาบเอียง ($mg\\sin\\theta$, $mg\\cos\\theta$) และสำหรับโพรเจกไทล์ ความโน้มถ่วงกระทำเฉพาะแนวดิ่งทำให้แกนราบวิ่งคงตัวและแกนดิ่งเร่ง $-g$',
    subtopicOutline: [
      {
        id: 'out-phys-1',
        title: '1. แตกแรงพื้นเอียงด้วยสามเหลี่ยมคล้าย',
        summary: 'มุมพื้นเอียง $\\theta$ เท่ากับมุมระหว่างดิ่งและตั้งฉาก ทำให้ฉุดลงพื้นเป็น $mg\\sin\\theta$ และแรงกดเป็น $mg\\cos\\theta$',
        figureKey: 'phys-inclined',
        figureCaption: 'การแตกเวกเตอร์บนพื้นเอียงและวิถีโค้งโพรเจกไทล์',
      },
      {
        id: 'out-phys-2',
        title: '2. โพรเจกไทล์: แยกแกน $x$ ($a_x=0$) และ $y$ ($a_y=-g$)',
        summary: 'กำจัดตัวแปรเวลา $t = x/(u\\cos\\theta)$ แล้วแทนใน $y$ ได้สมการพาราโบลาคว่ำพอดี',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-1',
        label: 'งาน พลังงาน & โมเมนตัม',
        targetNodeId: 'phys-sub-energy-momentum',
        rationale: 'แก้โจทย์พื้นเอียงโค้ง/แรงเสียดทานได้เร็วขึ้นมากด้วยสมดุลพลังงานแทนการแตกแรง',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-1',
        text: 'บนพื้นเอียงที่ไม่มีแรงอื่นดึงเฉียง R = mg cos θ แต่ถ้ามีแรงดึงเฉียงขึ้น P มุม α ต้องคิดสมดุลแกนตั้งฉากใหม่เป็น R + P sin α = mg cos θ!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-sub-energy-momentum': {
    nodeId: 'phys-sub-energy-momentum',
    bigPicture:
      'อินทิกรัลแรงเทียบระยะทางให้พลังงานจลน์ $E_k = \\frac{1}{2}mv^2$ สำหรับวิเคราะห์ขนาดอัตราเร็ว ส่วนกฎข้อ 3 นิวตันเทียบเวลาให้การอนุรักษ์โมเมนตัมในทุกการชน',
    subtopicOutline: [
      {
        id: 'out-phys-em1',
        title: '1. ที่มา $W = \\int F dx = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$',
        summary: 'แทน $a = v\\frac{dv}{dx}$ ลงใน $W = \\int ma\\,dx$ จึงได้พื้นที่พลังงานจลน์ทันที',
        figureKey: 'phys-energy-circle',
        figureCaption: 'พื้นที่ใต้กราฟ F–x พิสูจน์สมการงานและพลังงานจลน์',
      },
      {
        id: 'out-phys-em2',
        title: '2. กฎอนุรักษ์โมเมนตัม & ยืดหยุ่น vs ไม่ยืดหยุ่น',
        summary: '$\\Sigma\\vec{p}$ อนุรักษ์ทุกการชน (หาก $\\Sigma\\vec{F}_{\\text{ext}}=0$) แต่ $\\Sigma E_k$ อนุรักษ์เฉพาะชนยืดหยุ่นเท่านั้น',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-em',
        label: 'การเคลื่อนที่วงกลม & SHM',
        targetNodeId: 'phys-sub-circular-shm',
        rationale: 'ประยุกต์อนุรักษ์พลังงานกับการเหวี่ยงรางวงกลมดิ่งและการแกว่งแบบ SHM',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-em-1',
        text: 'โมเมนตัมเป็น “เวกเตอร์” ต้องตั้งเครื่องหมาย +/− ตามทิศทางเสมอ ถ้าชน 2 มิติต้องแตกแกน x และ y แยกกัน!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-sub-circular-shm': {
    nodeId: 'phys-sub-circular-shm',
    bigPicture:
      'การหมุนสม่ำเสมอเปลี่ยนทิศเวกเตอร์ความเร็วตลอดเวลาเกิดความเร่งสู่ศูนย์กลาง $a_c = v^2/r$ และเมื่อฉายการหมุนนี้ลงบนแกนเส้นตรงหนึ่งแกน จะได้การเคลื่อนที่ฮาร์มอนิกอย่างง่าย ($a = -\\omega^2 x$)',
    subtopicOutline: [
      {
        id: 'out-phys-cs-1',
        title: '1. สามเหลี่ยม $\\Delta v$ และ $a_c = v^2/r = \\omega^2 r$',
        summary: 'มุมที่เวกเตอร์ความเร็วหมุน $\\Delta\\theta = v\\Delta t/r$ ให้ $\\Delta v / v = v\\Delta t / r \\implies a_c = v^2/r$',
        figureKey: 'phys-energy-circle',
        figureCaption: 'สามเหลี่ยมความเร็ว Δv และการฉายเฟส SHM จากวงกลม',
      },
      {
        id: 'out-phys-cs-2',
        title: '2. กฎเคปเลอร์ข้อ 3: $T^2 = \\frac{4\\pi^2}{GM}r^3$',
        summary: 'ให้แรงโน้มถ่วง $GMm/r^2$ เท่ากับแรงสู่ศูนย์กลาง $m\\omega^2 r$ ของวงโคจรดาวเคราะห์',
      },
      {
        id: 'out-phys-cs-3',
        title: '3. สมการ SHM & คาบแกว่งสปริง–ลูกตุ้ม',
        summary: '$a = -\\omega^2 x$ พิสูจน์คาบสปริง $2\\pi\\sqrt{m/k}$ และลูกตุ้มมุมเล็ก $2\\pi\\sqrt{L/g}$',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-cs',
        label: 'คลื่นกล & คลื่นนิ่ง',
        targetNodeId: 'phys-sub-waves-optics',
        rationale: 'ขยายการสั่นแบบ SHM จากอนุภาค 1 ตัว เป็นตัวกลางนับล้านที่ส่งต่อพลังงานเป็นคลื่น',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-cs-1',
        text: 'คาบแกว่งลูกตุ้มอย่างง่าย T = 2π√(L/g) ไม่ขึ้นกับมวลและไม่ขึ้นกับแอมพลิจูด (ตราบที่มุมแกว่งเล็ก)!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-ch-waves': {
    nodeId: 'phys-ch-waves',
    bigPicture:
      'เมื่อคลื่นมาเจอกัน การกระจัดซ้อนทับเป็นผลรวมเชิงเส้น ทำให้เกิดคลื่นนิ่งที่มีจุดบัพคงที่ การแทรกสอดสลิตคู่จากความต่างเส้นทาง $d\\sin\\theta$ และการหักเหของหน้าคลื่นเมื่อเปลี่ยนความเร็วตัวกลาง',
    subtopicOutline: [
      {
        id: 'out-phys-wv-ch1',
        title: '1. คลื่นนิ่ง, สลิตคู่ & ดอปเพลอร์',
        summary: 'วิเคราะห์เงื่อนไขขอบสายขึง/ท่อลม ($\lambda/2$ vs $\\lambda/4$) และแถบสว่าง $d\\sin\\theta = n\\lambda$',
        linkedNodeId: 'phys-sub-waves-optics',
        figureKey: 'phys-wave',
        figureCaption: 'คลื่นนิ่งและระยะห่างบัพ–บัพ λ/2',
      },
      {
        id: 'out-phys-wv-ch2',
        title: '2. กฎสเนลล์, TIR & สมการเลนส์บาง',
        summary: 'พิสูจน์ $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ จากหน้าคลื่น Huygens และ $1/f = 1/s + 1/s\'$ จากสามเหลี่ยมคล้าย',
        linkedNodeId: 'phys-sub-light-lenses',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-wv-ch',
        label: 'ไฟฟ้าสถิต & สนามแม่เหล็ก',
        targetNodeId: 'phys-ch-em',
        rationale: 'ก้าวสู่คลื่นแม่เหล็กไฟฟ้าที่สนาม E และ B สั่นตั้งฉากสร้างกันเองโดยไม่อาศัยตัวกลาง',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-wv-ch1',
        text: 'เมื่อคลื่นเปลี่ยนตัวกลาง “ความถี่ f” คงที่เสมอ (กำหนดโดยแหล่งกำเนิด) — มีเพียงอัตราเร็ว v และความยาวคลื่น λ ที่เปลี่ยน!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-sub-waves-optics': {
    nodeId: 'phys-sub-waves-optics',
    bigPicture:
      'คลื่นนิ่งในท่อและสายขึงถูกจำกัดด้วยตำแหน่ง Node/Antinode ที่ขอบ ส่วนสลิตคู่และ Diffraction Grating เปลี่ยนระยะทางต่าง $\\Delta r = d\\sin\\theta$ ให้เห็นเป็นแถบแทรกสอดสว่าง–มืด',
    subtopicOutline: [
      {
        id: 'out-phys-wo-1',
        title: '1. คลื่นนิ่ง: ท่อเปิด 2 ด้าน vs ปิด 1 ด้าน',
        summary: 'สายขึง/ท่อเปิดมีทุกฮาร์มอนิก $f_n = n(v/2L)$; ท่อปิด 1 ด้านมีเฉพาะเลขคี่ $f_n = n(v/4L)$',
        figureKey: 'phys-wave',
        figureCaption: 'Nodes และ Antinodes บนคลื่นนิ่งฮาร์มอนิกต่างๆ',
      },
      {
        id: 'out-phys-wo-2',
        title: '2. สลิตคู่ & เกรตติ้ง: $d\\sin\\theta = n\\lambda$',
        summary: 'Path difference จากสามเหลี่ยมมุมฉากที่ช่องสลิตกำหนดเฟสต่าง; มุมเล็กใช้ $y = n\\lambda D / d$',
      },
      {
        id: 'out-phys-wo-3',
        title: '3. ปรากฏการณ์ดอปเพลอร์เสียง',
        summary: 'แหล่งกำเนิดเคลื่อนที่เปลี่ยนความยาวคลื่น $\\lambda\' = (v \\mp v_s)/f_0$ จึงได้ $f\' = f_0 \\frac{v \\pm v_o}{v \\mp v_s}$',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-wo',
        label: 'แสงเชิงเรขาคณิต & เลนส์บาง',
        targetNodeId: 'phys-sub-light-lenses',
        rationale: 'ต่อยอดจากหน้าคลื่นสู่กฎการหักเหสเนลล์และกระจก–เลนส์',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-wo-1',
        text: 'ในโจทย์ Diffraction Grating มักให้จำนวนเส้นต่อซม. N (lines/cm) มา — ต้องกลับเศษส่วนเป็น d = 1 / (N × 100) เมตร ก่อนแทน d sin θ = nλ!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-sub-light-lenses': {
    nodeId: 'phys-sub-light-lenses',
    bigPicture:
      'เมื่อหน้าคลื่นชะลอตัวในตัวกลางดัชนีหักเห $n=c/v$ จึงเบี่ยงทิศตามกฎสเนลล์ $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ และบนผิวโค้งของเลนส์สามเหลี่ยมคล้ายให้สมการ $1/f = 1/s + 1/s\'$',
    subtopicOutline: [
      {
        id: 'out-phys-ll-1',
        title: '1. กฎสเนลล์ & มุมวิกฤต $\\sin\\theta_c = n_2/n_1$',
        summary: 'พิสูจน์จากอัตราส่วนระยะเดินหน้าคลื่น $v_1\\Delta t$ และ $v_2\\Delta t$; TIR เกิดเฉพาะแสงไปตัวกลาง $n$ น้อยกว่าเท่านั้น',
        figureKey: 'phys-optics-em',
        figureCaption: 'สามเหลี่ยมระยะทางต่างหน้าคลื่นและมุมตกกระทบวิกฤต',
      },
      {
        id: 'out-phys-ll-2',
        title: '2. พิสูจน์สมการเลนส์บาง $\\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s\'}$',
        summary: 'จับคู่สามเหลี่ยมคล้ายตรงกึ่งกลางเลนส์ $h\'/h = s\'/s$ กับที่จุดโฟกัส $(s\'-f)/f$ แล้วหารตลอดด้วย $s\'$',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-ll',
        label: 'ไฟฟ้าสถิต & ตัวเก็บประจุ',
        targetNodeId: 'phys-sub-electrostatics',
        rationale: 'ก้าวเข้าสู่บทคลื่นแม่เหล็กไฟฟ้าโดยเริ่มจากพื้นฐานประจุและสนามไฟฟ้าสถิต',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-ll-1',
        text: 'ใช้เครื่องหมาย +/− ให้แม่น: ภาพเสมือนหน้าเลนส์ใช้ s′ ติดลบ และกำลังขยาย M = −s′/s (ติดลบแปลว่าภาพจริงหัวกลับ)',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-ch-em': {
    nodeId: 'phys-ch-em',
    bigPicture:
      'สนามไฟฟ้า (จากประจุนิ่ง) และสนามแม่เหล็ก (จากประจุเคลื่อนที่) ทำงานสอดประสานกับกฎอนุรักษ์ประจุและพลังงานในวงจร DC จนถึงการเหนี่ยวนำแม่เหล็กไฟฟ้าและหม้อแปลง AC',
    subtopicOutline: [
      {
        id: 'out-phys-em-ch1',
        title: '1. ไฟฟ้าสถิต & ตัวเก็บประจุ ($U = \\frac{1}{2}CV^2$)',
        summary: 'เชื่อมสนาม $\\vec{E}$ กับความชันศักย์ $-dV/dr$ และพื้นที่ชาร์จประจุใต้กราฟ $V$–$Q$',
        linkedNodeId: 'phys-sub-electrostatics',
        figureKey: 'phys-optics-em',
        figureCaption: 'ตัวเก็บประจุ V–Q และวงโคจรประจุในสนาม B',
      },
      {
        id: 'out-phys-em-ch2',
        title: '2. วงจรไฟฟ้า DC ($V = \\varepsilon - Ir$) & Kirchhoff',
        summary: 'วงจรอนุกรม/ขนาน, Potential Divider และกำลังสูงสุดบนโหลดเมื่อ $R = r$',
        linkedNodeId: 'phys-sub-circuits',
        figureKey: 'phys-circuit',
        figureCaption: 'วงจรแบ่งศักย์และกราฟความต้านทานภายใน r',
      },
      {
        id: 'out-phys-em-ch3',
        title: '3. แรง Lorentz & การเหนี่ยวนำฟาราเดย์–เลนซ์',
        summary: 'ประจุหมุนใน Cyclotron ($r = mv/qB$) และแรงเคลื่อนเหนี่ยวนำ $\\varepsilon = -N d\\Phi_B/dt$',
        linkedNodeId: 'phys-sub-magnetism',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-em-ch',
        label: 'ความร้อน ควอนตัม & นิวเคลียร์',
        targetNodeId: 'phys-ch-thermo-modern',
        rationale: 'นำพลังงาน eV จากสนามไฟฟ้าไปเร่งอิเล็กตรอนในหลอดโฟโตอิเล็กทริกและสเปกตรัมอะตอม',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-em-ch1',
        text: 'สนามแม่เหล็กแรง qvB ตั้งฉากความเร็วตลอดเวลา จึงทำได้แค่เปลี่ยนทิศทาง แต่ไม่มีวันเปลี่ยนอัตราเร็วหรือพลังงานจลน์ของประจุ!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-sub-electrostatics': {
    nodeId: 'phys-sub-electrostatics',
    bigPicture:
      'สนามไฟฟ้า $E = -dV/dr$ คือแรงต่อหนึ่งประจุและพุ่งจากศักย์สูงสู่ต่ำ ขณะที่ตัวเก็บประจุกักเก็บพลังงานเท่ากับพื้นที่สามเหลี่ยมใต้กราฟแรงดันกับประจุ $U = \\frac{1}{2}QV = \\frac{1}{2}CV^2$',
    subtopicOutline: [
      {
        id: 'out-phys-es-1',
        title: '1. กฎคูลอมบ์ $F$, สนาม $E$ (เวกเตอร์) & ศักย์ $V$ (สเกลาร์)',
        summary: 'แผ่นขนานสนามสม่ำเสมอให้ $E = V/d$ และงานย้ายประจุ $W = q\\Delta V$',
      },
      {
        id: 'out-phys-es-2',
        title: '2. พิสูจน์พลังงานตัวเก็บประจุ $U = \\frac{1}{2}CV^2$',
        summary: 'ความต่างศักย์ $V(q) = q/C$ โตเป็นเส้นตรงขณะอัดประจุ พื้นที่สามเหลี่ยม $\\int V\\,dq$ จึงมีแฟกเตอร์ $\\frac{1}{2}$',
        figureKey: 'phys-optics-em',
        figureCaption: 'กราฟเส้นตรง V–Q แสดงพลังงานสะสม ½CV² ในตัวเก็บประจุ',
      },
      {
        id: 'out-phys-es-3',
        title: '3. ต่อตัวเก็บประจุ (ขนาน $C_1+C_2$ vs อนุกรม $1/C$)',
        summary: 'อนุกรมได้ $Q$ เท่ากันแต่ $V$ แบ่ง; ขนานได้ $V$ เท่ากันแต่ $Q$ รวมเพิ่ม',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-es',
        label: 'วงจรไฟฟ้ากระแสตรง (DC Circuits)',
        targetNodeId: 'phys-sub-circuits',
        rationale: 'ต่อตัวเก็บประจุเข้ากับตัวต้านทานและแหล่งจ่ายไฟฟ้าจริงที่มีความต้านทานภายใน r',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-es-1',
        text: 'เมื่อชาร์จตัวเก็บประจุจากแบตเตอรี่แรงดันคงที่ V งานที่แบตจ่ายทั้งหมด = QV แต่ C สะสมได้แค่ ½QV — อีกครึ่งหนึ่งหายไปเป็นความร้อน I²R แน่นอน 100%!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-sub-circuits': {
    nodeId: 'phys-sub-circuits',
    bigPicture:
      'กฎของเคอร์ชอฟฟ์เป็นเพียงกฎอนุรักษ์ประจุ ($\Sigma I = 0$) และอนุรักษ์พลังงาน ($\Sigma\\Delta V = 0$) ส่วนเซลล์ไฟฟ้าจริงสูญเสียศักย์ภายในเท่ากับ $Ir$ ให้สมการเส้นตรง $V = \\varepsilon - Ir$',
    subtopicOutline: [
      {
        id: 'out-phys-dc-1',
        title: '1. กฎโอห์ม, $R = \\rho L/A$ & เคอร์ชอฟฟ์ 2 ข้อ',
        summary: 'ที่จุดแยก $\\Sigma I_{\\text{in}} = \\Sigma I_{\\text{out}}$ (อนุรักษ์ประจุ); รอบลูป $\\Sigma \\varepsilon = \\Sigma IR$ (อนุรักษ์พลังงาน)',
      },
      {
        id: 'out-phys-dc-2',
        title: '2. แรงเคลื่อนไฟฟ้า $V = \\varepsilon - Ir$ & Potential Divider',
        summary: 'กราฟ $V$ vs $I$ มีจุดตัดแกน $\\varepsilon$ และความชัน $-r$; ตัวแบ่งแรงดัน $V_{\\text{out}} = V_{\\text{in}}\\frac{R_2}{R_1+R_2}$',
        figureKey: 'phys-circuit',
        figureCaption: 'วงจรแบ่งศักย์ไฟฟ้าและกราฟหาความต้านทานภายใน r',
      },
      {
        id: 'out-phys-dc-3',
        title: '3. Maximum Power Transfer ($R_{\\text{load}} = r$)',
        summary: 'เมื่อโหลดภายนอก $R$ เท่ากับ $r$ กำลังไฟฟ้าออกสู่โหลดจะมีค่าสูงสุด $\\varepsilon^2/(4r)$',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-dc',
        label: 'แม่เหล็กไฟฟ้า & กฎฟาราเดย์',
        targetNodeId: 'phys-sub-magnetism',
        rationale: 'ดูการสร้างแรงเคลื่อนไฟฟ้า EMF จากการเปลี่ยนฟลักซ์แม่เหล็กโดยไม่ต้องใช้สารเคมี',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-dc-1',
        text: 'เมื่อต่อหลอดไฟขนาดเดียวกันเพิ่ม “แบบขนาน” ความต้านทานรวม R_eq ลดลง → กระแส I จากเซลล์พุ่ง → Ir เพิ่มขึ้นทำให้แรงดันขั้ว V = ε − Ir ตกลงเล็กน้อย!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-sub-magnetism': {
    nodeId: 'phys-sub-magnetism',
    bigPicture:
      'แรงแม่เหล็ก Lorentz $qvB$ ตั้งฉากกับการเคลื่อนที่ตลอดเวลาบังคับประจุหมุนเป็นวงกลม $r = mv/(qB)$ และการเปลี่ยนแปลงฟลักซ์แม่เหล็ก $\\Delta\\Phi_B$ สร้างแรงเคลื่อนเหนี่ยวนำที่มีทิศต้านการเปลี่ยนตามกฎอนุรักษ์พลังงาน',
    subtopicOutline: [
      {
        id: 'out-phys-mag-1',
        title: '1. แรง Lorentz $qvB$ & รัศมีโคจร $r = mv/(qB)$',
        summary: 'แรงแม่เหล็กทำหน้าที่เป็นแรงสู่ศูนย์กลางล้วนๆ ดังนั้น $v$ คงตัวและคาบ $T = 2\\pi m/(qB)$ ไม่ขึ้นกับ $v$',
        figureKey: 'phys-optics-em',
        figureCaption: 'วงโคจรไซโคลตรอนของประจุในสนามแม่เหล็กสม่ำเสมอ',
      },
      {
        id: 'out-phys-mag-2',
        title: '2. กฎฟาราเดย์–เลนซ์ $\\varepsilon = -N\\frac{d\\Phi_B}{dt}$',
        summary: 'เครื่องหมายลบ (Lenz) เป็นผลโดยตรงจากกฎอนุรักษ์พลังงาน: กระแสเหนี่ยวนำต้านการเปลี่ยนแปลงฟลักซ์',
      },
      {
        id: 'out-phys-mag-3',
        title: '3. RMS กระแสสลับ ($I_0/\\sqrt{2}$) & หม้อแปลง',
        summary: '$\\frac{V_p}{V_s} = \\frac{N_p}{N_s}$ และหม้อแปลงอุดมคติ $V_p I_p = V_s I_s$; ส่งไฟศักย์สูงลดสูญเสีย $I^2R$',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-mag',
        label: 'ควอนตัม & นิวเคลียร์ฟิสิกส์',
        targetNodeId: 'phys-sub-quantum-nuclear',
        rationale: 'ประยุกต์สมการ r = mv/(qB) แยกมวลไอโซโทปใน Mass Spectrometer เพื่อศึกษานิวเคลียส',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-mag-1',
        text: 'เครื่องวัดมิเตอร์ AC ใช้ค่า RMS เสมอ (เช่น ไฟบ้าน 220 Vrms แปลว่าแรงดันสูงสุด V₀ = 220√2 ≈ 311 V!)',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-ch-thermo-modern': {
    nodeId: 'phys-ch-thermo-modern',
    bigPicture:
      'บทสุดท้ายเชื่อมฟิสิกส์เชิงสถิติของโมเลกุลแก๊ส ($U = \\frac{3}{2}nRT$, $Q = \\Delta U + W$) เข้ากับการค้นพบควอนตัม ($K_{\\max} = hf - \\phi$) และพลังงานนิวเคลียร์ ($E = \\Delta mc^2$, $N = N_0e^{-\\lambda t}$)',
    subtopicOutline: [
      {
        id: 'out-phys-tm-1',
        title: '1. กฎข้อ 1 เทอร์โม & จลน์แก๊ส',
        summary: 'เข้าใจ $W = P\\Delta V$ บนกราฟ $P$–$V$ และเงื่อนไข $U = \\frac{3}{2}nRT$',
        linkedNodeId: 'phys-sub-thermo',
      },
      {
        id: 'out-phys-tm-2',
        title: '2. โฟโตอิเล็กทริก, เดอบรอยล์ & กัมมันตรังสี',
        summary: 'อ่านความชัน $h$ จากกราฟ $K_{\\max}$ vs $f$ และกฎเอ็กซ์โปเนนเชียลครึ่งชีวิต $T_{1/2} = \\ln 2 / \\lambda$',
        linkedNodeId: 'phys-sub-quantum-nuclear',
        figureKey: 'phys-thermo-quantum',
        figureCaption: 'แก๊สอุดมคติ เส้นตรงโฟโตอิเล็กทริก และกราฟสลายนิวเคลียร์',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-tm',
        label: 'ทบทวนเคมีจลน์แก๊ส PV=nRT',
        targetNodeId: 'chem-sub-stoich-gas',
        rationale: 'เปรียบเทียบสมการทฤษฎีจลน์แก๊สในมุมมองฟิสิกส์กับปริมาณสารเคมี',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-tm-1',
        text: 'ในกฎข้อที่ 1 เทอร์โม Q = ΔU + W ต้องระวังนิยาม W: ใน A-Level W = +PΔV คืองานที่ “แก๊สทำออกไป” (เมื่อขยายตัว ΔV > 0, W > 0)!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-sub-thermo': {
    nodeId: 'phys-sub-thermo',
    bigPicture:
      'แก๊สอุดมคติไม่มีแรงระหว่างโมเลกุล พลังงานภายใน $U = \\frac{3}{2}nRT$ จึงขึ้นกับอุณหภูมิ $T$ เพียงอย่างเดียว และความร้อนที่ใส่ $Q$ ต้องแบ่งเป็น $\\Delta U$ กับงานขยายตัว $W = \\int P\\,dV$',
    subtopicOutline: [
      {
        id: 'out-phys-th-1',
        title: '1. อุณหภูมิคือพลังงานจลน์: $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$',
        summary: 'แก้สมการ $\\frac{1}{2}m v_{\\text{rms}}^2 = \\frac{3}{2}k_BT$ จะเห็นว่าแก๊สมวลเบากว่าวิ่งเร็วกว่าที่อุณหภูมิเดียวกัน',
        figureKey: 'phys-thermo-quantum',
        figureCaption: 'การชนผนังของแก๊สและพลังงานภายในเทียบกระบวนการ P–V',
      },
      {
        id: 'out-phys-th-2',
        title: '2. 4 กระบวนการสำคัญใน $Q = \\Delta U + W$',
        summary: 'Isochoric ($W=0$), Isobaric ($W=P\\Delta V$), Isothermal ($\\Delta U=0$), Adiabatic ($Q=0$)',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-th',
        label: 'ฟิสิกส์ควอนตัม & นิวเคลียร์',
        targetNodeId: 'phys-sub-quantum-nuclear',
        rationale: 'ก้าวจากสถิติโมเลกุลคลาสสิกสู่กลศาสตร์ควอนตัมของพลังค์และไอน์สไตน์',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-th-1',
        text: 'สำหรับ v_rms ต้องแทนมวลโมลาร์ M ในหน่วย kg mol⁻¹ (เช่น N₂ = 0.028 kg mol⁻¹ ไม่ใช่ 28 g!) เมื่อใช้ R = 8.314',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },

  'phys-sub-quantum-nuclear': {
    nodeId: 'phys-sub-quantum-nuclear',
    bigPicture:
      'ไอน์สไตน์พิสูจน์ว่าพลังงานแสงมาเป็นก้อน $E=hf$ ชนอิเล็กตรอนแบบ 1:1 ให้สมการเส้นตรง $K_{\\max} = hf - \\phi$ ส่วนในนิวเคลียสมวลที่หายไปแปลงเป็นพลังงานยึดเหนี่ยว $\\Delta mc^2$ และการสลายลดลงแบบ $e^{-\\lambda t}$',
    subtopicOutline: [
      {
        id: 'out-phys-qn-1',
        title: '1. โฟโตอิเล็กทริก $K_{\\max} = eV_s = hf - \\phi$',
        summary: 'กราฟ $K_{\\max}$ vs $f$ เป็นเส้นตรงความชัน $h$ คงที่ทุกโลหะ และ $f < f_0$ ไม่ออกเลยแม้แสงจ้าแค่ไหน',
        figureKey: 'phys-thermo-quantum',
        figureCaption: 'เส้นตรงสมการไอน์สไตน์และเส้นโค้งการสลายครึ่งชีวิต',
      },
      {
        id: 'out-phys-qn-2',
        title: '2. คลื่นสสารเดอบรอยล์ $\\lambda = h/p$',
        summary: 'อธิบายเหตุผลของวงโคจรอะตอมควอนตัม $2\\pi r = n\\lambda$ และจุลทรรศน์อิเล็กตรอน',
      },
      {
        id: 'out-phys-qn-3',
        title: '3. Mass Defect $E = \\Delta mc^2$ & Decay $N = N_0e^{-\\lambda t}$',
        summary: 'นิวเคลียสเสถียรมีพลังงานยึดเหนี่ยวต่ออนุภาคสูง และอัตราการสลาย $A = \\lambda N$ มีครึ่งชีวิต $T_{1/2} = \\frac{\\ln 2}{\\lambda}$',
      },
    ],
    whatsNext: [
      {
        id: 'next-phys-qn',
        label: 'ทบทวนเคมีโครงสร้างอะตอม',
        targetNodeId: 'chem-sub-atom-periodic',
        rationale: 'เชื่อมสูตร E = hc/λ เข้ากับสเปกตรัมอะตอมและค่า IE ในเคมี',
      },
    ],
    takeaways: [
      {
        id: 'tk-phys-qn-1',
        text: 'อย่าลืมแปลงหน่วยพลังงานระหว่าง eV กับ Joule (1 eV = 1.602×10⁻¹⁹ J) และ 1 u = 931.5 MeV/c² ในโจทย์นิวเคลียร์!',
        pinned: true,
      },
    ],
    updatedAt: NOW,
  },
};

export const PHYS_CURRICULUM_FORMULAS: FormulaEntry[] = [
  {
    id: 'fm-phys-work-momentum',
    nodeId: 'phys-sub-energy-momentum',
    subject: 'physics',
    title: 'Work–Energy Theorem & Impulse Conservation',
    latex: 'W_{\\text{net}} = \\int_{x_1}^{x_2} F\\,dx = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2, \\qquad \\vec{J} = \\int \\vec{F}\\,dt = \\Delta\\vec{p}',
    variables: [
      { symbol: 'W_{\\text{net}}', name: 'งานของแรงลัพธ์ที่กระทำต่อวัตถุ', unit: 'J (N·m)' },
      { symbol: 'E_k', name: 'พลังงานจลน์ $\\frac{1}{2}mv^2$', unit: 'J' },
      { symbol: '\\vec{J},\\;\\vec{p}', name: 'การดลและโมเมนตัม $\\vec{p}=m\\vec{v}$', unit: 'N·s , kg·m s⁻¹' },
    ],
    derivationSteps: [
      {
        step: 'เขียนความเร่งแบบกฎลูกโซ่ $a = \\frac{dv}{dt} = \\frac{dv}{dx}\\frac{dx}{dt} = v\\frac{dv}{dx}$ แล้วแทนใน $\\int F\\,dx$',
        latex: '\\int_{x_1}^{x_2} ma\\,dx = \\int_{u}^{v} m v\\,dv = \\left[\\frac{1}{2}mv^2\\right]_u^v = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2',
      },
      {
        step: 'จากกฎข้อ 3 ของนิวตันระหว่างชน $\\vec{F}_{12} = -\\vec{F}_{21}$ เมื่ออินทิเกรตเทียบเวลาที่สัมผัสตรงกัน $\\Delta t$',
        latex: '\\Delta\\vec{p}_1 + \\Delta\\vec{p}_2 = \\int (\\vec{F}_{12} + \\vec{F}_{21})\\,dt = 0 \\implies \\sum\\vec{p}_{\\text{before}} = \\sum\\vec{p}_{\\text{after}}',
      },
    ],
    conditionsAndTraps: [
      {
        condition: '$\\sum\\vec{p}$ อนุรักษ์เมื่อไม่มีแรงภายนอกสุทธิบนระบบ; $\\sum E_k$ อนุรักษ์เฉพาะเมื่อการชนยืดหยุ่นสมบูรณ์ ($e = 1$)',
        examTrap: 'ลืมใส่เครื่องหมายลบให้เวกเตอร์ความเร็วที่สะท้อนกลับทาง หรือคิดพลังงานศักย์ยืดหยุ่น $\\frac{1}{2}kx^2$ ด้วย $x$ ผิดตำแหน่ง (ต้องวัดจากจุดสมดุลธรรมชาติเสมอ!)',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-phys-circular-shm',
    nodeId: 'phys-sub-circular-shm',
    subject: 'physics',
    title: 'Centripetal Acceleration, Kepler III & SHM Period',
    latex: 'a_c = \\frac{v^2}{r} = \\omega^2 r, \\qquad T_{\\text{orbit}}^2 = \\frac{4\\pi^2}{GM}r^3, \\qquad a_{\\text{SHM}} = -\\omega^2 x',
    variables: [
      { symbol: 'a_c', name: 'ความเร่งสู่ศูนย์กลาง (เปลี่ยนทิศความเร็ว)', unit: 'm s⁻²' },
      { symbol: '\\omega', name: 'อัตราเร็วเชิงมุม / ความถี่เชิงมุม ($2\\pi/T$)', unit: 'rad s⁻¹' },
      { symbol: 'G,\\;M', name: 'ค่าคงตัวโน้มถ่วงสากลและมวลวัตถุศูนย์กลาง', unit: 'N·m² kg⁻² , kg' },
    ],
    derivationSteps: [
      {
        step: 'ความเร็วหมุนไปมุม $\\Delta\\theta = \\frac{v\\Delta t}{r}$ ทำให้สามเหลี่ยมความเร็วคล้ายสามเหลี่ยมรัศมี: $\\frac{|\\Delta\\vec{v}|}{v} = \\frac{v\\Delta t}{r}$',
        latex: 'a_c = \\lim_{\\Delta t\\to 0}\\frac{|\\Delta\\vec{v}|}{\\Delta t} = \\frac{v^2}{r} = \\omega^2 r',
      },
      {
        step: 'จับแรงดึงดูดโน้มถ่วงเท่ากับแรงสู่ศูนย์กลาง $\\frac{GMm}{r^2} = m\\left(\\frac{2\\pi}{T}\\right)^2 r$ แล้วย้ายข้างจัด $T^2$ จะได้กฎเคปเลอร์ข้อ 3',
      },
      {
        step: 'ฉายตำแหน่งวงกลม $x(t) = A\\sin(\\omega t)$ แล้วหาอนุพันธ์ 2 ครั้งเทียบ $t$ จะได้ $a = \\ddot{x} = -\\omega^2 A\\sin(\\omega t) = -\\omega^2 x$',
      },
    ],
    conditionsAndTraps: [
      {
        condition: '$r$ ของวงโคจรวัดจาก “จุดศูนย์กลางดาว” ($R_{\\text{planet}} + h$); สูตรลูกตุ้ม $T = 2\\pi\\sqrt{L/g}$ ใช้ได้เฉพาะมุมเล็ก ($\\theta < 10^\\circ$)',
        examTrap: 'ลืมบวกรัศมีโลก $R_E$ เข้ากับความสูง $h$ หรือใช้ $T = 2\\pi\\sqrt{m/k}$ แทนสำหรับสปริงติดลิฟต์ที่กำลังเร่ง (สปริงไม่ขึ้นกับ $g$ แต่จุดสมดุลขยับ!)',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-phys-waves-slit',
    nodeId: 'phys-sub-waves-optics',
    subject: 'physics',
    title: 'Double-Slit Interference, Standing Waves & Doppler Shift',
    latex: 'd\\sin\\theta = n\\lambda, \\qquad f_{\\text{open}} = \\frac{nv}{2L}, \\qquad f\' = f_0\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)',
    variables: [
      { symbol: 'd', name: 'ระยะห่างระหว่างสลิตคู่ หรือระยะระหว่างร่องเกรตติ้ง', unit: 'm' },
      { symbol: '\\theta,\\;n', name: 'มุมเบี่ยงเบนสู่แถบสว่างอันดับที่ $n$', unit: 'rad/deg , 0,1,2…' },
      { symbol: 'v,\\;v_o,\\;v_s', name: 'อัตราเร็วเสียง, ผู้ฟัง, และแหล่งกำเนิด', unit: 'm s⁻¹' },
    ],
    derivationSteps: [
      {
        step: 'รังสีจากช่องเปิด 2 ช่องขนานกันไปสู่ฉากไกลทำมุม $\\theta$: ลากเส้นตั้งฉากที่สลิตได้สามเหลี่ยมมุมฉากมีด้านต่างระยะทาง $\\Delta r = d\\sin\\theta$',
      },
      {
        step: 'แถบสว่างเกิดขึ้นเมื่อคลื่นเสริมกันด้วยผลต่างเฟสเป็นจำนวนเต็มเท่าของ $\\lambda$: $d\\sin\\theta = n\\lambda$ (และเมื่อมุมเล็ก $\\sin\\theta \\approx y/D$)',
      },
      {
        step: 'ในท่อ/สายความยาว $L$ ช่องหนึ่งลูป N–N ยาว $\\frac{\\lambda}{2}$ จึงได้ $L = n\\frac{\\lambda}{2} \\implies f_n = \\frac{v}{\\lambda} = \\frac{nv}{2L}$ (ปลายปิดได้ $4L$ เฉพาะคี่)',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'สูตร $y = \\frac{n\\lambda D}{d}$ ใช้ได้เฉพาะมุมเล็ก ($\sin\\theta \\approx \\tan\\theta$) สำหรับ Diffraction Grating มุมใหญ่มาก ห้ามใช้ประมาณมุมเล็ก!',
        examTrap: 'ใช้เครื่องหมาย Doppler ผิดฝั่ง: ให้จำ “เข้าหากัน = ความถี่สูงขึ้น (+) ตัวเศษ / (−) ตัวส่วน, ออกห่าง = ความถี่ต่ำลง”',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-phys-optics-lens',
    nodeId: 'phys-sub-light-lenses',
    subject: 'physics',
    title: 'Snell’s Refraction Law & Thin-Lens Equation Derivation',
    latex: 'n_1\\sin\\theta_1 = n_2\\sin\\theta_2, \\qquad \\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s\'}',
    variables: [
      { symbol: 'n', name: 'ดัชนีหักเหสัมบูรณ์ $n = c / v$', unit: 'ไร้หน่วย' },
      { symbol: 'f', name: 'ความยาวโฟกัส (เลนส์นูน + , เลนส์เว้า −)', unit: 'm (หรือ cm)' },
      { symbol: 's,\\;s\'', name: 'ระยะวัตถุและระยะภาพตามแนวแกนมุขสำคัญ', unit: 'm (หรือ cm)' },
    ],
    derivationSteps: [
      {
        step: 'จากหลักหน้าคลื่น Huygens ความยาวด้านรอยต่อเท่ากับ $\\frac{v_1\\Delta t}{\\sin\\theta_1} = \\frac{v_2\\Delta t}{\\sin\\theta_2}$ และนิยาม $n = c/v$ จึงคูณ $c$ ได้ $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$',
      },
      {
        step: 'จากสามเหลี่ยมคล้ายของลำแสงผ่านกลางเลนส์ ($\\frac{h\'}{h} = \\frac{s\'}{s}$) และผ่านจุดโฟกัส ($\\frac{h\'}{h} = \\frac{s\'-f}{f}$)',
        latex: '\\frac{s\'}{s} = \\frac{s\'-f}{f} \\xrightarrow{\\div\\, s\'} \\frac{1}{s} = \\frac{1}{f} - \\frac{1}{s\'} \\implies \\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s\'}',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'การสะท้อนกลับหมด (TIR) เกิดได้เฉพาะเมื่อเดินทางจาก $n_1 > n_2$ และมุมตกกระทบเกิน $\\theta_c = \\arcsin(n_2/n_1)$ เท่านั้น',
        examTrap: 'วัดมุม $\\theta_1, \\theta_2$ เทียบกับ “ผิวกระจก/ผิวน้ำ” แทน “เส้นปกติ (Normal Line)” ที่ตั้งฉากผิว!',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-phys-electro-cap',
    nodeId: 'phys-sub-electrostatics',
    subject: 'physics',
    title: 'Electrostatic Field–Potential Gradient & Capacitor Energy',
    latex: 'E = -\\frac{dV}{dr}, \\qquad C = \\frac{Q}{V} = \\frac{\\varepsilon_0 A}{d}, \\qquad U_C = \\frac{1}{2}QV = \\frac{1}{2}CV^2',
    variables: [
      { symbol: 'E,\\;V', name: 'ความเข้มสนามไฟฟ้า และศักย์ไฟฟ้า', unit: 'V m⁻¹ , V' },
      { symbol: 'C', name: 'ความจุไฟฟ้าของตัวเก็บประจุ', unit: 'F (C V⁻¹)' },
      { symbol: 'U_C', name: 'พลังงานสะสมในสนามไฟฟ้าของตัวเก็บประจุ', unit: 'J' },
    ],
    derivationSteps: [
      {
        step: 'งานในการเลื่อนประจุต้านสนาม $dW = -qE\\,dr = q\\,dV$ เมื่อหาร $q$ ทั้งสองฝั่งจึงได้ $E = -\\frac{dV}{dr}$',
      },
      {
        step: 'ระหว่างการอัดประจุ ศักย์ไฟฟ้าต่อต้านเพิ่มเชิงเส้น $V(q) = \\frac{q}{C}$ จึงอินทิเกรตพื้นที่ใต้กราฟ $V$–$Q$',
        latex: 'U_C = \\int_0^Q \\frac{q}{C}\\,dq = \\frac{Q^2}{2C} = \\frac{1}{2}QV = \\frac{1}{2}CV^2',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'ระหว่างแผ่นขนานคู่ $E = V/d$ มีขนาดสม่ำเสมอทุกจุด; ถ้าสอดสารไดอิเล็กทริก $\\kappa$ แล้วถอดแบต $Q$ คงที่ ($V$ ลดลง) แต่ถ้าค้างแบตไว้ $V$ คงที่ ($Q$ เพิ่ม)',
        examTrap: 'ใช้สูตรรวมอนุกรม/ขนานของ C สลับกับตัวต้านทาน R! (อนุกรมตัวเก็บประจุบวกแบบ $1/C$, ขนานบวกตรง $C_1+C_2$)',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-phys-circuits-emf',
    nodeId: 'phys-sub-circuits',
    subject: 'physics',
    title: 'Terminal Potential, Kirchhoff Loops & Potential Divider',
    latex: 'V = \\varepsilon - Ir, \\qquad \\sum\\varepsilon = \\sum IR, \\qquad V_{\\text{out}} = V_{\\text{in}}\\left(\\frac{R_2}{R_1 + R_2}\\right)',
    variables: [
      { symbol: '\\varepsilon', name: 'แรงเคลื่อนไฟฟ้า (EMF) ของแหล่งกำเนิด', unit: 'V (J C⁻¹)' },
      { symbol: 'r', name: 'ความต้านทานภายในเซลล์ไฟฟ้า', unit: 'Ω' },
      { symbol: 'V', name: 'ความต่างศักย์ที่ขั้วภายนอก', unit: 'V' },
    ],
    derivationSteps: [
      {
        step: 'จากกฎอนุรักษ์พลังงานรอบวงปิด 1 รอบ (KVL): พลังงานเคมีที่ให้ต่อ 1 คูลอมบ์ ($\\varepsilon$) เท่ากับงานที่ตกคร่อมโหลด ($IR = V$) บวกความสูญเสียภายใน ($Ir$)',
        latex: '\\varepsilon = IR + Ir = V + Ir \\implies V = \\varepsilon - Ir',
      },
      {
        step: 'ในวงจรอนุกรมกระแส $I = \\frac{V_{\\text{in}}}{R_1 + R_2}$ ไหลผ่านทุกตัวเท่ากัน จึงได้ $V_{\\text{out}} = I R_2 = V_{\\text{in}}\\frac{R_2}{R_1 + R_2}$',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'Potential divider ใช้ได้ตรงเมื่อตัววัด/โหลดต่อขนาน $R_2$ มีความต้านทานสูงมากเมื่อเทียบกับ $R_2$ (มิฉะนั้นความต้านทานรวมขากิ่ง $R_2$ จะลดลง)',
        examTrap: 'อ่านกราฟ $I$ แกนตั้ง $V$ แกนนอนแล้วเผลอตอบความชันคือ $-r$! ต้องดูแกนก่อน: ถ้า $V$ แกนตั้งชันเท่ากับ $-r$ ถ้าสลับแกนชันเท่ากับ $-1/r$',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-phys-faraday-lorentz',
    nodeId: 'phys-sub-magnetism',
    subject: 'physics',
    title: 'Lorentz Cyclotron Radius & Faraday–Lenz Induction',
    latex: 'r = \\frac{mv}{qB}, \\qquad \\varepsilon = -N\\frac{d\\Phi_B}{dt} = -N\\frac{d(BA\\cos\\theta)}{dt}, \\qquad \\frac{V_p}{V_s} = \\frac{N_p}{N_s}',
    variables: [
      { symbol: 'B', name: 'ความหนาแน่นฟลักซ์แม่เหล็ก (Magnetic Flux Density)', unit: 'T (Wb m⁻²)' },
      { symbol: '\\Phi_B', name: 'ฟลักซ์แม่เหล็ก $BA\\cos\\theta$', unit: 'Wb' },
      { symbol: 'N', name: 'จำนวนรอบขดลวด', unit: 'รอบ' },
    ],
    derivationSteps: [
      {
        step: 'ประจุวิ่งตั้งฉากสนาม $B$ เกิดแรง $F = qvB$ ชี้เข้าศูนย์กลาง จึงจับเท่ากับ $\\frac{mv^2}{r} \\implies r = \\frac{mv}{qB}$',
      },
      {
        step: 'เมื่อลวดยาว $L$ เคลื่อนตัดสนามด้วยความเร็ว $v$ แรง Lorentz ดันประจุสร้างสนามไฟฟ้า $E = vB$ เกิด $\\varepsilon = BLv = B\\frac{L\\Delta x}{\\Delta t} = \\frac{\\Delta\\Phi_B}{\\Delta t}$ (เติมเครื่องหมายลบตามกฎเลนซ์)',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'มุม $\\theta$ ใน $\\Phi_B = BA\\cos\\theta$ วัดระหว่างสนาม $\\vec{B}$ กับ “เวกเตอร์ตั้งฉากพื้นที่หน้าตัดขดลวด” ไม่ใช่ผิวระนาบขดลวด! และหม้อแปลงทำงานได้เฉพาะกับ AC เท่านั้น',
        examTrap: 'ใช้ $\\varepsilon = -N\\frac{\\Delta(BA)}{\\Delta t}$ แล้วลืมคูณจำนวนรอบ $N$ หรือลืมแยกแยะว่า $\\Delta B$ เปลี่ยนหรือพื้นที่ $\\Delta A$ เปลี่ยน!',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-phys-thermo-1st',
    nodeId: 'phys-sub-thermo',
    subject: 'physics',
    title: 'First Law of Thermodynamics & Internal Energy',
    latex: 'Q = \\Delta U + W, \\qquad U = \\frac{3}{2}nRT \\;(\\text{monatomic}), \\qquad W = \\int P\\,dV',
    variables: [
      { symbol: 'Q', name: 'ความร้อนที่ป้อนเข้าสู่ระบบ (+ เข้า , − ออก)', unit: 'J' },
      { symbol: '\\Delta U', name: 'การเปลี่ยนแปลงพลังงานภายในของแก๊ส', unit: 'J' },
      { symbol: 'W', name: 'งานที่แก๊สทำออกไป (+ ขยายตัว , − ถูกอัด)', unit: 'J' },
    ],
    derivationSteps: [
      {
        step: 'แก๊สอะตอมเดี่ยวมีพลังงานเฉพาะพลังงานจลน์จากการเคลื่อนที่ 3 แกน: $U = N\\left(\\frac{3}{2}k_BT\\right) = \\frac{3}{2}nRT$',
      },
      {
        step: 'ลูกสูบพื้นที่ $A$ ขยับ $\\Delta x$ ได้งาน $W = (PA)\\Delta x = P\\Delta V$ จากกฎอนุรักษ์พลังงานจึงได้ $Q = \\Delta U + W$',
      },
    ],
    conditionsAndTraps: [
      {
        condition: '$U = \\frac{3}{2}nRT$ ใช้กับแก๊สอุดมคติอะตอมเดี่ยว (He, Ne, Ar); สำหรับอะตอมคู่ (O₂, N₂) ที่อุณหภูมิห้องมีพลังงานหมุนเพิ่มเป็น $\\frac{5}{2}nRT$',
        examTrap: 'เครื่องหมายของ $W$ ในวิชาฟิสิกส์ (งานที่แก๊สทำออก: ขยาย $W > 0$) กับเคมีบางตำรา ($\Delta U = q + w$ งานที่ทำต่อระบบ) กลับด้านกัน ต้องระบุทิศเสมอ!',
      },
    ],
    createdAt: NOW,
  },
  {
    id: 'fm-phys-quantum-decay',
    nodeId: 'phys-sub-quantum-nuclear',
    subject: 'physics',
    title: 'Photoelectric Effect, de Broglie & Radioactive Decay Law',
    latex: 'K_{\\max} = eV_s = hf - \\phi, \\qquad \\lambda = \\frac{h}{mv}, \\qquad N(t) = N_0 e^{-\\lambda t}, \\quad T_{1/2} = \\frac{\\ln 2}{\\lambda}',
    variables: [
      { symbol: 'K_{\\max},\\;V_s', name: 'พลังงานจลน์สูงสุดอิเล็กตรอน และศักย์หยุดยั้ง', unit: 'J , V' },
      { symbol: '\\phi', name: 'ฟังก์ชันงานขั้นต่ำในการหลุดจากผิวโลหะ ($hf_0$)', unit: 'J' },
      { symbol: '\\lambda_{\\text{decay}},\\;T_{1/2}', name: 'ค่าคงที่การสลาย และครึ่งชีวิตนิวเคลียร์', unit: 's⁻¹ , s' },
    ],
    derivationSteps: [
      {
        step: 'โฟตอน 1 ตัวส่งพลังงาน $hf$ ให้อิเล็กตรอน 1 ตัว จ่ายค่าปลดปล่อยตัว $\\phi$ ส่วนที่เหลือคือ $K_{\\max} = hf - \\phi$ (ความชันเส้นตรง $= h$)',
      },
      {
        step: 'อัตราการสลาย $\\frac{dN}{dt} = -\\lambda N \\implies \\int_{N_0}^N \\frac{dN}{N} = -\\lambda t \\implies \\ln\\frac{N}{N_0} = -\\lambda t \\implies N = N_0 e^{-\\lambda t}$',
      },
      {
        step: 'แทน $N = \\frac{1}{2}N_0$ ที่เวลา $t = T_{1/2}$ ได้ $e^{-\\lambda T_{1/2}} = \\frac{1}{2} \\implies T_{1/2} = \\frac{\\ln 2}{\\lambda}$',
      },
    ],
    conditionsAndTraps: [
      {
        condition: 'การเพิ่มความเข้มแสง (Intensity) เพิ่มเฉพาะจำนวนโฟตอน (กระแสอิ่มตัวเพิ่ม) แต่ไม่เพิ่ม $K_{\\max}$ เลย',
        examTrap: 'ลืมแปลงหน่วย $h$ ($6.63\\times 10^{-34}\\text{ J·s}$) คู่กับ $\\phi$ ในหน่วย $\\text{eV}$ หรือลืมแปลงมวล $u$ เป็น $\\text{MeV}$ ($1u = 931.5\\text{ MeV}$)!',
      },
    ],
    createdAt: NOW,
  },
];

export const PHYS_CURRICULUM_VISUALS: Record<string, VisualAid[]> = {
  'phys-ch-mechanics': [
    {
      id: 'vis-phys-ch-mech',
      nodeId: 'phys-ch-mechanics',
      sectionKey: 'overview',
      title: 'Work-Energy Area, Centripetal Δv Triangle & SHM',
      caption: 'What to look for: พื้นที่ใต้กราฟ F–x พิสูจน์ Ek = ½mv² และสามเหลี่ยมความเร็ว Δv/v = vΔt/r พิสูจน์ ac = v²/r',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-energy-circle',
      attribution: 'Synapse Diagram Engine • Mechanics First Principles',
      pinned: true,
      queryUsed: 'work energy kinetic circular delta v shm',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'phys-sub-energy-momentum': [
    {
      id: 'vis-phys-energy-mom',
      nodeId: 'phys-sub-energy-momentum',
      sectionKey: 'formula',
      title: 'F–x Area Integration & Kinetic Energy Theorem',
      caption: 'What to look for: อินทิกรัลพื้นที่ใต้กราฟแรง F กับระยะทาง x ให้ค่า ΔEk = ½mv² − ½mu² โดยตรง',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-energy-circle',
      attribution: 'Synapse Diagram Engine • Work-Energy Proof',
      pinned: true,
      queryUsed: 'work energy integral graph impulse momentum',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'phys-sub-circular-shm': [
    {
      id: 'vis-phys-circular-shm',
      nodeId: 'phys-sub-circular-shm',
      sectionKey: 'formula',
      title: 'Similar Velocity Triangle & SHM Reference Circle',
      caption: 'What to look for: การคล้ายกันของสามเหลี่ยมความเร็ว Δv และสามเหลี่ยมรัศมี r พิสูจน์ทั้ง ac = v²/r และ a = −ω²x',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-energy-circle',
      attribution: 'Synapse Diagram Engine • Circular Motion & SHM',
      pinned: true,
      queryUsed: 'centripetal acceleration triangle shm projection',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'phys-ch-waves': [
    {
      id: 'vis-phys-ch-waves',
      nodeId: 'phys-ch-waves',
      sectionKey: 'overview',
      title: 'Standing Wave Harmonics & Phase Nodes',
      caption: 'What to look for: ระยะระหว่างจุดบัพ (Node) ที่อยู่ติดกันมีค่าเท่ากับ λ/2 เสมอ และความถี่ขึ้นกับเงื่อนไขปลายปิด–เปิด',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-wave',
      attribution: 'Synapse Diagram Engine • Waves & Superposition',
      pinned: true,
      queryUsed: 'standing wave harmonics node antinode',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'phys-sub-waves-optics': [
    {
      id: 'vis-phys-waves-optics',
      nodeId: 'phys-sub-waves-optics',
      sectionKey: 'process',
      title: 'Standing Wave Harmonics, Nodes (λ/2) & Boundary Modes',
      caption: 'What to look for: แยกแยะสายขึง/ท่อเปิด 2 ด้าน (ทุกฮาร์มอนิก n/2L) กับท่อปิด 1 ด้าน (เฉพาะคี่ n/4L)',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-wave',
      attribution: 'Synapse Diagram Engine • Sound & Standing Waves',
      pinned: true,
      queryUsed: 'standing wave pipe harmonics double slit',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'phys-sub-light-lenses': [
    {
      id: 'vis-phys-light-lenses',
      nodeId: 'phys-sub-light-lenses',
      sectionKey: 'process',
      title: 'Wavefront Path Difference (d sin θ) & Optics Geometry',
      caption: 'What to look for: เรขาคณิตหน้าคลื่นเป็นรากฐานเดียวกันทั้ง d sin θ = nλ และกฎหักเหของสเนลล์ n₁sinθ₁ = n₂sinθ₂',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-optics-em',
      attribution: 'Synapse Diagram Engine • Wave & Geometric Optics',
      pinned: true,
      queryUsed: 'optics refraction wavefront double slit lens',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'phys-ch-em': [
    {
      id: 'vis-phys-ch-em',
      nodeId: 'phys-ch-em',
      sectionKey: 'overview',
      title: 'Capacitor V–Q Area, Potential Divider & Cyclotron Orbit',
      caption: 'What to look for: พื้นที่สามเหลี่ยมชาร์จประจุ ½CV² คู่กับการแบ่งแรงดัน DC และวงโคจรประจุ qvB',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-optics-em',
      attribution: 'Synapse Diagram Engine • Electricity & Magnetism',
      pinned: true,
      queryUsed: 'capacitor v q area cyclotron orbit',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'phys-sub-electrostatics': [
    {
      id: 'vis-phys-electrostatics',
      nodeId: 'phys-sub-electrostatics',
      sectionKey: 'formula',
      title: 'Capacitor Charging V–Q Graph (U = ½CV² Proof)',
      caption: 'What to look for: พื้นที่สามเหลี่ยมใต้กราฟ V–Q แสดงเหตุผลว่าทำไมงานสะสมในตัวเก็บประจุจึงเป็น ½QV ไม่ใช่ QV',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-optics-em',
      attribution: 'Synapse Diagram Engine • Electrostatics & Capacitors',
      pinned: true,
      queryUsed: 'capacitor energy area under v q graph',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'phys-sub-circuits': [
    {
      id: 'vis-phys-circuits',
      nodeId: 'phys-sub-circuits',
      sectionKey: 'formula',
      title: 'Internal Resistance Plot (V = ε − Ir) & Potential Divider',
      caption: 'What to look for: กราฟความสัมพันธ์ V กับ I มีจุดตัดแกนตั้งเป็น EMF ε และความชันติดลบเท่ากับความต้านทานภายใน −r',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-circuit',
      attribution: 'Synapse Diagram Engine • DC Circuits & Kirchhoff',
      pinned: true,
      queryUsed: 'internal resistance emf circuit potential divider',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'phys-sub-magnetism': [
    {
      id: 'vis-phys-magnetism',
      nodeId: 'phys-sub-magnetism',
      sectionKey: 'process',
      title: 'Lorentz Force Circular Cyclotron Orbit (qvB = mv²/r)',
      caption: 'What to look for: แรงแม่เหล็กชี้เข้าศูนย์กลางวงกลมตลอดเวลา ทำให้ความเร็วคงที่แต่ทิศทางหมุนเป็นวงกลมรัศมี mv/(qB)',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-optics-em',
      attribution: 'Synapse Diagram Engine • Electromagnetism & Faraday',
      pinned: true,
      queryUsed: 'lorentz force cyclotron magnetic flux',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'phys-ch-thermo-modern': [
    {
      id: 'vis-phys-ch-tm',
      nodeId: 'phys-ch-thermo-modern',
      sectionKey: 'overview',
      title: 'Kinetic Gas Impulse, Photoelectric Graph & Nuclear Decay',
      caption: 'What to look for: เชื่อมสถิติพลังงานจลน์แก๊สกับสมการเส้นตรงไอน์สไตน์ Kmax = hf − φ และการสลายตัว e^(−λt)',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-thermo-quantum',
      attribution: 'Synapse Diagram Engine • Thermo & Modern Physics',
      pinned: true,
      queryUsed: 'thermodynamics photoelectric planck radioactive decay',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'phys-sub-thermo': [
    {
      id: 'vis-phys-thermo',
      nodeId: 'phys-sub-thermo',
      sectionKey: 'formula',
      title: 'Kinetic Gas Collisions & Thermodynamic Work PΔV',
      caption: 'What to look for: พลังงานภายใน U ของแก๊สอุดมคติขึ้นกับอุณหภูมิ T เพียงอย่างเดียว ส่วนงานดันลูกสูบ W เท่ากับพื้นที่ PΔV',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-thermo-quantum',
      attribution: 'Synapse Diagram Engine • Thermodynamics',
      pinned: true,
      queryUsed: 'kinetic gas internal energy first law thermo',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
  'phys-sub-quantum-nuclear': [
    {
      id: 'vis-phys-quantum-nuclear',
      nodeId: 'phys-sub-quantum-nuclear',
      sectionKey: 'formula',
      title: 'Photoelectric Kmax = hf − φ Plot & Half-Life Curve',
      caption: 'What to look for: ความชันกราฟ Kmax–f คือค่าคงตัวพลังค์ h ไม่ว่าใช้โลหะใด จุดตัด −φ บอก Work Function และโค้งซ้ายลดครึ่งทีละ T½',
      sourceType: 'svg_generated',
      svgPresetId: 'phys-thermo-quantum',
      attribution: 'Synapse Diagram Engine • Quantum & Nuclear Physics',
      pinned: true,
      queryUsed: 'photoelectric graph planck slope half life',
      variantIndex: 0,
      updatedAt: NOW,
    },
  ],
};
