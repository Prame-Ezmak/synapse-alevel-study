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
    title: 'Root Cortex & Casparian Strip Pathways',
    caption: 'What to look for: Apoplast water flows through cell walls until blocked by the suberin Casparian strip at the endodermis, forcing selective symplast entry into xylem.',
  },
  {
    id: 'bio-phloem-massflow',
    subject: 'biology',
    keywords: ['phloem', 'mass flow', 'sucrose', 'source', 'sink', 'sieve', 'companion', 'translocation'],
    title: 'Phloem Mass Flow (Source-to-Sink)',
    caption: 'What to look for: Active H⁺ co-transport loads sucrose at the source, lowering water potential so xylem water enters osmotically and drives pressure flow to the sink.',
  },
  {
    id: 'bio-light-reaction',
    subject: 'biology',
    keywords: ['photosynthesis', 'chloroplast', 'thylakoid', 'light', 'photophosphorylation', 'atp', 'nadph', 'psii'],
    title: 'Light-Dependent Thylakoid Electron Flow',
    caption: 'What to look for: Photolysis at PSII supplies electrons along the Z-scheme to reduce NADP⁺, while the proton gradient across the thylakoid membrane drives ATP synthase.',
  },
  {
    id: 'bio-biomolecules-enzyme',
    subject: 'biology',
    keywords: ['biomolecule', 'enzyme', 'inhibition', 'competitive', 'non-competitive', 'protein', 'carbohydrate', 'lipid', 'km', 'vmax', 'ชีวโมเลกุล', 'เอนไซม์'],
    title: 'Enzyme Kinetics: Competitive vs Non-Competitive Inhibition',
    caption: 'What to look for: Competitive inhibitors raise apparent Km (reversible at high [S], same Vmax), whereas non-competitive inhibitors bind allosterically and lower Vmax without changing Km.',
  },
  {
    id: 'bio-membrane-transport',
    subject: 'biology',
    keywords: ['membrane', 'fluid mosaic', 'organelle', 'diffusion', 'osmosis', 'active transport', 'endocytosis', 'exocytosis', 'ลำเลียงสาร', 'เยื่อหุ้มเซลล์'],
    title: 'Fluid Mosaic Bilayer & Membrane Transport Mechanisms',
    caption: 'What to look for: Compare passive down-gradient diffusion/channel flow against ATP-driven Na⁺/K⁺ pumping (3 Na⁺ out : 2 K⁺ in) and vesicle bulk transport.',
  },
  {
    id: 'bio-cell-cycle-dna',
    subject: 'biology',
    keywords: ['mitosis', 'meiosis', 'cell cycle', 'interphase', 'crossing over', 'nondisjunction', 'diploid', 'haploid', 'แบ่งเซลล์', 'ไมโทซิส', 'ไมโอซิส'],
    title: 'DNA Content (2C → 4C) Across Mitosis vs Meiosis',
    caption: 'What to look for: DNA doubles during S-phase in both cycles; Mitosis halves once (2n), whereas Meiosis I separates homologs (crossing over) and Meiosis II separates sister chromatids to haploid (n).',
  },
  {
    id: 'bio-cellular-respiration',
    subject: 'biology',
    keywords: ['respiration', 'glycolysis', 'krebs', 'citric', 'chemiosmosis', 'mitochondria', 'atp', 'fermentation', 'หายใจระดับเซลล์'],
    title: 'Cellular Respiration: Cytosol to Cristae ATP Yield',
    caption: 'What to look for: Track carbon numbers (6C Glucose → 2×3C Pyruvate → 2C Acetyl-CoA → CO₂) and notice how most ATP (~26–28) is synthesized via the cristae proton gradient.',
  },
  {
    id: 'bio-plant-repro',
    subject: 'biology',
    keywords: ['double fertilization', 'pollen', 'endosperm', 'auxin', 'gibberellin', 'cytokinin', 'hormone', 'phototropism', 'การสืบพันธุ์พืช', 'ฮอร์โมนพืช'],
    title: 'Double Fertilization (2n & 3n) & Auxin Phototropism',
    caption: 'What to look for: Two sperm enter the embryo sac—one fertilizes the egg (2n zygote) and one fuses with polar nuclei (3n endosperm)—while auxin migrates to the shaded stem side to promote elongation.',
  },
  {
    id: 'bio-calvin-c4cam',
    subject: 'biology',
    keywords: ['calvin', 'rubisco', 'photorespiration', 'c3', 'c4', 'cam', 'bundle sheath', 'kranz', 'ตรึงคาร์บอน'],
    title: 'Calvin Cycle & C3 vs C4 vs CAM Adaptation',
    caption: 'What to look for: C4 separates CO₂ capture (Mesophyll PEPcase) from Calvin Cycle (Bundle Sheath) in SPACE; CAM separates night capture from daytime Calvin Cycle in TIME to minimize photorespiration.',
  },
  {
    id: 'bio-heart-bohr',
    subject: 'biology',
    keywords: ['heart', 'cardiac', 'digestion', 'hemoglobin', 'bohr', 'alveoli', 'circulation', 'ecg', 'ระบบหมุนเวียนเลือด', 'ย่อยอาหาร', 'หายใจ'],
    title: 'Cardiac Circuit & Hemoglobin Bohr Shift',
    caption: 'What to look for: Thick left ventricular wall pumps oxygenated blood systemically; active tissues produce CO₂ (lower pH), shifting the O₂ dissociation curve right (Bohr effect) to unload more O₂.',
  },
  {
    id: 'bio-nephron-immune',
    subject: 'biology',
    keywords: ['nephron', 'glomerulus', 'adh', 'loop of henle', 'immune', 'antibody', 'b-cell', 't-cell', 'antigen', 'ขับถ่าย', 'ภูมิคุ้มกัน', 'ไต'],
    title: 'Nephron Ultrafiltration & Secondary Immune Response',
    caption: 'What to look for: Loop of Henle sets a medullary salt gradient so ADH aquaporins recover water; memory B/T cells trigger a much faster, exponentially higher secondary IgG surge.',
  },
  {
    id: 'bio-action-potential',
    subject: 'biology',
    keywords: ['neuron', 'action potential', 'synapse', 'depolarization', 'hormone', 'insulin', 'muscle', 'sarcomere', 'actin', 'myosin', 'ระบบประสาท', 'กล้ามเนื้อ', 'สืบพันธุ์'],
    title: 'Action Potential (−70 → +30 mV) & Sliding Filament',
    caption: 'What to look for: Crossing −55 mV threshold opens voltage-gated Na⁺ channels; K⁺ efflux restores −70 mV via brief hyperpolarization. During muscle contraction A-band stays constant while I/H zones shorten.',
  },
  {
    id: 'bio-genetics-eco',
    subject: 'biology',
    keywords: ['genetics', 'mendel', 'replication', 'transcription', 'operon', 'hardy-weinberg', 'evolution', 'speciation', 'ecology', 'pyramid', 'carrying capacity', 'พันธุศาสตร์', 'วิวัฒนาการ', 'นิเวศวิทยา'],
    title: 'Central Dogma, Lac Operon & 10% Trophic Pyramid',
    caption: 'What to look for: DNA polymerase runs 5′→3′ (discontinuous Okazaki fragments on lagging strand); only ~10% of energy transfers up each trophic level while populations level off at carrying capacity K.',
  },
  {
    id: 'phys-inclined',
    subject: 'physics',
    keywords: ['inclined', 'slope', 'friction', 'force', 'dynamics', 'newton', 'weight', 'normal', 'free-body', 'projectile'],
    title: 'Inclined Plane Force Resolution & Projectile Arc',
    caption: 'What to look for: Weight mg resolves into mg sin θ down the plane and mg cos θ balancing normal reaction R; orthogonal components stay completely independent.',
  },
  {
    id: 'phys-wave',
    subject: 'physics',
    keywords: ['wave', 'standing', 'superposition', 'diffraction', 'interference', 'node', 'antinode', 'wavelength'],
    title: 'Standing Wave Harmonics & Phase Nodes',
    caption: 'What to look for: Identify fixed displacement nodes (zero amplitude) vs. antinodes (maximum amplitude), with adjacent nodes spaced exactly λ/2 apart.',
  },
  {
    id: 'phys-circuit',
    subject: 'physics',
    keywords: ['circuit', 'potential divider', 'emf', 'internal resistance', 'kirchhoff', 'resistor', 'voltage', 'current'],
    title: 'Potential Divider & Internal Resistance Loop',
    caption: 'What to look for: Terminal potential difference V = ε − Ir drops as current rises; output V_out scales directly with R₂ / (R₁ + R₂).',
  },
  {
    id: 'phys-energy-circle',
    subject: 'physics',
    keywords: ['work', 'energy', 'momentum', 'collision', 'impulse', 'circular', 'centripetal', 'shm', 'pendulum', 'kepler', 'งาน', 'พลังงาน', 'โมเมนตัม', 'วงกลม'],
    title: 'Work-Energy Area, Centripetal Δv Triangle & SHM',
    caption: 'What to look for: พื้นที่ใต้กราฟ F–x พิสูจน์ Ek = ½mv² และสามเหลี่ยมความเร็ว Δv/v = vΔt/r พิสูจน์แรงสู่ศูนย์กลาง ac = v²/r',
  },
  {
    id: 'phys-optics-em',
    subject: 'physics',
    keywords: ['lens', 'mirror', 'refraction', 'snell', 'slit', 'electrostatic', 'coulomb', 'capacitor', 'magnetic', 'faraday', 'lenz', 'lorentz', 'แม่เหล็ก', 'ไฟฟ้าสถิต', 'แสง'],
    title: 'Double-Slit Path Difference, Capacitor & Cyclotron Orbit',
    caption: 'What to look for: เส้นทางต่าง d sin θ = nλ, พลังงานตัวเก็บประจุจากพื้นที่ใต้กราฟ V–Q (½CV²), และรัศมีวงโคจร qvB = mv²/r',
  },
  {
    id: 'phys-thermo-quantum',
    subject: 'physics',
    keywords: ['thermo', 'kinetic gas', 'first law', 'photoelectric', 'planck', 'quantum', 'nuclear', 'half-life', 'decay', 'binding', 'อุณหพลศาสตร์', 'ควอนตัม', 'นิวเคลียร์'],
    title: 'Ideal Gas Impulse, Photoelectric Linear Proof & Decay',
    caption: 'What to look for: ความชันกราฟ Kmax = hf − φ คือค่าคงตัวพลังค์ h และจุดตัดแกนตั้งคือ −φ (Work Function)',
  },
  {
    id: 'chem-atom-vsepr',
    subject: 'chemistry',
    keywords: ['atom', 'orbital', 'periodic', 'zeff', 'ionization', 'bonding', 'vsepr', 'hybridization', 'polarity', 'hydrogen bond', 'อะตอม', 'พันธะเคมี', 'รูปร่างโมเลกุล'],
    title: 'Periodic Zeff Trends & VSEPR Electron Repulsion',
    caption: 'What to look for: แรงดึงดูดสุทธิ Zeff เพิ่มตามคาบทำให้อะตอมเล็กลง-IE สูงขึ้น และคู่โดดเดี่ยว (Lone pair) ผลักมุมพันธะให้แคบลงจาก 109.5° → 107° → 104.5°',
  },
  {
    id: 'chem-gas-equil',
    subject: 'chemistry',
    keywords: ['stoichiometry', 'mole', 'ideal gas', 'pv=nrt', 'equilibrium', 'le chatelier', 'kc', 'kp', 'ice', 'ปริมาณสาร', 'สมดุลเคมี'],
    title: 'Gas Collision Momentum (PV = nRT) & Equilibrium Rate Balance',
    caption: 'What to look for: จุดสมดุลเกิดเมื่ออัตราไปหน้า rf = อัตราย้อนกลับ rr (kf[A] = kr[B] ⇒ Kc = kf/kr) โดยมีแค่ "อุณหภูมิ" ที่เปลี่ยนค่า K ได้',
  },
  {
    id: 'chem-acid-electro',
    subject: 'chemistry',
    keywords: ['acid', 'base', 'buffer', 'henderson', 'titration', 'pka', 'galvanic', 'electrochemistry', 'electrode', 'nernst', 'faraday', 'กรด', 'เบส', 'ไฟฟ้าเคมี'],
    title: 'Buffer Titration Half-Equivalence & Galvanic Cell E°',
    caption: 'What to look for: ที่จุดครึ่งสมมูล [HA] = [A⁻] ทำให้ pH = pKa และในเซลล์กัลวานิก Salt bridge รักษาความเป็นกลางให้ e⁻ ไหลจาก Anode → Cathode',
  },
  {
    id: 'chem-organic-isomers',
    subject: 'chemistry',
    keywords: ['organic', 'isomer', 'chiral', 'alkene', 'markovnikov', 'ester', 'polymer', 'functional group', 'เคมีอินทรีย์', 'ไอโซเมอร์'],
    title: 'Organic Functional Polarity, Cis/Trans & Electrophilic Addition',
    caption: 'What to look for: กฎ Markovnikov (H⁺ เข้าคาร์บอนที่ H เยอะกว่าเพื่อสร้าง Carbocation ที่เสถียรกว่า) และ C=C หมุนไม่ได้จึงเกิด Cis/Trans',
  },
  {
    id: 'chem-enthalpy',
    subject: 'chemistry',
    keywords: ['enthalpy', 'calorimetry', 'exothermic', 'endothermic', 'hess', 'energetics', 'δh', 'heat'],
    title: 'Exothermic & Endothermic Reaction Profile',
    caption: 'What to look for: Ea measures the kinetic barrier from reactants to transition state, whereas ΔH is the net vertical difference between reactants and products.',
  },
  {
    id: 'chem-boltzmann',
    subject: 'chemistry',
    keywords: ['kinetics', 'boltzmann', 'activation', 'rate', 'catalyst', 'collision', 'arrhenius', 'temperature'],
    title: 'Maxwell-Boltzmann Energy Distribution',
    caption: 'What to look for: Adding a catalyst shifts Ea leftward (more molecules ≥ Ea), while raising temperature flattens and shifts the entire curve right.',
  },
  {
    id: 'math-tangent',
    subject: 'math1',
    keywords: ['tangent', 'normal', 'differentiation', 'gradient', 'derivative', 'stationary', 'calculus', 'curve'],
    title: 'Secant Limit, Tangent & Normal Geometry',
    caption: 'What to look for: Shrinking h → 0 turns the secant chord into the tangent f′(x₁); the perpendicular normal crosses at 90° with slope −1/f′(x₁).',
  },
  {
    id: 'math-suvat',
    subject: 'math1',
    keywords: ['kinematics', 'suvat', 'velocity', 'acceleration', 'pulley', 'displacement', 'graph', 'vector'],
    title: 'Velocity-Time Graph & Connected Pulley System',
    caption: 'What to look for: Gradient dv/dt equals acceleration, shaded area equals displacement s, and inextensible strings give equal magnitude acceleration on both masses.',
  },
  {
    id: 'math-algebra-log',
    subject: 'math1',
    keywords: ['set', 'logic', 'real number', 'quadratic', 'function', 'exponential', 'logarithm', 'เซต', 'ตรรกศาสตร์', 'ลอการิทึม'],
    title: 'Completing the Square Proof & Inverse Reflection eˣ ↔ ln x',
    caption: 'What to look for: การเติมกำลังสองสมบูรณ์พิสูจน์สูตรรากสมการกำลังสอง และฟังก์ชัน eˣ กับ ln x สะท้อนสมมาตรข้ามเส้น y = x',
  },
  {
    id: 'math-trig-matrix',
    subject: 'math1',
    keywords: ['trigonometry', 'unit circle', 'matrix', 'determinant', 'cramer', 'ตรีโกณ', 'เมทริกซ์'],
    title: 'Unit Circle Proof (sin²θ+cos²θ=1) & |det A| Area Scaling',
    caption: 'What to look for: ทฤษฎีบทพีทาโกรัสในวงกลม 1 หน่วยพิสูจน์ sin²θ+cos²θ = 1 และ |det A| คืออัตราขยายพื้นที่สี่เหลี่ยมด้านขนานของเมทริกซ์',
  },
  {
    id: 'math-integral-series',
    subject: 'math1',
    keywords: ['integral', 'riemann', 'area', 'sequence', 'series', 'geometric', 'interest', 'ปริพันธ์', 'อนุกรม', 'ดอกเบี้ย'],
    title: 'Riemann Sum → Definite Integral & Geometric Series Sn − rSn',
    caption: 'What to look for: ยิ่งซอยความกว้างแท่ง Δx → 0 ผลบวกรีมันน์ยิ่งลู่เข้าพื้นที่จริง ∫ f(x)dx และวิธีจับ Sn − rSn ลบกันเพื่อพิสูจน์สูตรอนุกรมเรขาคณิต',
  },
  {
    id: 'math-conics-locus',
    subject: 'math1',
    keywords: ['conic', 'ellipse', 'parabola', 'hyperbola', 'analytic', 'circle', 'locus', 'ภาคตัดกรวย', 'วงรี', 'พาราโบลา'],
    title: 'Ellipse Locus Proof (a² = b² + c²) & Parabola Focus–Directrix',
    caption: 'What to look for: สามเหลี่ยมมุมฉากที่จุดยอดแกนโทพิสูจน์ a² = b² + c² ในวงรี และนิยาม PF = PM พิสูจน์สมการพาราโบลา y² = 4px',
  },
  {
    id: 'math-prob-normal',
    subject: 'math1',
    keywords: ['probability', 'permutation', 'combination', 'binomial', 'statistics', 'normal', 'z-score', 'ความน่าจะเป็น', 'สถิติ'],
    title: 'Bell Curve Empirical Rule (68–95–99.7%) & Counting Symmetry',
    caption: 'What to look for: การแปลง Z = (x − μ)/σ ปรับค่าทุกโค้งปกติให้ใช้ตารางพื้นที่มาตรฐานเดียวกันได้ และ nCr = nPr / r! เพราะตัดการเรียงซ้ำออก',
  },
  {
    id: 'eng-rhetoric',
    subject: 'english',
    keywords: ['rhetoric', 'tone', 'solitude', 'passage', 'diction', 'lexis', 'metaphor', 'vocab', 'essay', 'prose'],
    title: 'Rhetorical Tone Shift & Lexical Framing',
    caption: 'What to look for: Map how concrete imagery anchors abstract mood, and pinpoint the structural turn ("Yet…") where register shifts.',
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
    title: `${title} — Visual Concept Map`,
    caption: `What to look for: Key structural relationships, inputs, and exam focus points extracted for ${title}.`,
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
        caption: `What to look for: Compare labels and structural layout in this reference diagram against your ${title} summary notes.`,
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
    caption: `What to look for: Custom uploaded reference visual pinned for ${file.name}.`,
    sourceType: 'custom_upload',
    customBlobKey: blobKey,
    attribution: 'Uploaded by Student',
    pinned: true,
    queryUsed: file.name,
    variantIndex: (existing?.variantIndex || 0) + 1,
    updatedAt: Date.now(),
  };
}
