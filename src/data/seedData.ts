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
    modeTitle: 'Big-Picture & Hierarchy Mode',
    modeSubtitle: 'Process flows, tissue hierarchies & comparative tables',
    badgeText: 'Systems & Flows',
  },
  chemistry: {
    id: 'chemistry',
    name: 'Chemistry',
    shortName: 'Chem',
    accentHex: '#F59E0B',
    accentSoft: 'rgba(245, 158, 11, 0.14)',
    modeTitle: 'Formula Vault & First Principles',
    modeSubtitle: 'Energetics, equilibria equations, derivations & exam traps',
    badgeText: 'Equilibria & Kinetics',
  },
  physics: {
    id: 'physics',
    name: 'Physics',
    shortName: 'Phys',
    accentHex: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    modeTitle: 'Formula Vault & First Principles',
    modeSubtitle: 'SI definitions, vector derivations & boundary conditions',
    badgeText: 'Mechanics & Waves',
  },
  math1: {
    id: 'math1',
    name: 'Applied Math 1',
    shortName: 'Math 1',
    accentHex: '#A78BFA',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    modeTitle: 'Formula Vault & First Principles',
    modeSubtitle: 'Calculus proofs, mechanics kinematics & algebraic pitfalls',
    badgeText: 'Pure & Mechanics',
  },
  english: {
    id: 'english',
    name: 'English',
    shortName: 'Eng',
    accentHex: '#FB7185',
    accentSoft: 'rgba(251, 113, 133, 0.14)',
    modeTitle: 'Highlight-to-Flashcard Mode',
    modeSubtitle: 'Passage analysis, register nuance & spaced repetition',
    badgeText: 'Rhetoric & Lexis',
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
      subtitle: '5 Core Subjects • Knowledge Tree',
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
      subtitle: 'Big-Picture & Hierarchy',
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
      subtitle: 'Energetics & Equilibria',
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
      subtitle: 'Mechanics, Waves & Fields',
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
      subtitle: 'Calculus & Kinematics',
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
      subtitle: 'Language & Critical Lexis',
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
      subtitle: 'Root uptake to transpiration',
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
      subtitle: 'Apoplast, symplast & transpiration pull',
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
      subtitle: 'Source-to-sink active loading',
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
      subtitle: 'Chloroplast ultrastructure & pathways',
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
      subtitle: 'Photophosphorylation & chemiosmosis',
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
      subtitle: 'Enthalpy cycles & Hess’s Law',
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
      subtitle: 'q = mcΔT & ΔH calculations',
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
      subtitle: 'Boltzmann curves & catalysis',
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
      subtitle: 'Collision theory & Ea',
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
      subtitle: 'Free-body diagrams & momentum',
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
      subtitle: 'Resolving components & SUVAT',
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
      subtitle: 'Standing waves & diffraction',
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
      subtitle: 'EMF, internal resistance & Kirchhoff',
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
      subtitle: 'Gradients, stationary points & area',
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
      subtitle: 'First principles & d²y/dx² tests',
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
      subtitle: 'Velocity-time graphs & forces in 2D',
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
      subtitle: 'Newton’s 2nd Law on connected particles',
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
      subtitle: 'Tone, diction & persuasive framing',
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
      subtitle: 'Highlight unfamiliar lexis into flashcards',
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
      subtitle: 'Nuance, register & essay precision',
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
      rawText: `Plant Transport Hierarchy: Root Tissues -> Xylem Vessels -> Transpiration Stream

Water enters root hair cells by osmosis down a water potential gradient from soil solution into the root cortex. Movement across the cortex occurs via two pathways: the apoplast pathway (through permeable cellulose cell walls and intercellular spaces) and the symplast pathway (through cytoplasm via plasmodesmata).

At the endodermis, the hydrophobic suberin Casparian strip blocks the apoplast pathway, forcing all water and dissolved mineral ions into the symplast pathway across selectively permeable plasma membranes. This ensures root control over mineral ion uptake before entering the vascular cylinder (stele).

[[fig:svg/bio-casparian|รูปที่ 5.1: แถบ Casparian Strip ปิดกั้นทางเดินน้ำ Apoplast ที่ Endodermis บังคับให้เข้า Symplast ก่อนขึ้นท่อ Xylem]]

Once inside dead, lignified xylem vessels (lacking end walls and organelles), water ascends via the cohesion-tension mechanism: evaporation of water vapour from spongy mesophyll cell walls through open stomata lowers the water potential in leaf cells, creating negative hydrostatic pressure (tension) that pulls a continuous water column upward due to hydrogen-bond cohesion between water molecules and adhesion to hydrophilic lignin/cellulose walls.

Xylem vs Phloem Comparison:
Xylem transports water and mineral ions unidirectionally upward using dead hollow lignified vessels with no cytoplasm. Phloem transports assimilates (sucrose and amino acids) bidirectionally via living sieve tube elements supported by mitochondria-rich companion cells.`,
      highlights: [
        {
          id: 'hl-bio-1',
          text: 'Casparian strip blocks the apoplast pathway',
          color: 'emerald',
          createdAt: NOW,
        },
        {
          id: 'hl-bio-2',
          text: 'cohesion between water molecules and adhesion to hydrophilic lignin/cellulose walls',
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
      rawText: `Inclined Planes, Resolving Forces & Projectile Motion

When a block of mass m rests or accelerates on a smooth or rough plane inclined at angle θ to the horizontal, resolve weight W = mg into two perpendicular components:
- Parallel to the slope (downhill): mg sin θ
- Perpendicular to the slope: mg cos θ

Normal reaction force R balances the perpendicular component (R = mg cos θ when there is no acceleration perpendicular to the plane). If friction acts, F_max = μR opposes impending or actual motion.

For a projectile launched at speed u at angle θ above horizontal in uniform gravity g (neglecting air resistance):
- Horizontal velocity remains constant: v_x = u cos θ
- Vertical motion has constant downward acceleration a_y = -g: v_y = u sin θ - gt
- Vertical displacement: y = u t sin θ - 1/2 g t^2`,
      highlights: [
        {
          id: 'hl-phys-1',
          text: 'Horizontal velocity remains constant: v_x = u cos θ',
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
      rawText: `Enthalpy Changes & Solution Calorimetry

Standard enthalpy change of reaction (ΔH°) is measured under standard conditions: 298 K (25 °C), 100 kPa, and 1.0 mol dm⁻³ concentration for solutions.

In calorimetry experiments (neutralisation or combustion), thermal energy transferred to water or solution is given by q = m c ΔT, where m is the mass of the heated water/solution (assuming density 1.00 g cm⁻³ for aqueous solutions), c is the specific heat capacity (4.18 J g⁻¹ K⁻¹ for water), and ΔT is the temperature change.

To find molar enthalpy change ΔH in kJ mol⁻¹: divide q (converted to kJ by dividing by 1000) by the number of moles n of the limiting reactant, and assign a negative sign if temperature rises (exothermic).`,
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
      rawText: `Differentiation from First Principles, Tangents & Normals

The gradient of a curve y = f(x) at point P(x, f(x)) is defined as the limit of the chord gradient as horizontal separation h approaches zero:
f'(x) = lim(h->0) [f(x + h) - f(x)] / h.

At a point (x₁, y₁) on the curve, the gradient of the tangent is m_T = f'(x₁). The normal line is perpendicular to the tangent, so its gradient is m_N = -1 / f'(x₁) (provided f'(x₁) ≠ 0).

Stationary points occur where dy/dx = 0. To classify them, evaluate the second derivative d²y/dx²: if d²y/dx² > 0 it is a local minimum; if d²y/dx² < 0 it is a local maximum; if d²y/dx² = 0 check the sign change of dy/dx either side.`,
      highlights: [],
      tickedVocabLines: [],
      updatedAt: NOW,
    },
    'eng-sub-passage': {
      nodeId: 'eng-sub-passage',
      sourceType: 'text',
      rawText: `Close Reading Passage — "The Architecture of Urban Solitude"

At dusk, the glass-walled atrium becomes an amphitheatre of quiet alienation. Commuters move with brisk, perfunctory courtesy, their eyes fixed on glowing rectangles rather than the ephemeral amber light spilling across the limestone concourse. Though physically juxtaposed in dense proximity, the crowd exudes an unmistakable detachment—a paradoxical intimacy of strangers.

Yet beneath this veneer of stoic reserve lies a latent yearning for connection. A single unscripted smile or candid remark can fracture the ubiquitous silence, revealing how precarious our carefully curated indifference truly is.

Key Vocab Checklist:
- perfunctory (adj): carried out with minimum effort or reflection
- ephemeral (adj): lasting for a very short time
- juxtaposed (verb): placed side by side for contrasting effect
- ubiquitous (adj): present, appearing, or found everywhere
- precarious (adj): not securely held; dangerously likely to fall or collapse`,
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
        'Water transport in vascular plants links soil osmotic uptake to leaf evaporation through an unbroken vascular continuum: radial cortex pathways (apoplast & symplast) funnel through the selective Casparian strip before ascending dead lignified xylem vessels via cohesion-tension.',
      subtopicOutline: [
        {
          id: 'out-bio-1',
          title: '1. Root Cortex Pathways',
          summary: 'Apoplast moves rapidly via cell walls; symplast passes through cytoplasm & plasmodesmata.',
        },
        {
          id: 'out-bio-2',
          title: '2. Endodermis & Casparian Strip',
          summary: 'Waterproof suberin band forces symplast entry so root cells regulate mineral ion loading.',
          figureKey: 'svg/bio-casparian',
          figureCaption: 'Apoplast (ผ่านผนังเซลล์) vs Symplast (เข้าไซโทพลาซึมที่แถบ Casparian)',
        },
        {
          id: 'out-bio-3',
          title: '3. Cohesion-Tension Ascent',
          summary: 'Stomatal transpiration creates negative pressure pulling H-bonded water columns up xylem.',
        },
      ],
      whatsNext: [
        {
          id: 'next-bio-1',
          label: 'Phloem Mass Flow',
          targetNodeId: 'bio-sub-phloem',
          rationale: 'Contrast passive xylem tension with active ATP-driven sucrose loading in phloem.',
        },
        {
          id: 'next-bio-2',
          label: 'Light-Dependent Reaction',
          targetNodeId: 'bio-sub-light',
          rationale: 'See how water reaching leaf mesophyll supplies electrons via photolysis.',
        },
      ],
      takeaways: [
        {
          id: 'tk-bio-1',
          text: 'Casparian strip blocks the apoplast pathway at the endodermis, ensuring active mineral selectivity.',
          pinned: true,
        },
        {
          id: 'tk-bio-2',
          text: 'Transpiration pull relies on tension (negative pressure), water cohesion (H-bonds), and lignin wall adhesion.',
          pinned: true,
        },
        {
          id: 'tk-bio-3',
          text: 'Xylem vessels are dead and hollow without end walls to minimize resistance to mass water flow.',
          pinned: false,
        },
      ],
      processFlows: [
        {
          id: 'pf-bio-1',
          title: 'Root-to-Leaf Water Transport Pathway',
          steps: [
            {
              id: 'pfs-1',
              label: 'Root Hair Osmosis',
              detail: 'Water enters root hair down ψ gradient; ions enter by active transport.',
            },
            {
              id: 'pfs-2',
              label: 'Cortex (Apoplast + Symplast)',
              detail: 'Travels via cell walls (apoplast) or plasmodesmata (symplast).',
            },
            {
              id: 'pfs-3',
              label: 'Casparian Gatekeeper',
              detail: 'Suberin forces all water through plasma membranes into endodermal cytoplasm.',
            },
            {
              id: 'pfs-4',
              label: 'Xylem Ascent',
              detail: 'Cohesion-tension pulls continuous water column up lignified vessels.',
            },
            {
              id: 'pfs-5',
              label: 'Mesophyll & Stomata',
              detail: 'Evaporation from spongy mesophyll walls diffuses out through stomata.',
            },
          ],
        },
      ],
      comparisonTables: [
        {
          id: 'ct-bio-1',
          title: 'Xylem Vessels vs. Phloem Sieve Tubes',
          columns: ['Feature', 'Xylem', 'Phloem'],
          rows: [
            ['Substance Transported', 'Water & dissolved mineral ions', 'Sucrose & amino acids (assimilates)'],
            ['Direction of Flow', 'Unidirectional (roots → leaves)', 'Bidirectional (source ↔ sink)'],
            ['Cell Status', 'Dead, hollow, no cytoplasm/organelles', 'Living sieve elements + companion cells'],
            ['Wall Reinforcement', 'Thickened with waterproof lignin', 'Cellulose walls with perforated sieve plates'],
            ['Driving Mechanism', 'Passive transpiration cohesion-tension', 'Active H⁺ co-transport & hydrostatic mass flow'],
          ],
        },
      ],
      updatedAt: NOW,
    },
    'phys-sub-inclined': {
      nodeId: 'phys-sub-inclined',
      bigPicture:
        'Complex 2D motion becomes solvable by decomposing vectors along orthogonal axes where forces or accelerations act independently—parallel/perpendicular to a slope, or horizontal constant-velocity vs. vertical free-fall.',
      subtopicOutline: [
        {
          id: 'out-phys-1',
          title: '1. Orthogonal Force Resolution',
          summary: 'Split weight mg into mg sin θ (parallel) and mg cos θ (perpendicular to slope).',
        },
        {
          id: 'out-phys-2',
          title: '2. Independence of Projectile Axes',
          summary: 'Horizontal velocity u cos θ stays constant while vertical motion obeys SUVAT under -g.',
        },
      ],
      whatsNext: [
        {
          id: 'next-phys-1',
          label: 'Constant Acceleration & Pulleys',
          targetNodeId: 'math-sub-suvat',
          rationale: 'Apply identical force resolution to connected particle systems in Applied Math 1.',
        },
        {
          id: 'next-phys-2',
          label: 'DC Circuits & Potential Dividers',
          targetNodeId: 'phys-sub-circuits',
          rationale: 'Transition from mechanics conservation to energy & charge conservation in circuits.',
        },
      ],
      takeaways: [
        {
          id: 'tk-phys-1',
          text: 'At maximum projectile height, vertical velocity v_y = 0, but horizontal velocity v_x = u cos θ is NOT zero.',
          pinned: true,
        },
        {
          id: 'tk-phys-2',
          text: 'Always check whether the angle θ is measured from the horizontal or from the vertical before choosing sin vs. cos.',
          pinned: true,
        },
      ],
      updatedAt: NOW,
    },
    'chem-sub-calorimetry': {
      nodeId: 'chem-sub-calorimetry',
      bigPicture:
        'Calorimetry links macroscopic temperature measurements (q = mcΔT) to molecular bond-energy changes (ΔH) per mole of limiting reactant under standard conditions.',
      subtopicOutline: [
        {
          id: 'out-chem-1',
          title: '1. Heat Energy Transferred (q)',
          summary: 'Calculate joules absorbed by the water/solution bath using mass of solution, not solute mass alone.',
        },
        {
          id: 'out-chem-2',
          title: '2. Molar Scaling & Sign Convention',
          summary: 'Convert q to kJ, divide by limiting moles n, and assign − for exothermic or + for endothermic.',
        },
      ],
      whatsNext: [
        {
          id: 'next-chem-1',
          label: 'Activation Energy & Rate Laws',
          targetNodeId: 'chem-sub-arrhenius',
          rationale: 'Connect enthalpy ΔH (thermodynamics) with activation energy Ea (kinetics).',
        },
      ],
      takeaways: [
        {
          id: 'tk-chem-1',
          text: 'For solution neutralisation, m in q = mcΔT is the TOTAL combined solution mass (V₁ + V₂ cm³ ≈ g), never the salt mass.',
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
    'math-sub-tangents': {
      nodeId: 'math-sub-tangents',
      bigPicture:
        'Differentiation captures instantaneous rates of change by shrinking secant chords to zero width, unlocking exact tangent/normal geometry and second-derivative optimisation.',
      subtopicOutline: [
        {
          id: 'out-math-1',
          title: '1. First Principles Limit',
          summary: 'Chord gradient [f(x+h) - f(x)]/h approaches f′(x) as h → 0.',
        },
        {
          id: 'out-math-2',
          title: '2. Perpendicularity & Turning Points',
          summary: 'Normal gradient is -1/f′(x₁); stationary points satisfy dy/dx = 0.',
        },
      ],
      whatsNext: [
        {
          id: 'next-math-1',
          label: 'Constant Acceleration & Pulleys',
          targetNodeId: 'math-sub-suvat',
          rationale: 'See how ds/dt = v and dv/dt = a connect calculus directly to kinematics.',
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
    'eng-sub-passage': {
      nodeId: 'eng-sub-passage',
      bigPicture:
        'The passage builds a central paradox—physical crowding paired with emotional isolation—using architectural metaphors ("amphitheatre", "limestone") and precise Latinate adjectives ("perfunctory", "ephemeral") before shifting toward guarded hope.',
      subtopicOutline: [
        {
          id: 'out-eng-1',
          title: '1. Spatial Isolation Motif',
          summary: 'Contrast between "glass-walled atrium" / "dense proximity" and "quiet alienation".',
        },
        {
          id: 'out-eng-2',
          title: '2. Volta / Shift in Paragraph 2',
          summary: '"Yet beneath this veneer…" exposes fragility ("precarious") of urban detachment.',
        },
      ],
      whatsNext: [
        {
          id: 'next-eng-1',
          label: 'Academic & Literary Lexicon',
          targetNodeId: 'eng-ch-vocab',
          rationale: 'Practice integrating high-register diction into timed commentary paragraphs.',
        },
      ],
      takeaways: [
        {
          id: 'tk-eng-1',
          text: 'Pair lexical choices ("veneer", "curated indifference") with tone shifts when analysing persuasive or descriptive prose.',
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
      title: 'Weight Component Parallel to Inclined Plane',
      latex: 'F_{\\parallel} = m g \\sin\\theta',
      variables: [
        { symbol: 'F_{\\parallel}', name: 'Downhill weight component', unit: 'N' },
        { symbol: 'm', name: 'Mass of object', unit: 'kg' },
        { symbol: 'g', name: 'Gravitational field strength (9.81)', unit: 'm s⁻²' },
        { symbol: '\\theta', name: 'Angle of incline to horizontal', unit: '° or rad' },
      ],
      derivationSteps: [
        {
          step: 'Weight acts vertically downward with magnitude W = mg.',
          latex: 'W = m g',
        },
        {
          step: 'By similar right triangles, the angle between vertical weight and the normal to the slope equals the slope angle θ.',
        },
        {
          step: 'The component parallel to the slope sits opposite angle θ, giving sin θ.',
          latex: 'F_{\\parallel} = W \\sin\\theta = m g \\sin\\theta, \\quad R = m g \\cos\\theta',
        },
      ],
      conditionsAndTraps: [
        {
          condition: 'Valid on rigid flat inclines with θ measured from the horizontal.',
          examTrap: 'If a question gives the angle from the VERTICAL wall instead, sin and cos swap! Also remember normal reaction R = mg cos θ drops below mg cos θ if another upward force (e.g. angled tension) acts.',
        },
      ],
      createdAt: NOW,
    },
    {
      id: 'fm-phys-2',
      nodeId: 'phys-sub-inclined',
      subject: 'physics',
      title: 'Projectile Vertical Displacement',
      latex: 'y = (u \\sin\\theta) t - \\frac{1}{2} g t^2',
      variables: [
        { symbol: 'y', name: 'Vertical displacement above launch height', unit: 'm' },
        { symbol: 'u', name: 'Initial launch speed', unit: 'm s⁻¹' },
        { symbol: '\\theta', name: 'Launch elevation angle', unit: '° or rad' },
        { symbol: 't', name: 'Time of flight', unit: 's' },
        { symbol: 'g', name: 'Acceleration due to gravity', unit: 'm s⁻²' },
      ],
      derivationSteps: [
        {
          step: 'Resolve initial velocity along vertical axis (upward positive):',
          latex: 'u_y = u \\sin\\theta',
        },
        {
          step: 'Integrate constant downward acceleration a_y = -g twice with respect to time, or apply s = ut + ½at².',
          latex: 'v_y = u \\sin\\theta - g t \\implies y = \\int_0^t v_y \\, dt = (u\\sin\\theta)t - \\frac{1}{2}gt^2',
        },
      ],
      conditionsAndTraps: [
        {
          condition: 'Assumes uniform gravity and negligible air resistance.',
          examTrap: 'Never plug total speed u into vertical SUVAT without multiplying by sin θ! And when landing below launch height (cliff problem), y is NEGATIVE.',
        },
      ],
      createdAt: NOW,
    },
    {
      id: 'fm-chem-1',
      nodeId: 'chem-sub-calorimetry',
      subject: 'chemistry',
      title: 'Solution Calorimetry Enthalpy Change',
      latex: '\\Delta H = -\\frac{m c \\Delta T}{1000 \\cdot n_{\\text{lim}}}',
      variables: [
        { symbol: '\\Delta H', name: 'Molar enthalpy change', unit: 'kJ mol⁻¹' },
        { symbol: 'm', name: 'Total mass of heated water/solution', unit: 'g' },
        { symbol: 'c', name: 'Specific heat capacity of water (4.18)', unit: 'J g⁻¹ K⁻¹' },
        { symbol: '\\Delta T', name: 'Temperature change (T_final − T_initial)', unit: 'K or °C' },
        { symbol: 'n_{\\text{lim}}', name: 'Moles of limiting reactant', unit: 'mol' },
      ],
      derivationSteps: [
        {
          step: 'Heat energy absorbed by the surroundings (water/solution) is q = mcΔT in Joules.',
          latex: 'q = m c \\Delta T',
        },
        {
          step: 'By energy conservation, chemical system enthalpy change equals −q (exothermic heats solution, so ΔH < 0).',
          latex: '\\Delta H_{\\text{total}} = -q',
        },
        {
          step: 'Convert Joules to kJ (÷1000) and scale per mole of limiting reactant.',
          latex: '\\Delta H = \\frac{-m c \\Delta T}{1000 \\cdot n_{\\text{lim}}}',
        },
      ],
      conditionsAndTraps: [
        {
          condition: 'Assumes aqueous solution density = 1.00 g cm⁻³, specific heat capacity = 4.18 J g⁻¹ K⁻¹, and zero heat loss.',
          examTrap: 'Students frequently forget to ADD the two solution volumes together for m, or divide by the excess reagent moles instead of the limiting reagent!',
        },
      ],
      createdAt: NOW,
    },
    {
      id: 'fm-math-1',
      nodeId: 'math-sub-tangents',
      subject: 'math1',
      title: 'Differentiation from First Principles & Normal Line',
      latex: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}, \\qquad y - y_1 = -\\frac{1}{f'(x_1)}(x - x_1)",
      variables: [
        { symbol: "f'(x)", name: 'Instantaneous gradient function', unit: 'dimensionless' },
        { symbol: 'h', name: 'Infinitesimal horizontal step', unit: 'units of x' },
        { symbol: '(x_1, y_1)', name: 'Point of tangency on curve', unit: 'coordinates' },
      ],
      derivationSteps: [
        {
          step: 'Construct the secant chord joining (x, f(x)) and (x+h, f(x+h)):',
          latex: 'm_{\\text{chord}} = \\frac{f(x+h) - f(x)}{(x+h) - x} = \\frac{f(x+h) - f(x)}{h}',
        },
        {
          step: 'Expand numerator, cancel h in denominator, then take h → 0 to obtain exact tangent gradient m_T.',
        },
        {
          step: 'Two non-vertical perpendicular lines satisfy m_T · m_N = -1, giving normal gradient -1/f′(x₁).',
          latex: 'm_N = -\\frac{1}{m_T}',
        },
      ],
      conditionsAndTraps: [
        {
          condition: 'Function f must be continuous and smooth at x₁; normal formula assumes f′(x₁) ≠ 0.',
          examTrap: 'In "differentiate from first principles" proofs, writing h = 0 before cancelling h loses proof marks—always keep lim(h→0) until the final substitution. Also if f′(x₁) = 0, the normal is a vertical line x = x₁.',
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
        title: 'Root Cortex & Casparian Strip Pathways',
        caption: 'What to look for: Trace how the apoplast pathway (cell walls) is blocked by the waxy suberin Casparian strip at the endodermis, forcing water into the symplast before entering dead xylem vessels.',
        sourceType: 'svg_generated',
        svgPresetId: 'bio-casparian',
        attribution: 'Synapse Diagram Engine • Botanical Anatomy',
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
        title: 'Free-Body Diagram on an Inclined Plane',
        caption: 'What to look for: Notice how weight mg is decomposed into mg sin θ parallel to the slope and mg cos θ perpendicular to the surface, matching the normal reaction R.',
        sourceType: 'svg_generated',
        svgPresetId: 'phys-inclined',
        attribution: 'Synapse Diagram Engine • Classical Mechanics',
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
        title: 'Exothermic vs. Endothermic Enthalpy Profile',
        caption: 'What to look for: Compare reactant vs. product enthalpy levels (ΔH < 0 for exothermic release) and notice the activation energy barrier Ea from reactants to the transition state.',
        sourceType: 'svg_generated',
        svgPresetId: 'chem-enthalpy',
        attribution: 'Synapse Diagram Engine • Chemical Energetics',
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
        title: 'Tangent, Normal & Secant Limit Plot',
        caption: 'What to look for: As step h → 0, the secant chord pivots into the exact tangent line at P(x₁, y₁), while the normal meets it cleanly at 90° with gradient −1/f′(x₁).',
        sourceType: 'svg_generated',
        svgPresetId: 'math-tangent',
        attribution: 'Synapse Diagram Engine • Coordinate Calculus',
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
        title: 'Rhetorical Tone & Tension Arc',
        caption: 'What to look for: Track how diction moves from cold urban detachment ("perfunctory", "alienation") across the pivot ("Yet beneath…") toward fragile human warmth.',
        sourceType: 'svg_generated',
        svgPresetId: 'eng-rhetoric',
        attribution: 'Synapse Diagram Engine • Literary Framing',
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
