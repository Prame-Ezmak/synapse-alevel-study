import type { SubjectId, VisualAid, VisualSectionKey } from '../types/study';
import { localStudyRepository } from './storage';

export interface SvgPresetMeta {
  id: string;
  subject: SubjectId | 'any';
  keywords: string[];
  title: string;
  caption: string;
}

export const SVG_DIAGRAM_PRESETS: SvgPresetMeta[] = [
  {
    id: 'bio-casparian',
    subject: 'biology',
    keywords: ['xylem', 'casparian', 'apoplast', 'symplast', 'root', 'transpiration', 'plant', 'transport'],
    title: 'เส้นทางน้ำในราก (Apoplast / Symplast) & แถบ Casparian',
    caption: 'จุดสังเกตในภาพ: น้ำผ่านผนังเซลล์ (Apoplast) จนชนแถบขี้ผึ้ง Suberin (Casparian Strip) ที่ Endodermis จึงถูกบังคับให้เข้าเยื่อหุ้มเซลล์สู่ Symplast เพื่อคัดกรองแร่ธาตุก่อนเข้า Xylem',
  },
  {
    id: 'bio-phloem-massflow',
    subject: 'biology',
    keywords: ['phloem', 'mass flow', 'sucrose', 'source', 'sink', 'sieve', 'companion', 'translocation'],
    title: 'การลำเลียงอาหารใน Phloem (Mass Flow: Source → Sink)',
    caption: 'จุดสังเกตในภาพ: Companion Cell ใช้ H⁺ co-transport โหลดซูโครสเข้า Sieve tube ทำให้น้ำจาก Xylem ออสโมซิสตามเข้ามาสร้างแรงดันผลักน้ำตาลไปยัง Sink',
  },
  {
    id: 'bio-light-reaction',
    subject: 'biology',
    keywords: ['photosynthesis', 'chloroplast', 'thylakoid', 'light', 'photophosphorylation', 'atp', 'nadph', 'psii'],
    title: 'ปฏิกิริยาแสงบนเยื่อ Thylakoid (Z-Scheme)',
    caption: 'จุดสังเกตในภาพ: Photolysis ของน้ำที่ PSII จ่ายอิเล็กตรอนไปลด NADP⁺ เป็น NADPH ขณะที่ความต่างระดับ H⁺ ขับเคลื่อน ATP Synthase สร้าง ATP',
  },
  {
    id: 'bio-biomolecules-enzyme',
    subject: 'biology',
    keywords: ['biomolecule', 'enzyme', 'inhibition', 'competitive', 'non-competitive', 'protein', 'carbohydrate', 'lipid', 'km', 'vmax', 'ชีวโมเลกุล', 'เอนไซม์'],
    title: 'จลนศาสตร์เอนไซม์: Competitive vs Non-Competitive Inhibition',
    caption: 'จุดสังเกตในภาพ: ตัวยับยั้งแบบแข่งขัน (Competitive) ทำให้ค่า Km เพิ่มแต่ Vmax เท่าเดิม ส่วนแบบไม่แข่งขันจับคนละตำแหน่งจึงลด Vmax ลงแต่ Km คงที่',
  },
  {
    id: 'bio-membrane-transport',
    subject: 'biology',
    keywords: ['membrane', 'fluid mosaic', 'organelle', 'diffusion', 'osmosis', 'active transport', 'endocytosis', 'exocytosis', 'ลำเลียงสาร', 'เยื่อหุ้มเซลล์'],
    title: 'โครงสร้าง Fluid Mosaic & การลำเลียงสารผ่านเยื่อหุ้มเซลล์',
    caption: 'จุดสังเกตในภาพ: เทียบการแพร่ตามความเข้มข้นกับการลำเลียงใช้ ATP เช่น ปั๊ม Na⁺/K⁺ (ออก 3 Na⁺ : เข้า 2 K⁺) และถุง Vesicle',
  },
  {
    id: 'bio-cell-cycle-dna',
    subject: 'biology',
    keywords: ['mitosis', 'meiosis', 'cell cycle', 'interphase', 'crossing over', 'nondisjunction', 'diploid', 'haploid', 'แบ่งเซลล์', 'ไมโทซิส', 'ไมโอซิส'],
    title: 'ปริมาณ DNA (2C → 4C) ระหว่าง Mitosis กับ Meiosis',
    caption: 'จุดสังเกตในภาพ: DNA เพิ่มเป็น 4C ในระยะ S ทั้งคู่; Mitosis แบ่งครั้งเดียวได้เซลล์ 2n ส่วน Meiosis แบ่งสองขั้นจากคู่ Homolog (Crossing Over) จนได้เซลล์สืบพันธุ์ n (1C)',
  },
  {
    id: 'bio-cellular-respiration',
    subject: 'biology',
    keywords: ['respiration', 'glycolysis', 'krebs', 'citric', 'chemiosmosis', 'mitochondria', 'atp', 'fermentation', 'หายใจระดับเซลล์'],
    title: 'การหายใจระดับเซลล์: จาก Cytosol สู่ผลผลิต ATP บน Cristae',
    caption: 'จุดสังเกตในภาพ: ไล่จำนวนคาร์บอน (6C กลูโคส → 2×3C ไพรูเวต → 2C Acetyl-CoA → CO₂) และสังเกตว่า ATP ส่วนใหญ่ (~26–28 ATP) มาจากความชันโปรตอนบน Cristae',
  },
  {
    id: 'bio-plant-repro',
    subject: 'biology',
    keywords: ['double fertilization', 'pollen', 'endosperm', 'auxin', 'gibberellin', 'cytokinin', 'hormone', 'phototropism', 'การสืบพันธุ์พืช', 'ฮอร์โมนพืช'],
    title: 'การปฏิสนธิซ้อน (2n & 3n) & อิทธิพล Auxin ต่อการเบนเข้าหาแสง',
    caption: 'จุดสังเกตในภาพ: สเปิร์ม 2 ตัวเข้าสู่ถุงเอ็มบริโอ — ตัวแรกผสม Egg ได้ Zygote (2n) ตัวที่สองผสม Polar Nuclei ได้ Endosperm (3n) ส่วน Auxin เคลื่อนไปด้านมืดกระตุ้นยอดโค้งหาแสง',
  },
  {
    id: 'bio-calvin-c4cam',
    subject: 'biology',
    keywords: ['calvin', 'rubisco', 'photorespiration', 'c3', 'c4', 'cam', 'bundle sheath', 'kranz', 'ตรึงคาร์บอน'],
    title: 'วัฏจักร Calvin & กลยุทธ์พืช C3 vs C4 vs CAM',
    caption: 'จุดสังเกตในภาพ: พืช C4 แยกที่ (PEPcase ใน Mesophyll → Calvin ใน Bundle Sheath) ส่วนพืช CAM แยกเวลา (เปิดปากใบตรึงกลางคืน → ใช้ Calvin กลางวัน) เพื่อลด Photorespiration',
  },
  {
    id: 'bio-heart-bohr',
    subject: 'biology',
    keywords: ['heart', 'cardiac', 'digestion', 'hemoglobin', 'bohr', 'alveoli', 'circulation', 'ecg', 'ระบบหมุนเวียนเลือด', 'ย่อยอาหาร', 'หายใจ'],
    title: 'วงจรหัวใจ & ปรากฏการณ์ Bohr Shift ของ Hemoglobin',
    caption: 'จุดสังเกตในภาพ: ผนังหัวใจห้องล่างซ้ายหนาสุดเพื่อสูบฉีดไปทั่วร่างกาย ส่วนเนื้อเยื่อที่มี CO₂ สูง/pH ต่ำ ทำให้กราฟจับออกซิเจนเลื่อนขวา (Bohr Shift) เพื่อปล่อย O₂ ได้ดีขึ้น',
  },
  {
    id: 'bio-nephron-immune',
    subject: 'biology',
    keywords: ['nephron', 'glomerulus', 'adh', 'loop of henle', 'immune', 'antibody', 'b-cell', 't-cell', 'antigen', 'ขับถ่าย', 'ภูมิคุ้มกัน', 'ไต'],
    title: 'หน่วยไต (Nephron) & การตอบสนองภูมิคุ้มกันซ้ำ',
    caption: 'จุดสังเกตในภาพ: Loop of Henle สร้างความเข้มข้นเกลือใน Medulla เพื่อให้น้ำถูกดูดกลับผ่านช่อง Aquaporin ที่กระตุ้นโดย ADH ส่วน Memory B/T Cell ทำให้ภูมิคุ้มกันรอบสองพุ่งสูงและเร็วมาก',
  },
  {
    id: 'bio-action-potential',
    subject: 'biology',
    keywords: ['neuron', 'action potential', 'synapse', 'depolarization', 'hormone', 'insulin', 'muscle', 'sarcomere', 'actin', 'myosin', 'ระบบประสาท', 'กล้ามเนื้อ', 'สืบพันธุ์'],
    title: 'กราฟ Action Potential (−70 → +30 mV) & การหดตัวของกล้ามเนื้อ',
    caption: 'จุดสังเกตในภาพ: เมื่อเกิน Threshold −55 mV ช่อง Na⁺ เปิดให้เกิด Depolarization และ K⁺ ไหลออกใน Repolarization ขณะที่กล้ามเนื้อหดตัวแถบ A-band คงที่ แต่ I/H แคบลง',
  },
  {
    id: 'bio-genetics-eco',
    subject: 'biology',
    keywords: ['genetics', 'mendel', 'replication', 'transcription', 'operon', 'hardy-weinberg', 'evolution', 'speciation', 'ecology', 'pyramid', 'carrying capacity', 'พันธุศาสตร์', 'วิวัฒนาการ', 'นิเวศวิทยา'],
    title: 'Central Dogma, Lac Operon & พีระมิดพลังงาน 10%',
    caption: 'จุดสังเกตในภาพ: DNA Polymerase สร้างสายใหม่ 5′→3′ (ฝั่ง Lagging เกิด Okazaki fragments) และพลังงานถ่ายทอดขึ้นแต่ละลำดับขั้นได้ราว ~10% ส่วนประชากรอิ่มตัวที่ Carrying Capacity (K)',
  },
  {
    id: 'phys-inclined',
    subject: 'physics',
    keywords: ['inclined', 'slope', 'friction', 'force', 'dynamics', 'newton', 'weight', 'normal', 'free-body', 'projectile'],
    title: 'การแตกแรงบนพื้นเอียง & เส้นโค้งวิถี Projectile',
    caption: 'จุดสังเกตในภาพ: แตกน้ำหนัก mg เป็น mg sin θ ตามแนวขนานพื้นเอียง และ mg cos θ ตั้งฉากสมดุลกับแรงปฏิกิริยา R โดยแกน X และ Y แยกคิดอิสระต่อกัน',
  },
  {
    id: 'phys-wave',
    subject: 'physics',
    keywords: ['wave', 'standing', 'superposition', 'diffraction', 'interference', 'node', 'antinode', 'wavelength'],
    title: 'คลื่นนิ่ง (Standing Wave), จุดบัพ (Node) & ปฏิบัพ (Antinode)',
    caption: 'จุดสังเกตในภาพ: สังเกตจุดบัพที่อยู่นิ่ง (Node) กับจุดสั่นแรงสุด (Antinode) โดยจุด Node ที่ติดกันจะห่างกันเท่ากับ λ/2 พอดี',
  },
  {
    id: 'phys-circuit',
    subject: 'physics',
    keywords: ['circuit', 'potential divider', 'emf', 'internal resistance', 'kirchhoff', 'resistor', 'voltage', 'current'],
    title: 'วงจรแบ่งศักย์ไฟฟ้า (Potential Divider) & ความต้านทานภายใน',
    caption: 'จุดสังเกตในภาพ: ความต่างศักย์ขั้วเซลล์ V = ε − Ir ลดลงเมื่อกระแสเพิ่มขึ้น ส่วนวงจรแบ่งศักย์ V_out แปรผันตรงกับสัดส่วน R₂ / (R₁ + R₂)',
  },
  {
    id: 'phys-energy-circle',
    subject: 'physics',
    keywords: ['work', 'energy', 'momentum', 'collision', 'impulse', 'circular', 'centripetal', 'shm', 'pendulum', 'kepler', 'งาน', 'พลังงาน', 'โมเมนตัม', 'วงกลม'],
    title: 'พื้นที่ใต้กราฟ F–x, สามเหลี่ยมสู่ศูนย์กลาง & SHM',
    caption: 'จุดสังเกตในภาพ: พื้นที่ใต้กราฟ F–x พิสูจน์ Ek = ½mv² และสามเหลี่ยมความเร็ว Δv/v = vΔt/r พิสูจน์แรงสู่ศูนย์กลาง ac = v²/r',
  },
  {
    id: 'phys-optics-em',
    subject: 'physics',
    keywords: ['lens', 'mirror', 'refraction', 'snell', 'slit', 'electrostatic', 'coulomb', 'capacitor', 'magnetic', 'faraday', 'lenz', 'lorentz', 'แม่เหล็ก', 'ไฟฟ้าสถิต', 'แสง'],
    title: 'สลิตคู่ d sin θ = nλ, พลังงานตัวเก็บประจุ & วงโคจร Cyclotron',
    caption: 'จุดสังเกตในภาพ: เส้นทางต่าง d sin θ = nλ, พลังงานตัวเก็บประจุจากพื้นที่ใต้กราฟ V–Q (½CV²) และรัศมีวงโคจร qvB = mv²/r',
  },
  {
    id: 'phys-thermo-quantum',
    subject: 'physics',
    keywords: ['thermo', 'kinetic gas', 'first law', 'photoelectric', 'planck', 'quantum', 'nuclear', 'half-life', 'decay', 'binding', 'อุณหพลศาสตร์', 'ควอนตัม', 'นิวเคลียร์'],
    title: 'ทฤษฎีจลน์แก๊ส, กราฟ Photoelectric & การสลายกัมมันตรังสี',
    caption: 'จุดสังเกตในภาพ: ความชันกราฟ Kmax = hf − φ คือค่าคงตัวพลังค์ h และจุดตัดแกนตั้งคือ −φ (Work Function)',
  },
  {
    id: 'chem-atom-vsepr',
    subject: 'chemistry',
    keywords: ['atom', 'orbital', 'periodic', 'zeff', 'ionization', 'bonding', 'vsepr', 'hybridization', 'polarity', 'hydrogen bond', 'อะตอม', 'พันธะเคมี', 'รูปร่างโมเลกุล'],
    title: 'แนวโน้ม Zeff ในตารางธาตุ & รูปทรงโมเลกุล VSEPR',
    caption: 'จุดสังเกตในภาพ: แรงดึงดูดสุทธิ Zeff เพิ่มตามคาบทำให้อะตอมเล็กลงและค่า IE สูงขึ้น ส่วนคู่โดดเดี่ยว (Lone pair) ผลักมุมพันธะให้แคบลงจาก 109.5° → 107° → 104.5°',
  },
  {
    id: 'chem-gas-equil',
    subject: 'chemistry',
    keywords: ['stoichiometry', 'mole', 'ideal gas', 'pv=nrt', 'equilibrium', 'le chatelier', 'kc', 'kp', 'ice', 'ปริมาณสาร', 'สมดุลเคมี'],
    title: 'สมการแก๊สอุดมคติ (PV = nRT) & สมดุลเคมีไดนามิก',
    caption: 'จุดสังเกตในภาพ: จุดสมดุลเกิดเมื่ออัตราไปหน้า rf = อัตราย้อนกลับ rr (kf[A] = kr[B] ⇒ Kc = kf/kr) โดยมีแค่ "อุณหภูมิ" ที่เปลี่ยนค่าคงที่ K ได้',
  },
  {
    id: 'chem-acid-electro',
    subject: 'chemistry',
    keywords: ['acid', 'base', 'buffer', 'henderson', 'titration', 'pka', 'galvanic', 'electrochemistry', 'electrode', 'nernst', 'faraday', 'กรด', 'เบส', 'ไฟฟ้าเคมี'],
    title: 'กราฟไทเทรตบัฟเฟอร์ (Half-Equivalence) & เซลล์กัลวานิก E°',
    caption: 'จุดสังเกตในภาพ: ที่จุดครึ่งสมมูล [HA] = [A⁻] ทำให้ pH = pKa และในเซลล์กัลวานิกสะพานเกลือรักษาสมดุลประจุให้อิเล็กตรอนไหลจาก Anode → Cathode',
  },
  {
    id: 'chem-organic-isomers',
    subject: 'chemistry',
    keywords: ['organic', 'isomer', 'chiral', 'alkene', 'markovnikov', 'ester', 'polymer', 'functional group', 'เคมีอินทรีย์', 'ไอโซเมอร์'],
    title: 'ไอโซเมอร์ Cis/Trans & กลไกเติมสารของ Alkene (Markovnikov)',
    caption: 'จุดสังเกตในภาพ: กฎ Markovnikov (H⁺ เข้าคาร์บอนที่ H เยอะกว่าเพื่อสร้าง Carbocation ที่เสถียรกว่า) และพันธะคู่ C=C หมุนไม่ได้จึงเกิด Cis/Trans',
  },
  {
    id: 'chem-enthalpy',
    subject: 'chemistry',
    keywords: ['enthalpy', 'calorimetry', 'exothermic', 'endothermic', 'hess', 'energetics', 'δh', 'heat'],
    title: 'แผนภาพพลังงานปฏิกิริยาคายความร้อน (ΔH < 0) vs ดูดความร้อน',
    caption: 'จุดสังเกตในภาพ: ค่า Ea วัดความสูงกำแพงพลังงานก่อกัมมันต์จากสารตั้งต้นถึง Transition State ส่วน ΔH คือผลต่างระดับพลังงานสุทธิระหว่างสารตั้งต้นกับผลิตภัณฑ์',
  },
  {
    id: 'chem-boltzmann',
    subject: 'chemistry',
    keywords: ['kinetics', 'boltzmann', 'activation', 'rate', 'catalyst', 'collision', 'arrhenius', 'temperature'],
    title: 'กราฟการกระจายพลังงาน Maxwell-Boltzmann',
    caption: 'จุดสังเกตในภาพ: การเติมตัวเร่ง (Catalyst) ช่วยเลื่อนเส้น Ea มาทางซ้ายให้มีโมเลกุลชนผ่านเกณฑ์มากขึ้น ส่วนการเพิ่มอุณหภูมิทำให้เส้นกราฟแบนราบและเลื่อนขวาทั้งหมด',
  },
  {
    id: 'math-tangent',
    subject: 'math1',
    keywords: ['tangent', 'normal', 'differentiation', 'gradient', 'derivative', 'stationary', 'calculus', 'curve'],
    title: 'เส้นตัดคอร์ด → เส้นสัมผัส (Tangent) & เส้นตั้งฉาก (Normal)',
    caption: 'จุดสังเกตในภาพ: เมื่อลดช่วง h → 0 เส้นคอร์ดจะลู่เข้าเป็นเส้นสัมผัสที่มีความชัน f′(x₁) และเส้น Normal ตั้งฉาก 90° ด้วยความชัน −1/f′(x₁)',
  },
  {
    id: 'math-suvat',
    subject: 'math1',
    keywords: ['kinematics', 'suvat', 'velocity', 'acceleration', 'pulley', 'displacement', 'graph', 'vector'],
    title: 'กราฟความเร็ว-เวลา (v–t) & ระบบรอกเชื่อมมวล',
    caption: 'จุดสังเกตในภาพ: ความชันกราฟ dv/dt คือความเร่ง, พื้นที่ใต้กราฟคือการกระจัด s, และเชือกเบาไม่ยืดทำให้มวลทั้งสองมีขนาดความเร่ง a เท่ากัน',
  },
  {
    id: 'math-algebra-log',
    subject: 'math1',
    keywords: ['set', 'logic', 'real number', 'quadratic', 'function', 'exponential', 'logarithm', 'เซต', 'ตรรกศาสตร์', 'ลอการิทึม'],
    title: 'การเติมกำลังสองสมบูรณ์ & สมมาตรอินเวอร์ส eˣ ↔ ln x',
    caption: 'จุดสังเกตในภาพ: การเติมกำลังสองสมบูรณ์พิสูจน์สูตรรากสมการกำลังสอง และฟังก์ชัน eˣ กับ ln x สะท้อนสมมาตรข้ามเส้นตรง y = x',
  },
  {
    id: 'math-trig-matrix',
    subject: 'math1',
    keywords: ['trigonometry', 'unit circle', 'matrix', 'determinant', 'cramer', 'ตรีโกณ', 'เมทริกซ์'],
    title: 'วงกลม 1 หน่วย (sin²θ+cos²θ=1) & |det A| การขยายพื้นที่',
    caption: 'จุดสังเกตในภาพ: ทฤษฎีบทพีทาโกรัสในวงกลม 1 หน่วยพิสูจน์ sin²θ+cos²θ = 1 และ |det A| คืออัตราขยายพื้นที่สี่เหลี่ยมด้านขนานของเมทริกซ์',
  },
  {
    id: 'math-integral-series',
    subject: 'math1',
    keywords: ['integral', 'riemann', 'area', 'sequence', 'series', 'geometric', 'interest', 'ปริพันธ์', 'อนุกรม', 'ดอกเบี้ย'],
    title: 'ผลบวกรีมันน์ → ปริพันธ์จำกัดเขต & อนุกรมเรขาคณิต Sn − rSn',
    caption: 'จุดสังเกตในภาพ: ยิ่งซอยความกว้างแท่ง Δx → 0 ผลบวกรีมันน์ยิ่งลู่เข้าพื้นที่จริง ∫ f(x)dx และวิธีจับ Sn − rSn ลบกันเพื่อพิสูจน์สูตรอนุกรมเรขาคณิต',
  },
  {
    id: 'math-conics-locus',
    subject: 'math1',
    keywords: ['conic', 'ellipse', 'parabola', 'hyperbola', 'analytic', 'circle', 'locus', 'ภาคตัดกรวย', 'วงรี', 'พาราโบลา'],
    title: 'พิสูจน์ภาคตัดกรวย: a² = b² + c² (วงรี) & PF = PM (พาราโบลา)',
    caption: 'จุดสังเกตในภาพ: สามเหลี่ยมมุมฉากที่จุดยอดแกนโทพิสูจน์ a² = b² + c² ในวงรี และนิยาม PF = PM พิสูจน์สมการพาราโบลา y² = 4px',
  },
  {
    id: 'math-prob-normal',
    subject: 'math1',
    keywords: ['probability', 'permutation', 'combination', 'binomial', 'statistics', 'normal', 'z-score', 'ความน่าจะเป็น', 'สถิติ'],
    title: 'กฎโค้งปกติ (68–95–99.7%) & การนับแบบไม่ซ้ำ (nCr)',
    caption: 'จุดสังเกตในภาพ: การแปลง Z = (x − μ)/σ ปรับค่าทุกโค้งปกติให้ใช้ตารางพื้นที่มาตรฐานเดียวกันได้ และ nCr = nPr / r! เพราะตัดการเรียงซ้ำออก',
  },
  {
    id: 'eng-rhetoric',
    subject: 'english',
    keywords: ['rhetoric', 'tone', 'solitude', 'passage', 'diction', 'lexis', 'metaphor', 'vocab', 'essay', 'prose'],
    title: 'เส้นโค้งน้ำเสียง & จุดเปลี่ยนอารมณ์ในบทความ (Tone Shift)',
    caption: 'จุดสังเกตในภาพ: จับภาพพจน์รูปธรรมที่ปูอารมณ์เรื่อง และสังเกตจุดพลิกประโยค ("Yet…", "However…") ที่ผู้เขียนเปลี่ยนท่าทีหรือระดับภาษา',
  },
];

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function pickMatchingSvgPresets(
  title: string,
  subject: SubjectId | 'hub',
  rawText = ''
): SvgPresetMeta[] {
  const haystack = `${title} ${rawText.slice(0, 600)}`.toLowerCase();

  const scored = SVG_DIAGRAM_PRESETS.map((preset) => {
    let score = 0;
    if (preset.subject === subject) score += 3;
    for (const kw of preset.keywords) {
      if (haystack.includes(kw)) score += 4;
    }
    return { preset, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const filtered = scored.filter((item) => item.score > 0).map((item) => item.preset);

  // Always include a dynamic concept diagram fallback preset id (`dynamic-concept`)
  const dynamicMeta: SvgPresetMeta = {
    id: 'dynamic-concept',
    subject: subject === 'hub' ? 'any' : subject,
    keywords: [],
    title: `${title} — แผนภาพเชื่อมโยงแนวคิด`,
    caption: `จุดสังเกตในภาพ: ความสัมพันธ์เชิงโครงสร้าง ตัวแปรสำคัญ และจุดเน้นข้อสอบของบท ${title}`,
  };

  if (filtered.length === 0) {
    return [dynamicMeta];
  }
  return [...filtered, dynamicMeta];
}

interface WikimediaImageCandidate {
  url: string;
  title: string;
  attribution: string;
}

const EXCLUDED_WIKI_PATTERNS = [
  'commons-logo',
  'wiki',
  'icon',
  'flag_of',
  'ambox',
  'padlock',
  'question_book',
  'crystal_clear',
  'nuvola_',
  'edit-clear',
  'stub',
  '.pdf',
  '.djvu',
  '.ogg',
  '.webm',
];

/**
 * Searches Wikimedia Commons for clean, high-resolution educational diagrams and photos,
 * excluding low-reliability thumbnails, icons, and non-image assets.
 */
export async function searchWikimediaDiagrams(
  query: string,
  subject: SubjectId | 'hub'
): Promise<WikimediaImageCandidate[]> {
  const subjectHint =
    subject === 'biology'
      ? 'diagram biology'
      : subject === 'chemistry'
        ? 'diagram chemistry'
        : subject === 'physics'
          ? 'diagram physics'
          : subject === 'math1'
            ? 'graph diagram mathematics'
            : 'illustration';

  const cleanQuery = `${query} ${subjectHint}`.trim();
  const endpoint =
    `https://commons.wikimedia.org/w/api.php?action=query&generator=search` +
    `&gsrnamespace=6&gsrsearch=${encodeURIComponent(cleanQuery)}&gsrlimit=8` +
    `&prop=imageinfo&iiprop=url|mime|size|extmetadata&iiurlwidth=960&format=json&origin=*`;

  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);
    const res = await fetch(endpoint, { signal: controller.signal });
    window.clearTimeout(timer);
    if (!res.ok) return [];
    const data = await res.json();
    const pages = data?.query?.pages;
    if (!pages) return [];

    const candidates: WikimediaImageCandidate[] = [];
    for (const page of Object.values(pages) as Array<{
      title?: string;
      imageinfo?: Array<{
        url?: string;
        thumburl?: string;
        mime?: string;
        width?: number;
        height?: number;
        extmetadata?: { Artist?: { value?: string }; LicenseShortName?: { value?: string } };
      }>;
    }>) {
      const title = (page.title || '').replace(/^File:/, '');
      const lowerTitle = title.toLowerCase();
      if (EXCLUDED_WIKI_PATTERNS.some((pat) => lowerTitle.includes(pat))) continue;

      const info = page.imageinfo?.[0];
      if (!info) continue;
      const mime = info.mime || '';
      if (!mime.startsWith('image/')) continue;
      if ((info.width || 0) < 280 || (info.height || 0) < 180) continue;

      const bestUrl = mime === 'image/svg+xml' ? info.url : info.thumburl || info.url;
      if (!bestUrl) continue;

      const license = info.extmetadata?.LicenseShortName?.value || 'Wikimedia Commons';
      candidates.push({
        url: bestUrl,
        title: title.replace(/\.[a-z0-9]+$/i, '').replace(/_/g, ' '),
        attribution: `Wikimedia Commons (${license})`,
      });
    }
    return candidates;
  } catch {
    return [];
  }
}

export async function generateOrRefreshVisualAid(params: {
  nodeId: string;
  title: string;
  subject: SubjectId | 'hub';
  rawText?: string;
  sectionKey?: VisualSectionKey;
  existing?: VisualAid;
  preferWebNext?: boolean;
}): Promise<VisualAid> {
  const {
    nodeId,
    title,
    subject,
    rawText = '',
    sectionKey = 'overview',
    existing,
    preferWebNext = false,
  } = params;

  const nextVariant = existing ? existing.variantIndex + 1 : 0;
  const presets = pickMatchingSvgPresets(title, subject, rawText);

  // Try Wikimedia web diagram on Refresh/Swap (or when no local curated preset matches strongly)
  const shouldFetchWeb =
    preferWebNext || (presets.length === 1 && presets[0].id === 'dynamic-concept' && nextVariant % 2 === 1);

  if (shouldFetchWeb) {
    const wikiResults = await searchWikimediaDiagrams(title, subject);
    if (wikiResults.length > 0) {
      const pick = wikiResults[nextVariant % wikiResults.length];
      return {
        id: existing?.id || uid('vis'),
        nodeId,
        sectionKey,
        title: pick.title.slice(0, 72),
        caption: `จุดสังเกตในภาพ: เปรียบเทียบป้ายชื่อและโครงสร้างในแผนภาพอ้างอิงนี้กับสรุปบทเรียน ${title} ของคุณ`,
        sourceType: 'wikimedia',
        imageUrl: pick.url,
        attribution: pick.attribution,
        pinned: existing?.pinned ?? false,
        queryUsed: title,
        variantIndex: nextVariant,
        updatedAt: Date.now(),
      };
    }
  }

  const preset = presets[nextVariant % presets.length];
  return {
    id: existing?.id || uid('vis'),
    nodeId,
    sectionKey,
    title: preset.title,
    caption: preset.caption,
    sourceType: 'svg_generated',
    svgPresetId: preset.id,
    attribution: 'Synapse Diagram Engine • Interactive SVG',
    pinned: existing?.pinned ?? false,
    queryUsed: title,
    variantIndex: nextVariant,
    updatedAt: Date.now(),
  };
}

export async function saveCustomVisualUpload(
  nodeId: string,
  file: File,
  existing?: VisualAid
): Promise<VisualAid> {
  const blobKey = `visual-custom-${nodeId}-${Date.now()}`;
  const buffer = await file.arrayBuffer();
  await localStudyRepository.saveBlob(blobKey, buffer, file.type);

  return {
    id: existing?.id || uid('vis'),
    nodeId,
    sectionKey: existing?.sectionKey || 'overview',
    title: file.name.replace(/\.[^.]+$/, ''),
    caption: `จุดสังเกตในภาพ: ภาพประกอบที่อัปโหลดและปักหมุดไว้สำหรับ ${file.name}`,
    sourceType: 'custom_upload',
    customBlobKey: blobKey,
    attribution: 'Uploaded by Student',
    pinned: true,
    queryUsed: file.name,
    variantIndex: (existing?.variantIndex || 0) + 1,
    updatedAt: Date.now(),
  };
}
