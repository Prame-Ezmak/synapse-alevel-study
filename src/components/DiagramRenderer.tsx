import { memo, useEffect, useState } from 'react';
import type { SubjectId, VisualAid } from '../types/study';
import { SUBJECT_METAS } from '../data/seedData';
import { localStudyRepository } from '../services/storage';

function resolvePublicAssetUrl(url: string): string {
  if (url.startsWith('/diagrams/')) {
    const base = import.meta.env.BASE_URL || './';
    return `${base.endsWith('/') ? base : `${base}/`}${url.slice(1)}`;
  }
  return url;
}

interface DiagramRendererProps {
  visual: VisualAid;
  subject: SubjectId | 'hub';
  topicTitle: string;
}

export const DiagramRenderer = memo(function DiagramRenderer({
  visual,
  subject,
  topicTitle,
}: DiagramRendererProps) {
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    let activeUrl: string | null = null;
    let cancelled = false;

    if (visual.sourceType === 'custom_upload' && visual.customBlobKey) {
      localStudyRepository.loadBlob(visual.customBlobKey).then((rec) => {
        if (cancelled || !rec) return;
        const blob =
          rec.data instanceof Blob
            ? rec.data
            : new Blob([rec.data], { type: rec.mimeType || 'image/png' });
        activeUrl = URL.createObjectURL(blob);
        setBlobUrl(activeUrl);
      });
    } else {
      setBlobUrl(null);
    }

    return () => {
      cancelled = true;
      if (activeUrl) URL.revokeObjectURL(activeUrl);
    };
  }, [visual.sourceType, visual.customBlobKey, visual.imageUrl, visual.variantIndex]);

  if (visual.sourceType === 'custom_upload' && blobUrl) {
    return (
      <div className="relative w-full overflow-hidden rounded-lg bg-slate-950/60 border border-[var(--border-subtle)] flex items-center justify-center p-2">
        <img
          src={blobUrl}
          alt={visual.title}
          width={640}
          height={360}
          className="max-h-60 w-auto object-contain rounded"
        />
      </div>
    );
  }

  if (
    (visual.sourceType === 'wikimedia' || visual.sourceType === 'local_asset') &&
    visual.imageUrl &&
    !imgFailed
  ) {
    return (
      <div className="relative w-full overflow-hidden rounded-lg bg-[#0d1322] border border-[var(--border-subtle)] flex items-center justify-center p-2">
        <img
          src={resolvePublicAssetUrl(visual.imageUrl)}
          alt={visual.title}
          width={640}
          height={360}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="max-h-64 w-auto object-contain rounded"
        />
      </div>
    );
  }

  const accent =
    subject !== 'hub' && SUBJECT_METAS[subject]
      ? SUBJECT_METAS[subject].accentHex
      : '#38BDF8';

  return (
    <div className="relative w-full overflow-hidden rounded-lg bg-[#0d1322] border border-[var(--border-subtle)]">
      <PresetSvgDiagram
        presetId={visual.svgPresetId || 'dynamic-concept'}
        accent={accent}
        topicTitle={topicTitle}
      />
    </div>
  );
});

function PresetSvgDiagram({
  presetId,
  accent,
  topicTitle,
}: {
  presetId: string;
  accent: string;
  topicTitle: string;
}) {
  switch (presetId) {
    case 'bio-casparian':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-auto block" role="img" aria-label="Root cortex and Casparian strip pathways">
          <rect width="640" height="280" fill="#0d1322" />
          {/* Soil */}
          <rect x="16" y="34" width="84" height="212" rx="8" fill="#172033" stroke="#334155" />
          <text x="58" y="56" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">SOIL H₂O</text>
          {/* Root Hair & Epidermis */}
          <path d="M 100 120 L 42 120 Q 28 120 28 135 Q 28 150 42 150 L 100 150 L 100 220 L 175 220 L 175 50 L 100 50 Z" fill="#12302a" stroke="#10b981" strokeWidth="2" />
          <text x="138" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="600">Root Hair</text>
          {/* Cortex Cells */}
          <rect x="185" y="55" width="95" height="75" rx="8" fill="#152c28" stroke="#34d399" strokeWidth="1.5" />
          <rect x="185" y="142" width="95" height="75" rx="8" fill="#152c28" stroke="#34d399" strokeWidth="1.5" />
          <rect x="290" y="55" width="95" height="75" rx="8" fill="#152c28" stroke="#34d399" strokeWidth="1.5" />
          <rect x="290" y="142" width="95" height="75" rx="8" fill="#152c28" stroke="#34d399" strokeWidth="1.5" />
          <text x="285" y="42" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="600">Cortex Cells</text>
          {/* Endodermis + Casparian Strip */}
          <rect x="398" y="52" width="54" height="170" rx="6" fill="#231c2e" stroke="#f59e0b" strokeWidth="2" />
          <rect x="420" y="52" width="10" height="170" fill="#ef4444" opacity="0.85" />
          <text x="425" y="40" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">Casparian Strip</text>
          <text x="425" y="242" textAnchor="middle" fill="#fca5a5" fontSize="10">Suberin blocks apoplast</text>
          {/* Xylem Vessel */}
          <rect x="476" y="42" width="136" height="190" rx="10" fill="#10253a" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="544" y="68" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700">XYLEM VESSEL</text>
          <text x="544" y="218" textAnchor="middle" fill="#94a3b8" fontSize="10">Cohesion-Tension ↑</text>
          {/* Apoplast path (dashed amber through walls) */}
          <path d="M 65 104 L 180 104 L 180 136 L 415 136" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6 4" />
          <line x1="414" y1="128" x2="414" y2="144" stroke="#ef4444" strokeWidth="3" />
          {/* Symplast path (solid cyan through cytoplasm/plasmodesmata) */}
          <path d="M 65 140 L 145 140 L 235 180 L 340 180 L 426 180 L 520 180 L 520 92" fill="none" stroke="#38bdf8" strokeWidth="3" />
          <polygon points="520,82 514,94 526,94" fill="#38bdf8" />
          {/* Legend */}
          <line x1="26" y1="260" x2="54" y2="260" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="62" y="264" fill="#fcd34d" fontSize="11">Apoplast (Cell Wall)</text>
          <line x1="210" y1="260" x2="238" y2="260" stroke="#38bdf8" strokeWidth="3" />
          <text x="246" y="264" fill="#7dd3fc" fontSize="11">Symplast (Plasmodesmata → Xylem)</text>
        </svg>
      );

    case 'bio-phloem-massflow':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Phloem mass flow diagram">
          <rect width="640" height="270" fill="#0d1322" />
          <rect x="44" y="34" width="130" height="72" rx="10" fill="#133129" stroke="#10b981" strokeWidth="2" />
          <text x="109" y="64" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">SOURCE (Leaf)</text>
          <text x="109" y="84" textAnchor="middle" fill="#cbd5e1" fontSize="10">Sucrose made</text>
          <rect x="44" y="164" width="130" height="72" rx="10" fill="#2b1e2e" stroke="#fb7185" strokeWidth="2" />
          <text x="109" y="194" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700">SINK (Root/Fruit)</text>
          <text x="109" y="214" textAnchor="middle" fill="#cbd5e1" fontSize="10">Sucrose unloaded</text>
          {/* Companion Cell */}
          <rect x="215" y="42" width="110" height="56" rx="8" fill="#1c273c" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="270" y="66" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">Companion Cell</text>
          <text x="270" y="82" textAnchor="middle" fill="#94a3b8" fontSize="10">ATP + H⁺ co-transport</text>
          {/* Sieve Tube */}
          <rect x="360" y="32" width="108" height="206" rx="10" fill="#142b26" stroke="#10b981" strokeWidth="2.5" />
          <line x1="360" y1="135" x2="468" y2="135" stroke="#34d399" strokeWidth="2" strokeDasharray="5 5" />
          <text x="414" y="56" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="700">Sieve Tube</text>
          <text x="414" y="75" textAnchor="middle" fill="#7dd3fc" fontSize="10">High P (H₂O enters)</text>
          <text x="414" y="218" textAnchor="middle" fill="#fda4af" fontSize="10">Lower P (H₂O exits)</text>
          {/* Xylem adjacent */}
          <rect x="502" y="32" width="90" height="206" rx="8" fill="#10253a" stroke="#38bdf8" strokeWidth="2" />
          <text x="547" y="138" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">Xylem</text>
          {/* Flow arrows */}
          <path d="M 176 70 L 212 70 M 327 70 L 356 70" stroke="#fbbf24" strokeWidth="2.5" />
          <path d="M 500 84 L 470 84" stroke="#38bdf8" strokeWidth="2.5" />
          <path d="M 414 92 L 414 190" stroke="#10b981" strokeWidth="3.5" />
          <polygon points="414,200 407,186 421,186" fill="#10b981" />
          <path d="M 358 200 L 178 200" stroke="#fb7185" strokeWidth="2.5" />
          <path d="M 470 200 L 500 200" stroke="#38bdf8" strokeWidth="2.5" />
        </svg>
      );

    case 'bio-light-reaction':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Light dependent reaction Z-scheme">
          <rect width="640" height="270" fill="#0d1322" />
          <rect x="20" y="95" width="600" height="80" rx="12" fill="#112722" stroke="#10b981" strokeWidth="1.5" strokeDasharray="6 4" />
          <text x="320" y="114" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="600">THYLAKOID MEMBRANE (Z-SCHEME & CHEMIOSMOSIS)</text>
          <circle cx="120" cy="142" r="32" fill="#1b4332" stroke="#34d399" strokeWidth="2" />
          <text x="120" y="146" textAnchor="middle" fill="#ecfdf5" fontSize="12" fontWeight="700">PS II</text>
          <rect x="225" y="120" width="90" height="44" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <text x="270" y="146" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="600">ETC Pumps H⁺</text>
          <circle cx="390" cy="142" r="32" fill="#1b4332" stroke="#34d399" strokeWidth="2" />
          <text x="390" y="146" textAnchor="middle" fill="#ecfdf5" fontSize="12" fontWeight="700">PS I</text>
          <rect x="490" y="118" width="106" height="48" rx="10" fill="#2e2445" stroke="#a78bfa" strokeWidth="2" />
          <text x="543" y="140" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontWeight="700">ATP Synthase</text>
          <text x="543" y="156" textAnchor="middle" fill="#c4b5fd" fontSize="10">ADP + Pi → ATP</text>
          <text x="120" y="214" textAnchor="middle" fill="#7dd3fc" fontSize="11">H₂O → ½O₂ + 2H⁺ + 2e⁻</text>
          <text x="390" y="54" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">NADP⁺ + 2H⁺ + 2e⁻ → NADPH</text>
          <path d="M 152 142 L 222 142 M 317 142 L 356 142" stroke="#fbbf24" strokeWidth="2.5" />
          <path d="M 390 108 L 390 66" stroke="#fbbf24" strokeWidth="2.5" />
          <text x="55" y="64" fill="#fbbf24" fontSize="11">☀ Photons</text>
          <path d="M 78 72 L 104 112" stroke="#fbbf24" strokeWidth="2" />
        </svg>
      );

    case 'bio-biomolecules-enzyme':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Enzyme inhibition kinetics">
          <rect width="640" height="270" fill="#0d1322" />
          <line x1="70" y1="26" x2="70" y2="226" stroke="#64748b" strokeWidth="2" />
          <line x1="70" y1="226" x2="405" y2="226" stroke="#64748b" strokeWidth="2" />
          <text x="36" y="128" transform="rotate(-90 36 128)" textAnchor="middle" fill="#94a3b8" fontSize="11">Reaction Rate (v)</text>
          <text x="238" y="250" textAnchor="middle" fill="#94a3b8" fontSize="11">Substrate Concentration [S]</text>
          <line x1="70" y1="54" x2="395" y2="54" stroke="#475569" strokeDasharray="5 4" />
          <text x="78" y="46" fill="#6ee7b7" fontSize="10" fontWeight="700">Vmax</text>
          <line x1="70" y1="140" x2="395" y2="140" stroke="#334155" strokeDasharray="3 3" />
          <text x="78" y="135" fill="#94a3b8" fontSize="9">½ Vmax</text>
          {/* Normal */}
          <path d="M 70 226 C 102 104 165 62 390 56" fill="none" stroke="#10b981" strokeWidth="3" />
          {/* Competitive */}
          <path d="M 70 226 C 155 150 245 78 390 62" fill="none" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="6 3" />
          {/* Non-competitive */}
          <path d="M 70 226 C 110 155 170 128 390 124" fill="none" stroke="#fb7185" strokeWidth="2.8" />
          <text x="315" y="74" fill="#6ee7b7" fontSize="10" fontWeight="700">Normal</text>
          <text x="255" y="106" fill="#fcd34d" fontSize="10" fontWeight="700">Competitive (↑Km)</text>
          <text x="278" y="142" fill="#fda4af" fontSize="10" fontWeight="700">Non-comp (↓Vmax)</text>
          {/* Summary Card */}
          <rect x="424" y="34" width="194" height="196" rx="10" fill="#131e31" stroke="#334155" strokeWidth="1.5" />
          <text x="521" y="58" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Active vs Allosteric Site</text>
          <rect x="438" y="74" width="166" height="44" rx="6" fill="#1b2a1e" stroke="#10b981" />
          <text x="521" y="93" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="700">Competitive Inhibitor</text>
          <text x="521" y="109" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">แย่งจับ Active site • เพิ่ม [S] แก้ได้</text>
          <rect x="438" y="128" width="166" height="44" rx="6" fill="#2c1922" stroke="#fb7185" />
          <text x="521" y="147" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">Non-Competitive Inhibitor</text>
          <text x="521" y="163" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">จับ Allosteric • เปลี่ยนรูป Active site</text>
          <rect x="438" y="182" width="166" height="36" rx="6" fill="#1b2336" stroke="#38bdf8" />
          <text x="521" y="204" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="600">Induced Fit stabilizes Transition State</text>
        </svg>
      );

    case 'bio-membrane-transport':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Cell membrane transport diagram">
          <rect width="640" height="270" fill="#0d1322" />
          <text x="320" y="26" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">EXTRACELLULAR FLUID (High Na⁺, Low K⁺)</text>
          {/* Phospholipid Bilayer Band */}
          <rect x="28" y="96" width="584" height="72" rx="10" fill="#162238" stroke="#334155" />
          <line x1="28" y1="106" x2="612" y2="106" stroke="#38bdf8" strokeWidth="4" strokeDasharray="8 4" />
          <line x1="28" y1="158" x2="612" y2="158" stroke="#38bdf8" strokeWidth="4" strokeDasharray="8 4" />
          {/* 1. Simple Diffusion */}
          <line x1="92" y1="54" x2="92" y2="206" stroke="#10b981" strokeWidth="2.8" />
          <polygon points="92,214 87,202 97,202" fill="#10b981" />
          <text x="92" y="232" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Simple Diffusion</text>
          <text x="92" y="246" textAnchor="middle" fill="#94a3b8" fontSize="9">O₂, CO₂, Non-polar</text>
          {/* 2. Channel / Facilitated */}
          <rect x="200" y="88" width="44" height="88" rx="10" fill="#12302a" stroke="#34d399" strokeWidth="2" />
          <line x1="222" y1="54" x2="222" y2="206" stroke="#38bdf8" strokeWidth="2.8" />
          <polygon points="222,214 217,202 227,202" fill="#38bdf8" />
          <text x="222" y="232" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">Facilitated (Aquaporin)</text>
          <text x="222" y="246" textAnchor="middle" fill="#94a3b8" fontSize="9">Down gradient • No ATP</text>
          {/* 3. Active Transport Na+/K+ Pump */}
          <rect x="352" y="86" width="66" height="92" rx="12" fill="#2a1f16" stroke="#f59e0b" strokeWidth="2.4" />
          <text x="385" y="128" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">Na⁺/K⁺</text>
          <text x="385" y="143" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">ATPase</text>
          <line x1="368" y1="196" x2="368" y2="54" stroke="#f59e0b" strokeWidth="2.4" />
          <polygon points="368,46 363,58 373,58" fill="#f59e0b" />
          <text x="342" y="64" textAnchor="end" fill="#fcd34d" fontSize="9.5" fontWeight="700">3 Na⁺ out</text>
          <line x1="402" y1="54" x2="402" y2="196" stroke="#a78bfa" strokeWidth="2.4" />
          <polygon points="402,204 397,192 407,192" fill="#a78bfa" />
          <text x="424" y="64" fill="#ddd6fe" fontSize="9.5" fontWeight="700">2 K⁺ in</text>
          <text x="385" y="232" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">Active Transport (ATP)</text>
          <text x="385" y="246" textAnchor="middle" fill="#94a3b8" fontSize="9">Against concentration gradient</text>
          {/* 4. Bulk Transport */}
          <circle cx="545" cy="196" r="24" fill="#23192d" stroke="#fb7185" strokeWidth="2" strokeDasharray="4 3" />
          <text x="545" y="200" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">Vesicle</text>
          <text x="545" y="232" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">Bulk (ATP)</text>
          <text x="545" y="246" textAnchor="middle" fill="#94a3b8" fontSize="9">Endo / Exocytosis</text>
        </svg>
      );

    case 'bio-cell-cycle-dna':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Cell cycle DNA content Mitosis vs Meiosis">
          <rect width="640" height="270" fill="#0d1322" />
          <line x1="65" y1="30" x2="65" y2="218" stroke="#64748b" strokeWidth="2" />
          <line x1="65" y1="218" x2="430" y2="218" stroke="#64748b" strokeWidth="2" />
          <text x="55" y="64" textAnchor="end" fill="#cbd5e1" fontSize="10" fontWeight="700">4C</text>
          <text x="55" y="136" textAnchor="end" fill="#cbd5e1" fontSize="10" fontWeight="700">2C</text>
          <text x="55" y="178" textAnchor="end" fill="#cbd5e1" fontSize="10" fontWeight="700">1C (n)</text>
          <text x="102" y="236" textAnchor="middle" fill="#94a3b8" fontSize="10">G₁</text>
          <text x="166" y="236" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="700">S-phase</text>
          <text x="235" y="236" textAnchor="middle" fill="#94a3b8" fontSize="10">G₂</text>
          <text x="295" y="236" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">M / M-I</text>
          <text x="368" y="236" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">Meiosis II</text>
          {/* Mitosis path */}
          <polyline points="65,134 128,134 202,60 278,60 292,134 415,134" fill="none" stroke="#10b981" strokeWidth="3" />
          {/* Meiosis drop */}
          <polyline points="292,134 352,134 368,176 415,176" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="6 3" />
          <text x="145" y="102" fill="#fcd34d" fontSize="10" fontWeight="600">DNA Replication</text>
          <text x="348" y="122" fill="#6ee7b7" fontSize="10" fontWeight="700">Mitosis → 2n</text>
          <text x="362" y="194" fill="#7dd3fc" fontSize="10" fontWeight="700">Meiosis → n</text>
          {/* Key summary */}
          <rect x="448" y="34" width="172" height="190" rx="10" fill="#131e31" stroke="#334155" />
          <text x="534" y="58" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Critical Exam Traps</text>
          <text x="462" y="84" fill="#fcd34d" fontSize="10" fontWeight="700">• S-phase:</text>
          <text x="462" y="100" fill="#cbd5e1" fontSize="9.5">DNA ×2 (2C→4C), Chromosome ยังเท่าเดิม!</text>
          <text x="462" y="126" fill="#7dd3fc" fontSize="10" fontWeight="700">• Meiosis I (Reduction):</text>
          <text x="462" y="142" fill="#cbd5e1" fontSize="9.5">Prophase I: Crossing Over (Chiasma)</text>
          <text x="462" y="157" fill="#cbd5e1" fontSize="9.5">Anaphase I: แยก Homologous</text>
          <text x="462" y="184" fill="#fda4af" fontSize="10" fontWeight="700">• Meiosis II:</text>
          <text x="462" y="200" fill="#cbd5e1" fontSize="9.5">แยก Sister Chromatids → 4 เซลล์ (n)</text>
        </svg>
      );

    case 'bio-cellular-respiration':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Cellular respiration ATP pathways">
          <rect width="640" height="270" fill="#0d1322" />
          <rect x="20" y="34" width="128" height="194" rx="10" fill="#162238" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="84" y="58" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">1. Glycolysis</text>
          <text x="84" y="76" textAnchor="middle" fill="#94a3b8" fontSize="9.5">(Cytosol • No O₂)</text>
          <text x="84" y="114" textAnchor="middle" fill="#f1f5f9" fontSize="10">Glucose (6C)</text>
          <text x="84" y="132" textAnchor="middle" fill="#f1f5f9" fontSize="10">↓</text>
          <text x="84" y="150" textAnchor="middle" fill="#f1f5f9" fontSize="10">2 Pyruvate (3C)</text>
          <text x="84" y="188" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">+2 ATP (Net)</text>
          <text x="84" y="206" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">+2 NADH</text>
          {/* Step 2 */}
          <rect x="168" y="54" width="122" height="154" rx="10" fill="#1b263b" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="229" y="78" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontWeight="700">2. Pyruvate Ox</text>
          <text x="229" y="96" textAnchor="middle" fill="#94a3b8" fontSize="9">(Matrix)</text>
          <text x="229" y="128" textAnchor="middle" fill="#f1f5f9" fontSize="10">2 Acetyl-CoA (2C)</text>
          <text x="229" y="154" textAnchor="middle" fill="#fda4af" fontSize="9.5">+2 CO₂ out</text>
          <text x="229" y="176" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">+2 NADH</text>
          {/* Step 3 */}
          <rect x="310" y="34" width="145" height="194" rx="10" fill="#12302a" stroke="#10b981" strokeWidth="2" />
          <text x="382" y="58" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">3. Krebs Cycle</text>
          <text x="382" y="76" textAnchor="middle" fill="#94a3b8" fontSize="9.5">(Matrix • 2 Turns)</text>
          <circle cx="382" cy="118" r="24" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="5 3" />
          <text x="382" y="122" textAnchor="middle" fill="#a7f3d0" fontSize="9.5" fontWeight="700">4C → 6C</text>
          <text x="382" y="168" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">+2 GTP (ATP)</text>
          <text x="382" y="186" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">+6 NADH, +2 FADH₂</text>
          <text x="382" y="204" textAnchor="middle" fill="#fda4af" fontSize="9.5">+4 CO₂ out</text>
          {/* Step 4 */}
          <rect x="475" y="34" width="145" height="194" rx="10" fill="#271d3d" stroke="#a78bfa" strokeWidth="2" />
          <text x="547" y="58" textAnchor="middle" fill="#ddd6fe" fontSize="10.5" fontWeight="700">4. ETC + ATP Synth</text>
          <text x="547" y="76" textAnchor="middle" fill="#94a3b8" fontSize="9.5">(Inner Cristae)</text>
          <text x="547" y="114" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">10 NADH &amp; 2 FADH₂</text>
          <text x="547" y="134" textAnchor="middle" fill="#7dd3fc" fontSize="9.5">Final e⁻ Acceptor: O₂</text>
          <text x="547" y="154" textAnchor="middle" fill="#6ee7b7" fontSize="9.5">→ H₂O + H⁺ gradient</text>
          <text x="547" y="192" textAnchor="middle" fill="#c4b5fd" fontSize="11.5" fontWeight="700">~26–28 ATP</text>
          <text x="547" y="210" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">Total: ~30–32 ATP</text>
          <path d="M 149 130 L 166 130 M 291 130 L 308 130 M 456 130 L 473 130" stroke="#fbbf24" strokeWidth="2.5" />
        </svg>
      );

    case 'bio-plant-repro':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Double fertilization and Auxin phototropism">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Left: Double Fertilization */}
          <rect x="20" y="24" width="290" height="222" rx="12" fill="#112722" stroke="#10b981" strokeWidth="1.8" />
          <text x="165" y="48" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700">Double Fertilization (พืชดอก)</text>
          <ellipse cx="165" cy="144" rx="82" ry="62" fill="#17382e" stroke="#34d399" strokeWidth="2" />
          <circle cx="145" cy="176" r="14" fill="#fb7185" opacity="0.85" />
          <text x="195" y="180" fill="#fda4af" fontSize="10" fontWeight="700">Egg (n) + Sperm₁ → 2n</text>
          <circle cx="165" cy="132" r="11" fill="#fbbf24" opacity="0.85" />
          <circle cx="185" cy="132" r="11" fill="#fbbf24" opacity="0.85" />
          <text x="165" y="108" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">2 Polar (n+n) + Sperm₂ → 3n Endosperm</text>
          <path d="M 85 72 Q 112 162 136 176" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="64" y="68" fill="#7dd3fc" fontSize="9.5" fontWeight="600">Pollen tube</text>
          {/* Right: Phototropism & Hormones */}
          <rect x="330" y="24" width="290" height="222" rx="12" fill="#162133" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="475" y="48" textAnchor="middle" fill="#fcd34d" fontSize="11.5" fontWeight="700">Phototropism &amp; 5 Plant Hormones</text>
          <text x="355" y="92" fill="#fbbf24" fontSize="11" fontWeight="700">☀ Light →</text>
          <path d="M 465 186 Q 465 112 430 82 L 452 80 Q 492 114 492 186 Z" fill="#1b4332" stroke="#34d399" strokeWidth="2" />
          <text x="510" y="128" fill="#fda4af" fontSize="9.5" fontWeight="700">Auxin (IAA) หนีแสง</text>
          <text x="510" y="143" fill="#cbd5e1" fontSize="9">ฝั่งมืดยืดเร็ว → ยอดโค้งหาแสง</text>
          <text x="348" y="210" fill="#6ee7b7" fontSize="9.5">• GA: งอก/ยืดข้อ | CK: แบ่งเซลล์ต้านแก่</text>
          <text x="348" y="228" fill="#fda4af" fontSize="9.5">• ABA: ปิดปากใบ | Ethylene: สุก/ร่วง (Gas)</text>
        </svg>
      );

    case 'bio-calvin-c4cam':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="C3 vs C4 vs CAM photosynthesis">
          <rect width="640" height="270" fill="#0d1322" />
          {/* C3 */}
          <rect x="20" y="30" width="188" height="212" rx="10" fill="#172033" stroke="#38bdf8" strokeWidth="2" />
          <text x="114" y="54" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700">C₃ (ข้าว, ข้าวสาลี)</text>
          <text x="114" y="84" textAnchor="middle" fill="#f1f5f9" fontSize="10">CO₂ + RuBP (5C)</text>
          <text x="114" y="102" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="700">↓ RuBisCO</text>
          <text x="114" y="122" textAnchor="middle" fill="#6ee7b7" fontSize="10">2 × PGA (3C) → Calvin</text>
          <rect x="34" y="156" width="160" height="66" rx="8" fill="#2c1922" stroke="#fb7185" />
          <text x="114" y="178" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">Photorespiration สูง!</text>
          <text x="114" y="196" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">อากาศร้อน RuBisCO จับ O₂</text>
          <text x="114" y="211" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">เสียน้ำตาล+พลังงาน</text>
          {/* C4 */}
          <rect x="226" y="30" width="188" height="212" rx="10" fill="#12302a" stroke="#10b981" strokeWidth="2" />
          <text x="320" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">C₄ (ข้าวโพด, อ้อย)</text>
          <text x="320" y="74" textAnchor="middle" fill="#a7f3d0" fontSize="9.5" fontWeight="600">แยก "พื้นที่" (Kranz Anatomy)</text>
          <rect x="240" y="86" width="160" height="58" rx="6" fill="#183f36" stroke="#34d399" />
          <text x="320" y="106" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">1. Mesophyll (PEPcase)</text>
          <text x="320" y="124" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">PEP (3C) → OAA → Malate (4C)</text>
          <rect x="240" y="158" width="160" height="64" rx="6" fill="#142d3a" stroke="#38bdf8" />
          <text x="320" y="178" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">2. Bundle Sheath Cell</text>
          <text x="320" y="196" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">ปล่อย CO₂ เข้มข้น → Calvin</text>
          <text x="320" y="211" textAnchor="middle" fill="#6ee7b7" fontSize="9">ลด Photorespiration เกือบ 0</text>
          {/* CAM */}
          <rect x="432" y="30" width="188" height="212" rx="10" fill="#23192d" stroke="#f59e0b" strokeWidth="2" />
          <text x="526" y="54" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="700">CAM (สับปะรด, กระบองเพชร)</text>
          <text x="526" y="74" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="600">แยก "เวลา" (เปิดปากใบกลางคืน)</text>
          <rect x="446" y="86" width="160" height="58" rx="6" fill="#1b263b" stroke="#a78bfa" />
          <text x="526" y="106" textAnchor="middle" fill="#ddd6fe" fontSize="10" fontWeight="700">🌙 Night (Stomata Open)</text>
          <text x="526" y="124" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">PEPcase ตรึง CO₂ → Malate</text>
          <rect x="446" y="158" width="160" height="64" rx="6" fill="#2a221b" stroke="#f59e0b" />
          <text x="526" y="178" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">☀ Day (Stomata Closed)</text>
          <text x="526" y="196" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">สลาย Malate → Calvin Cycle</text>
          <text x="526" y="211" textAnchor="middle" fill="#6ee7b7" fontSize="9">ประหยัดน้ำสูงสุดในทะเลทราย</text>
        </svg>
      );

    case 'bio-heart-bohr':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Heart circuit and Oxygen Hemoglobin Bohr Shift">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Left: Double Circulation */}
          <rect x="20" y="24" width="265" height="222" rx="12" fill="#162133" stroke="#334155" />
          <text x="152" y="46" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700">Double Circulation &amp; Valves</text>
          <rect x="108" y="64" width="88" height="30" rx="6" fill="#133129" stroke="#10b981" />
          <text x="152" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Lungs (Pulm.)</text>
          <rect x="52" y="114" width="90" height="44" rx="6" fill="#10253a" stroke="#38bdf8" />
          <text x="97" y="134" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">RA → RV</text>
          <text x="97" y="148" textAnchor="middle" fill="#94a3b8" fontSize="9">Tricuspid (Deoxy)</text>
          <rect x="162" y="114" width="90" height="44" rx="6" fill="#2c1922" stroke="#fb7185" />
          <text x="207" y="134" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">LA → LV</text>
          <text x="207" y="148" textAnchor="middle" fill="#94a3b8" fontSize="9">Bicuspid (Thick)</text>
          <rect x="92" y="182" width="120" height="30" rx="6" fill="#1e293b" stroke="#f59e0b" />
          <text x="152" y="201" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">Body Tissues</text>
          <path d="M 97 114 L 116 94 M 188 94 L 207 114 M 207 158 L 195 182 M 109 182 L 97 158" stroke="#94a3b8" strokeWidth="2" />
          <text x="152" y="232" textAnchor="middle" fill="#94a3b8" fontSize="9">SA node (Pacemaker) → AV node → Purkinje</text>
          {/* Right: Bohr Shift */}
          <line x1="340" y1="36" x2="340" y2="218" stroke="#64748b" strokeWidth="2" />
          <line x1="340" y1="218" x2="610" y2="218" stroke="#64748b" strokeWidth="2" />
          <text x="316" y="128" transform="rotate(-90 316 128)" textAnchor="middle" fill="#94a3b8" fontSize="10">% HbO₂ Saturation</text>
          <text x="475" y="242" textAnchor="middle" fill="#94a3b8" fontSize="10">Partial Pressure pO₂ (mmHg)</text>
          <text x="475" y="34" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700">Bohr Effect (Curve Shifts Right)</text>
          {/* Normal pH 7.4 curve */}
          <path d="M 340 218 C 365 180 390 66 595 54" fill="none" stroke="#10b981" strokeWidth="3" />
          {/* Shifted right (high CO2 / low pH) */}
          <path d="M 340 218 C 385 198 430 88 602 68" fill="none" stroke="#fb7185" strokeWidth="2.8" strokeDasharray="6 3" />
          <text x="405" y="88" fill="#6ee7b7" fontSize="10" fontWeight="700">pH 7.4 (Lung)</text>
          <text x="498" y="142" fill="#fda4af" fontSize="10" fontWeight="700">↑CO₂ / ↓pH → ปล่อย O₂ ง่าย!</text>
          <path d="M 442 118 L 482 118" stroke="#fbbf24" strokeWidth="2.2" />
          <polygon points="488,118 478,113 478,123" fill="#fbbf24" />
        </svg>
      );

    case 'bio-nephron-immune':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Nephron and Immune Response">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Nephron Flow */}
          <rect x="20" y="24" width="318" height="222" rx="12" fill="#122723" stroke="#10b981" strokeWidth="1.8" />
          <text x="179" y="48" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700">Nephron: กรอง → ดูดกลับ → หลั่ง</text>
          <rect x="34" y="64" width="136" height="48" rx="6" fill="#183f36" stroke="#34d399" />
          <text x="102" y="84" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="700">1. Glomerulus</text>
          <text x="102" y="100" textAnchor="middle" fill="#cbd5e1" fontSize="9">กรองน้ำ/กลูโคส/ยูเรีย (ไม่กรองโปรตีน!)</text>
          <rect x="188" y="64" width="136" height="48" rx="6" fill="#183f36" stroke="#34d399" />
          <text x="256" y="84" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">2. PCT</text>
          <text x="256" y="100" textAnchor="middle" fill="#cbd5e1" fontSize="9">ดูดกลับ Glucose/AA 100% (Active)</text>
          <rect x="34" y="132" width="136" height="54" rx="6" fill="#10253a" stroke="#38bdf8" />
          <text x="102" y="152" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">3. Loop of Henle</text>
          <text x="102" y="167" textAnchor="middle" fill="#cbd5e1" fontSize="9">ขาลงซึมน้ำ • ขาขึ้นปั๊ม NaCl</text>
          <text x="102" y="180" textAnchor="middle" fill="#94a3b8" fontSize="8.5">(Countercurrent Multiplier)</text>
          <rect x="188" y="132" width="136" height="54" rx="6" fill="#23192d" stroke="#a78bfa" />
          <text x="256" y="152" textAnchor="middle" fill="#ddd6fe" fontSize="10" fontWeight="700">4. DCT &amp; Collecting Duct</text>
          <text x="256" y="168" textAnchor="middle" fill="#cbd5e1" fontSize="9">ADH เปิดช่องน้ำ • Aldosterone ดูด Na⁺</text>
          <text x="179" y="220" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="600">คนปกติ: ไม่พบ Glucose/Protein ในปัสสาวะ</text>
          {/* Immune Response */}
          <line x1="366" y1="54" x2="366" y2="218" stroke="#64748b" strokeWidth="2" />
          <line x1="366" y1="218" x2="616" y2="218" stroke="#64748b" strokeWidth="2" />
          <text x="492" y="38" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700">Primary vs Secondary Immunity</text>
          <path d="M 366 216 Q 405 216 420 164 Q 436 196 472 204 Q 492 178 518 46 Q 550 76 608 100" fill="none" stroke="#38bdf8" strokeWidth="3" />
          <text x="422" y="152" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">1° Response (Slow)</text>
          <text x="536" y="64" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">2° Memory Surge!</text>
          <text x="492" y="242" textAnchor="middle" fill="#94a3b8" fontSize="10">Memory B/T Cells → เร็วและสูงกว่า 10–100×</text>
        </svg>
      );

    case 'bio-action-potential':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Neuron Action Potential and Sarcomere">
          <rect width="640" height="270" fill="#0d1322" />
          <line x1="65" y1="30" x2="65" y2="220" stroke="#64748b" strokeWidth="2" />
          <line x1="65" y1="180" x2="395" y2="180" stroke="#334155" strokeDasharray="4 4" />
          <text x="55" y="184" textAnchor="end" fill="#94a3b8" fontSize="9.5">−70mV</text>
          <line x1="65" y1="146" x2="395" y2="146" stroke="#f59e0b" strokeDasharray="5 3" />
          <text x="55" y="150" textAnchor="end" fill="#fcd34d" fontSize="9.5">−55mV</text>
          <text x="55" y="54" textAnchor="end" fill="#fda4af" fontSize="9.5">+30mV</text>
          {/* Spike trace */}
          <polyline points="65,180 125,180 165,146 210,50 255,198 295,204 335,180 390,180" fill="none" stroke="#10b981" strokeWidth="3.2" />
          <text x="155" y="110" fill="#6ee7b7" fontSize="9.5" fontWeight="700">Depolarization</text>
          <text x="155" y="124" fill="#cbd5e1" fontSize="9">(Na⁺ เข้า)</text>
          <text x="236" y="102" fill="#fda4af" fontSize="9.5" fontWeight="700">Repolarization</text>
          <text x="236" y="116" fill="#cbd5e1" fontSize="9">(K⁺ ออก)</text>
          <text x="278" y="220" textAnchor="middle" fill="#7dd3fc" fontSize="9.5">Hyperpolarization (K⁺ ปิดช้า)</text>
          <text x="230" y="246" textAnchor="middle" fill="#94a3b8" fontSize="10">All-or-None Threshold −55 mV</text>
          {/* Sarcomere Inset */}
          <rect x="415" y="34" width="205" height="202" rx="12" fill="#162133" stroke="#334155" />
          <text x="517" y="56" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">Sarcomere Sliding Filament</text>
          <line x1="435" y1="84" x2="435" y2="156" stroke="#94a3b8" strokeWidth="3" />
          <line x1="598" y1="84" x2="598" y2="156" stroke="#94a3b8" strokeWidth="3" />
          <text x="435" y="78" textAnchor="middle" fill="#cbd5e1" fontSize="9">Z</text>
          <text x="598" y="78" textAnchor="middle" fill="#cbd5e1" fontSize="9">Z</text>
          {/* Thin actin */}
          <line x1="435" y1="100" x2="495" y2="100" stroke="#38bdf8" strokeWidth="3" />
          <line x1="598" y1="100" x2="538" y2="100" stroke="#38bdf8" strokeWidth="3" />
          <line x1="435" y1="140" x2="495" y2="140" stroke="#38bdf8" strokeWidth="3" />
          <line x1="598" y1="140" x2="538" y2="140" stroke="#38bdf8" strokeWidth="3" />
          {/* Thick myosin */}
          <line x1="472" y1="120" x2="562" y2="120" stroke="#fb7185" strokeWidth="5" />
          <text x="517" y="182" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">หดตัว: A-band คงที่เสมอ!</text>
          <text x="517" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">I-band &amp; H-zone แคบลง</text>
          <text x="517" y="216" textAnchor="middle" fill="#fcd34d" fontSize="9">Ca²⁺ จับ Troponin + ATP คลายหัว Myosin</text>
        </svg>
      );

    case 'bio-genetics-eco':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Genetics Lac Operon and Ecology Pyramid">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Left: Central Dogma & Lac Operon */}
          <rect x="20" y="24" width="295" height="222" rx="12" fill="#131e31" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="167" y="48" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700">DNA Replication &amp; Lac Operon</text>
          <rect x="36" y="64" width="262" height="44" rx="6" fill="#172a3a" stroke="#34d399" />
          <text x="167" y="83" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">5′→3′ DNA Pol (Leading ต่อเนื่อง)</text>
          <text x="167" y="99" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Lagging สร้างเป็นท่อน Okazaki + Ligase เชื่อม</text>
          <rect x="36" y="122" width="60" height="32" rx="4" fill="#2b1e2e" stroke="#fb7185" />
          <text x="66" y="142" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">Promoter</text>
          <rect x="100" y="122" width="60" height="32" rx="4" fill="#2a221b" stroke="#f59e0b" />
          <text x="130" y="142" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">Operator</text>
          <rect x="164" y="122" width="134" height="32" rx="4" fill="#12302a" stroke="#10b981" />
          <text x="231" y="142" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">lacZ • lacY • lacA</text>
          <text x="167" y="176" textAnchor="middle" fill="#fcd34d" fontSize="9.5">มี Lactose (Inducer) → จับ Repressor → เปิดยีน!</text>
          <text x="167" y="210" textAnchor="middle" fill="#ddd6fe" fontSize="10" fontWeight="700">Hardy–Weinberg: p + q = 1 , p² + 2pq + q² = 1</text>
          <text x="167" y="226" textAnchor="middle" fill="#94a3b8" fontSize="9">Large Pop • Random Mating • No Mutation/Selection</text>
          {/* Right: 10% Energy Pyramid */}
          <rect x="335" y="24" width="285" height="222" rx="12" fill="#122723" stroke="#10b981" strokeWidth="1.8" />
          <text x="477" y="48" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="700">10% Energy Rule &amp; Logistic Curve</text>
          <polygon points="445,76 510,76 525,104 430,104" fill="#2c1922" stroke="#fb7185" />
          <text x="477" y="94" textAnchor="middle" fill="#fda4af" fontSize="9" fontWeight="700">3°: 10 kcal</text>
          <polygon points="424,108 531,108 548,136 407,136" fill="#2a221b" stroke="#f59e0b" />
          <text x="477" y="126" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">2°: 100 kcal</text>
          <polygon points="402,140 553,140 572,168 383,168" fill="#163552" stroke="#38bdf8" />
          <text x="477" y="158" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">1° Consumer: 1,000 kcal</text>
          <polygon points="378,172 577,172 598,202 357,202" fill="#133129" stroke="#10b981" />
          <text x="477" y="191" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Producers (10,000 kcal)</text>
          <text x="477" y="226" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Energy ไหลทางเดียว (90% สูญเสีย) • N = (M×n)/m</text>
        </svg>
      );

    case 'bio-illust-biomolecules':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Biomolecule bonds alpha beta glucose peptide DNA">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Carbs alpha vs beta */}
          <rect x="20" y="22" width="192" height="110" rx="10" fill="#122723" stroke="#10b981" strokeWidth="1.6" />
          <text x="116" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontWeight="700">1. α vs β Glucose Rings</text>
          <polygon points="48,74 72,60 96,74 96,98 72,110 48,98" fill="#183f36" stroke="#34d399" strokeWidth="2" />
          <text x="108" y="96" fill="#fcd34d" fontSize="9" fontWeight="700">OH ลง (α)</text>
          <polygon points="134,74 158,60 182,74 182,98 158,110 134,98" fill="#183f36" stroke="#38bdf8" strokeWidth="2" />
          <text x="158" y="54" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="700">OH ขึ้น (β-1,4)</text>
          <text x="116" y="124" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">α: Starch/Glycogen • β: Cellulose</text>
          {/* Protein folding */}
          <rect x="224" y="22" width="192" height="110" rx="10" fill="#1b2135" stroke="#38bdf8" strokeWidth="1.6" />
          <text x="320" y="42" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontWeight="700">2. Protein 1°→2°→3°→4°</text>
          <circle cx="250" cy="82" r="8" fill="#38bdf8" />
          <line x1="258" y1="82" x2="274" y2="82" stroke="#fcd34d" strokeWidth="2" />
          <circle cx="282" cy="82" r="8" fill="#38bdf8" />
          <path d="M 308 70 Q 320 58 332 70 T 356 70 T 380 70" fill="none" stroke="#10b981" strokeWidth="2.4" />
          <text x="320" y="106" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="700">3° Tertiary: S-S, Ionic, H-bond</text>
          <text x="320" y="122" textAnchor="middle" fill="#fda4af" fontSize="8.5">Denature ทำลาย 2°–4° (ไม่ตัด Peptide 1°!)</text>
          {/* Phospholipid & Chargaff */}
          <rect x="428" y="22" width="192" height="110" rx="10" fill="#23192d" stroke="#f59e0b" strokeWidth="1.6" />
          <text x="524" y="42" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontWeight="700">3. Phospholipid &amp; DNA</text>
          <circle cx="468" cy="64" r="10" fill="#f59e0b" />
          <line x1="463" y1="74" x2="463" y2="106" stroke="#fde68a" strokeWidth="2" />
          <path d="M 473 74 L 473 90 L 481 105" fill="none" stroke="#fde68a" strokeWidth="2" />
          <text x="546" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">A = T (2 H-bonds)</text>
          <text x="546" y="90" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">C ≡ G (3 H-bonds)</text>
          <text x="524" y="122" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Ester (Lipid) • Phosphodiester (DNA)</text>
          {/* Induced fit bottom */}
          <rect x="20" y="146" width="600" height="104" rx="10" fill="#131c2e" stroke="#475569" />
          <text x="320" y="168" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="700">4. Enzyme Induced-Fit &amp; Reduction of Activation Energy (Ea)</text>
          <path d="M 55 232 Q 145 154 235 232" fill="none" stroke="#fb7185" strokeWidth="2.5" strokeDasharray="5 4" />
          <path d="M 55 232 Q 145 186 235 232" fill="none" stroke="#10b981" strokeWidth="3" />
          <text x="145" y="196" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">With Enzyme (↓Ea)</text>
          <rect x="285" y="180" width="310" height="54" rx="8" fill="#1b263b" stroke="#334155" />
          <text x="440" y="200" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">Competitive: จับ Active site → ↑Km, Vmax คงที่</text>
          <text x="440" y="220" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">Non-competitive: จับ Allosteric → ↓Vmax, Km คงที่</text>
        </svg>
      );

    case 'bio-illust-mitosis-meiosis':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Crossing over and Meiosis I vs II chromosome segregation">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Left: Chromosome duplication & Crossing Over */}
          <rect x="20" y="22" width="286" height="226" rx="12" fill="#162133" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="163" y="46" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">Crossing Over (Prophase I • Chiasma)</text>
          {/* Blue chromosome */}
          <path d="M 88 76 L 116 144 M 116 76 L 88 144" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
          {/* Red homologous overlapping at chiasma */}
          <path d="M 118 76 L 148 144 M 148 76 L 118 144" stroke="#fb7185" strokeWidth="8" strokeLinecap="round" />
          <circle cx="117" cy="128" r="7" fill="#fbbf24" />
          <text x="117" y="164" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">Chiasma (สลับชิ้นส่วน DNA)</text>
          <line x1="176" y1="112" x2="206" y2="112" stroke="#10b981" strokeWidth="2.5" />
          <polygon points="212,112 202,107 202,117" fill="#10b981" />
          {/* Recombinant chromatids */}
          <path d="M 228 76 L 244 128" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
          <path d="M 244 128 L 250 144" stroke="#fb7185" strokeWidth="8" strokeLinecap="round" />
          <path d="M 272 76 L 256 128" stroke="#fb7185" strokeWidth="8" strokeLinecap="round" />
          <path d="M 256 128 L 250 144" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
          <text x="163" y="198" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="600">ได้ Recombinant Chromatids เพิ่มความแปรผัน</text>
          <text x="163" y="218" textAnchor="middle" fill="#cbd5e1" fontSize="9">S-phase: DNA 2C→4C แต่จำนวนชุดโครโมโซมยัง 2n</text>
          {/* Right: Meiosis I vs II */}
          <rect x="326" y="22" width="294" height="226" rx="12" fill="#122723" stroke="#10b981" strokeWidth="1.8" />
          <text x="473" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Anaphase I vs Anaphase II &amp; Nondisjunction</text>
          <rect x="342" y="64" width="262" height="72" rx="8" fill="#17382e" stroke="#34d399" />
          <text x="473" y="84" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">Anaphase I: แยก Homologous Pairs</text>
          <text x="473" y="102" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">(X) ←   → (X)   Centromere ยังไม่แยก!</text>
          <text x="473" y="120" textAnchor="middle" fill="#fda4af" fontSize="9">พลาด = Nondisjunction → ได้เกมิตผิดทั้งหมด (n+1, n-1)</text>
          <rect x="342" y="150" width="262" height="78" rx="8" fill="#10253a" stroke="#38bdf8" />
          <text x="473" y="170" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">Anaphase II &amp; Mitosis: แยก Sister Chromatids</text>
          <text x="473" y="188" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">(|) ←   → (|)   Centromere ขาดออกจากกัน</text>
          <text x="473" y="208" textAnchor="middle" fill="#cbd5e1" fontSize="9">Meiosis จบได้ 4 เซลล์ Haploid (n, 1C) แตกต่างกัน</text>
        </svg>
      );

    case 'bio-illust-immune':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Humoral B cell and Cell mediated T cell immunity">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Macrophage APC */}
          <path d="M 32 105 Q 25 65 78 60 Q 128 55 138 98 Q 146 142 96 150 Q 40 156 32 105 Z" fill="#17382e" stroke="#10b981" strokeWidth="2.5" />
          <text x="85" y="100" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Macrophage</text>
          <text x="85" y="116" textAnchor="middle" fill="#cbd5e1" fontSize="9">(APC + MHC-II)</text>
          <line x1="142" y1="104" x2="188" y2="104" stroke="#fbbf24" strokeWidth="2.5" />
          {/* Helper T cell CD4+ */}
          <circle cx="242" cy="104" r="46" fill="#2a221b" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="242" y="98" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">Helper T</text>
          <text x="242" y="114" textAnchor="middle" fill="#fde68a" fontSize="9.5">(CD4⁺ + Cytokines)</text>
          <text x="242" y="168" textAnchor="middle" fill="#fda4af" fontSize="9" fontWeight="700">เป้าหมายที่ HIV ทำลาย!</text>
          {/* Branch to B cell & CD8+ */}
          <path d="M 288 86 L 352 62 M 288 122 L 352 152" stroke="#38bdf8" strokeWidth="2.5" />
          <rect x="356" y="24" width="262" height="90" rx="10" fill="#13253a" stroke="#38bdf8" strokeWidth="2" />
          <text x="487" y="46" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">Humoral Immunity (B Cell)</text>
          <text x="487" y="66" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">• Plasma Cell → หลั่ง Y-shaped Antibody จับเชื้อ</text>
          <text x="487" y="84" textAnchor="middle" fill="#6ee7b7" fontSize="9.5">• Memory B Cell → ป้องกันเร็วขึ้นในรอบ 2 (2°)</text>
          <text x="487" y="102" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Active (วัคซีน/ติดเชื้อ) นาน vs Passive (เซรุ่ม) ทันทีแต่สั้น</text>

          <rect x="356" y="128" width="262" height="86" rx="10" fill="#2c1922" stroke="#fb7185" strokeWidth="2" />
          <text x="487" y="150" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700">Cell-Mediated (Cytotoxic T CD8⁺)</text>
          <text x="487" y="170" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">• หลั่ง Perforin เจาะรู &amp; Granzyme สั่ง Apoptosis</text>
          <text x="487" y="188" textAnchor="middle" fill="#fcd34d" fontSize="9.5">• ทำลายเซลล์ที่ติดไวรัส &amp; เซลล์มะเร็งโดยตรง</text>
          <text x="320" y="246" textAnchor="middle" fill="#94a3b8" fontSize="10">Innate (ผิวหนัง, Macrophage, NK Cell) ป้องกันด่านแรกแบบไม่จำเพาะก่อน Adaptive ทำงาน</text>
        </svg>
      );

    case 'bio-illust-evolution':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Natural selection 3 types and Allopatric vs Sympatric speciation">
          <rect width="640" height="270" fill="#0d1322" />
          {/* 3 selection curves */}
          <rect x="20" y="22" width="188" height="140" rx="10" fill="#131e31" stroke="#38bdf8" />
          <text x="114" y="42" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">Stabilizing Selection</text>
          <path d="M 38 136 Q 114 50 190 136" fill="none" stroke="#64748b" strokeDasharray="4 3" strokeWidth="2" />
          <path d="M 65 136 Q 114 34 163 136" fill="none" stroke="#10b981" strokeWidth="3" />
          <text x="114" y="152" textAnchor="middle" fill="#6ee7b7" fontSize="9">คัดค่ากลาง (น้ำหนักแรกเกิด)</text>

          <rect x="226" y="22" width="188" height="140" rx="10" fill="#131e31" stroke="#f59e0b" />
          <text x="320" y="42" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">Directional Selection</text>
          <path d="M 244 136 Q 300 50 356 136" fill="none" stroke="#64748b" strokeDasharray="4 3" strokeWidth="2" />
          <path d="M 284 136 Q 340 50 396 136" fill="none" stroke="#f59e0b" strokeWidth="3" />
          <text x="320" y="152" textAnchor="middle" fill="#fcd34d" fontSize="9">เลื่อนไปด้านเดียว (แบคทีเรียดื้อยา)</text>

          <rect x="432" y="22" width="188" height="140" rx="10" fill="#131e31" stroke="#fb7185" />
          <text x="526" y="42" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">Disruptive Selection</text>
          <path d="M 450 136 Q 486 58 526 118 Q 566 58 602 136" fill="none" stroke="#fb7185" strokeWidth="3" />
          <text x="526" y="152" textAnchor="middle" fill="#fda4af" fontSize="9">คัดสองขั้ว → เกิดสปีชีส์ใหม่</text>

          {/* Bottom: Allopatric vs Sympatric */}
          <rect x="20" y="176" width="290" height="72" rx="10" fill="#122723" stroke="#10b981" />
          <text x="165" y="198" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontWeight="700">Allopatric Speciation</text>
          <text x="165" y="218" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">แยกพื้นที่ทางภูมิศาสตร์ (ภูเขา/แม่น้ำกั้นประชากร)</text>
          <text x="165" y="234" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Homologous = ต้นกำเนิดเดียว (Divergent)</text>

          <rect x="330" y="176" width="290" height="72" rx="10" fill="#23192d" stroke="#a78bfa" />
          <text x="475" y="198" textAnchor="middle" fill="#ddd6fe" fontSize="10.5" fontWeight="700">Sympatric Speciation</text>
          <text x="475" y="218" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">อยู่ในพื้นที่เดียวกัน (Polyploidy ในพืช / ต่างฤดูผสมพันธุ์)</text>
          <text x="475" y="234" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Analogous = หน้าที่เหมือนกัน (Convergent)</text>
        </svg>
      );

    case 'bio-illust-ecology':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Nitrogen cycle and Ecological Succession S vs J curves">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Left: Nitrogen Cycle */}
          <rect x="20" y="22" width="318" height="226" rx="12" fill="#122723" stroke="#10b981" strokeWidth="1.8" />
          <text x="179" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">วัฏจักรไนโตรเจน (Nitrogen Cycle)</text>
          <rect x="118" y="58" width="122" height="32" rx="8" fill="#163552" stroke="#38bdf8" />
          <text x="179" y="78" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontWeight="700">N₂ (อากาศ)</text>
          <rect x="34" y="122" width="110" height="36" rx="6" fill="#1b263b" stroke="#fcd34d" />
          <text x="89" y="138" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">NH₄⁺ (ดิน)</text>
          <text x="89" y="152" textAnchor="middle" fill="#cbd5e1" fontSize="8">Rhizobium Fixation</text>
          <rect x="214" y="122" width="110" height="36" rx="6" fill="#23192d" stroke="#a78bfa" />
          <text x="269" y="138" textAnchor="middle" fill="#ddd6fe" fontSize="9.5" fontWeight="700">NO₂⁻ → NO₃⁻</text>
          <text x="269" y="152" textAnchor="middle" fill="#cbd5e1" fontSize="8">Nitrosomonas/Nitrobacter</text>
          <rect x="112" y="190" width="134" height="38" rx="6" fill="#17382e" stroke="#34d399" />
          <text x="179" y="207" textAnchor="middle" fill="#a7f3d0" fontSize="9.5" fontWeight="700">พืชดูด NO₃⁻ สร้างโปรตีน</text>
          <text x="179" y="221" textAnchor="middle" fill="#cbd5e1" fontSize="8">ย่อยสลายคืน NH₄⁺ (Ammonification)</text>
          <path d="M 122 86 L 89 120 M 146 140 L 212 140 M 269 158 L 222 188 M 112 206 L 89 160 M 269 120 L 234 90" stroke="#94a3b8" strokeWidth="2" />
          <text x="292" y="96" fill="#fda4af" fontSize="8.5" fontWeight="700">Denitrif. (Pseudomonas)</text>
          {/* Right: Population S vs J curve */}
          <line x1="378" y1="42" x2="378" y2="216" stroke="#64748b" strokeWidth="2" />
          <line x1="378" y1="216" x2="612" y2="216" stroke="#64748b" strokeWidth="2" />
          <text x="495" y="34" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">J-Curve (Exponential) vs S-Curve (K)</text>
          <line x1="378" y1="74" x2="610" y2="74" stroke="#fb7185" strokeDasharray="5 4" strokeWidth="2" />
          <text x="582" y="66" textAnchor="end" fill="#fda4af" fontSize="9.5" fontWeight="700">Carrying Capacity (K)</text>
          {/* J curve */}
          <path d="M 380 214 Q 452 206 485 48" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="5 3" />
          <text x="448" y="88" fill="#7dd3fc" fontSize="9.5" fontWeight="700">J (dN/dt = rN)</text>
          {/* S curve */}
          <path d="M 380 214 C 455 212 465 80 605 76" fill="none" stroke="#10b981" strokeWidth="3" />
          <text x="530" y="130" fill="#6ee7b7" fontSize="9.5" fontWeight="700">S-Curve (ชะลอเข้า K)</text>
          <text x="495" y="238" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">โตเร็วสุดที่ N = K/2 • จับ-ทำเครื่องหมาย: N = (M×n)/m</text>
        </svg>
      );

    case 'chem-atom-vsepr':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Periodic Zeff trends and VSEPR shapes">
          <rect width="640" height="270" fill="#0d1322" />
          <rect x="20" y="24" width="286" height="222" rx="12" fill="#1b1812" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="163" y="48" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">1. Zeff Shielding &amp; Periodic Trends</text>
          <rect x="44" y="68" width="238" height="82" rx="8" fill="#261f14" stroke="#d97706" />
          <line x1="62" y1="88" x2="255" y2="88" stroke="#fb7185" strokeWidth="2.5" />
          <polygon points="264,88 252,83 252,93" fill="#fb7185" />
          <text x="158" y="82" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">คาบเดียวกัน ซ้าย → ขวา: ↑Zeff (IE, EN สูง / ขนาดเล็ก)</text>
          <line x1="74" y1="104" x2="74" y2="140" stroke="#38bdf8" strokeWidth="2.5" />
          <polygon points="74,146 69,136 79,136" fill="#38bdf8" />
          <text x="90" y="126" fill="#7dd3fc" fontSize="9.5" fontWeight="600">ลงหมู่: เพิ่มชั้น n → Shielding มาก → รัศมีใหญ่, ↓IE</text>
          <text x="163" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">IE₁ ข้ามหมู่ 2→13, 15→16 ลดลงเล็กน้อย (Subshell/Half-filled)</text>
          <text x="163" y="198" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">Zeff ≈ Z − S (ประจุสุทธิที่ดึงเวเลนซ์)</text>
          <text x="163" y="220" textAnchor="middle" fill="#94a3b8" fontSize="8.5">H-bond (F,O,N) &gt; Dipole &gt; London dispersion</text>
          {/* VSEPR Right */}
          <rect x="326" y="24" width="294" height="222" rx="12" fill="#131e31" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="473" y="48" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">2. VSEPR: Lone-Pair ผลักแรงกว่า Bond-Pair</text>
          <rect x="342" y="66" width="126" height="72" rx="8" fill="#172a3a" stroke="#10b981" />
          <text x="405" y="88" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">CH₄ (0 Lone Pair)</text>
          <text x="405" y="106" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">Tetrahedral: 109.5°</text>
          <text x="405" y="124" textAnchor="middle" fill="#94a3b8" fontSize="8.5">ไม่มีขั้ว (หักล้างสมมาตร)</text>
          <rect x="480" y="66" width="126" height="72" rx="8" fill="#2a221b" stroke="#f59e0b" />
          <text x="543" y="88" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">NH₃ (1 Lone Pair)</text>
          <text x="543" y="106" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">Trig. Pyramidal: 107°</text>
          <text x="543" y="124" textAnchor="middle" fill="#94a3b8" fontSize="8.5">ผลัก 1 ด้าน → มุมหด −2.5°</text>
          <rect x="342" y="152" width="264" height="76" rx="8" fill="#2c1922" stroke="#fb7185" />
          <text x="474" y="174" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700">H₂O (2 Lone Pairs) → มุมงอ (Bent) 104.5°</text>
          <text x="474" y="194" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">LP–LP &gt; LP–BP &gt; BP–BP ⇒ มุมพันธะเล็กลงตามลำดับ!</text>
          <text x="474" y="214" textAnchor="middle" fill="#7dd3fc" fontSize="9">Linear 180° (CO₂) • Trigonal Planar 120° (BF₃)</text>
        </svg>
      );

    case 'chem-gas-equil':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Kinetic gas pressure PV=nRT and chemical equilibrium Kc">
          <rect width="640" height="270" fill="#0d1322" />
          <rect x="20" y="24" width="286" height="222" rx="12" fill="#1b1812" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="163" y="48" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">1. ที่มา PV = nRT จากการชนผนัง</text>
          <rect x="42" y="64" width="242" height="86" rx="8" fill="#131e31" stroke="#38bdf8" />
          <circle cx="95" cy="96" r="6" fill="#fbbf24" />
          <line x1="101" y1="96" x2="155" y2="96" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 3" />
          <text x="205" y="96" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">Δp = 2mvₓ</text>
          <text x="163" y="120" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">F = Δp/Δt ∝ Nmv²/L ⇒ PV = ⅓Nm v_rms²</text>
          <text x="163" y="138" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">Ek = ½mv² ∝ T(K) ⇒ PV = nRT</text>
          <text x="163" y="180" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">Stoichiometry: n = m/M = CV/1000 = V_STP/22.4</text>
          <text x="163" y="206" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Dalton: P_total = ΣP_i , P_i = X_i · P_total</text>
          <text x="163" y="226" textAnchor="middle" fill="#fda4af" fontSize="9">ระวัง: แก๊สจริงเบี่ยงเบนที่ T ต่ำ / P สูง!</text>
          {/* Equilibrium right */}
          <line x1="356" y1="42" x2="356" y2="210" stroke="#64748b" strokeWidth="2" />
          <line x1="356" y1="210" x2="612" y2="210" stroke="#64748b" strokeWidth="2" />
          <text x="484" y="34" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">2. สมดุลเคมี: Rate Forward = Reverse</text>
          <path d="M 358 58 Q 420 124 602 128" fill="none" stroke="#f59e0b" strokeWidth="3" />
          <path d="M 358 208 Q 420 132 602 128" fill="none" stroke="#38bdf8" strokeWidth="3" />
          <line x1="482" y1="54" x2="482" y2="210" stroke="#10b981" strokeDasharray="5 4" strokeWidth="2" />
          <text x="482" y="114" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">Equilibrium: rf = rr</text>
          <text x="405" y="76" fill="#fcd34d" fontSize="9">rf = kf[A]</text>
          <text x="405" y="182" fill="#7dd3fc" fontSize="9">rr = kr[B]</text>
          <text x="484" y="232" textAnchor="middle" fill="#ddd6fe" fontSize="9.5" fontWeight="700">Kc = kf/kr • Q &lt; K (ไปขวา) • เฉพาะ T ที่เปลี่ยน K!</text>
        </svg>
      );

    case 'chem-acid-electro':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Buffer titration half equivalence pH=pKa and Galvanic Cell E0">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Left: Buffer Titration */}
          <line x1="56" y1="34" x2="56" y2="214" stroke="#64748b" strokeWidth="2" />
          <line x1="56" y1="214" x2="302" y2="214" stroke="#64748b" strokeWidth="2" />
          <text x="179" y="28" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="700">1. Buffer &amp; Henderson (pH = pKa)</text>
          <path d="M 60 186 Q 112 152 178 148 Q 214 142 222 86 Q 232 54 294 48" fill="none" stroke="#10b981" strokeWidth="3" />
          <circle cx="142" cy="151" r="5" fill="#fbbf24" />
          <text x="145" y="138" textAnchor="middle" fill="#fcd34d" fontSize="9" fontWeight="700">½ Eq: [HA]=[A⁻] ⇒ pH=pKa</text>
          <circle cx="221" cy="96" r="5" fill="#fb7185" />
          <text x="160" y="94" fill="#fda4af" fontSize="9" fontWeight="700">Eq Point (pH &gt; 7 กรดอ่อน+เบสแก่)</text>
          <text x="179" y="236" textAnchor="middle" fill="#cbd5e1" fontSize="9">pH = pKa + log([A⁻]/[HA]) • Kw = Ka×Kb</text>
          {/* Right: Galvanic Cell */}
          <rect x="330" y="24" width="290" height="222" rx="12" fill="#131e31" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="475" y="46" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">2. Galvanic Cell &amp; Salt Bridge (E° &gt; 0)</text>
          <rect x="352" y="114" width="90" height="84" rx="6" fill="#16283d" stroke="#38bdf8" />
          <text x="397" y="184" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">Anode (−) Ox</text>
          <rect x="508" y="114" width="90" height="84" rx="6" fill="#2c1922" stroke="#fb7185" />
          <text x="553" y="184" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">Cathode (+) Red</text>
          <path d="M 397 114 L 397 72 L 553 72 L 553 114" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
          <text x="475" y="66" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">e⁻ ไหลจาก E° ต่ำ → E° สูง</text>
          <path d="M 420 132 Q 475 94 530 132" fill="none" stroke="#10b981" strokeWidth="6" />
          <text x="475" y="152" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="700">Salt Bridge (สมดุลไอออน)</text>
          <text x="475" y="222" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700">E°cell = E°cathode − E°anode | ΔG° = −nFE°</text>
        </svg>
      );

    case 'chem-organic-isomers':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Cis Trans isomers and Markovnikov Addition mechanism">
          <rect width="640" height="270" fill="#0d1322" />
          <rect x="20" y="24" width="286" height="222" rx="12" fill="#172033" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="163" y="48" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">1. Stereoisomers: Cis/Trans &amp; Chiral</text>
          <text x="163" y="76" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">C=C หมุนไม่ได้ ⇒ เกิด Geometric Isomer</text>
          <rect x="38" y="90" width="118" height="66" rx="6" fill="#231c2e" stroke="#fb7185" />
          <text x="97" y="112" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">Cis (ฝั่งเดียวกัน)</text>
          <text x="97" y="132" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">มีขั้วรวม → จุดเดือดสูง</text>
          <rect x="170" y="90" width="118" height="66" rx="6" fill="#12302a" stroke="#10b981" />
          <text x="229" y="112" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">Trans (ตรงข้าม)</text>
          <text x="229" y="132" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">เรียงชิด → จุดหลอมสูง</text>
          <text x="163" y="186" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">Chiral C* ต่อ 4 หมู่ต่างกัน ⇒ Enantiomers (เงากระจก)</text>
          <text x="163" y="216" textAnchor="middle" fill="#cbd5e1" fontSize="9">จุดเดือด: Amide/Acid &gt; Alcohol &gt; Ester/Ketone &gt; Alkane</text>

          <rect x="326" y="24" width="294" height="222" rx="12" fill="#122723" stroke="#10b981" strokeWidth="1.8" />
          <text x="473" y="48" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">2. Markovnikov &amp; Esterification</text>
          <rect x="342" y="66" width="262" height="74" rx="8" fill="#183f36" stroke="#34d399" />
          <text x="473" y="88" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">CH₃–CH=CH₂ + H–Br → Major Product</text>
          <text x="473" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">H⁺ เข้า C ที่ H มากกว่า ⇒ เกิด 2° Carbocation (เสถียรกว่า 1°)</text>
          <text x="473" y="126" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">ได้ 2-Bromopropane เป็นหลัก!</text>
          <rect x="342" y="154" width="262" height="74" rx="8" fill="#23192d" stroke="#a78bfa" />
          <text x="473" y="176" textAnchor="middle" fill="#ddd6fe" fontSize="10" fontWeight="700">Esterification (ย้อนกลับ Hydrolysis)</text>
          <text x="473" y="196" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">Carboxylic Acid + Alcohol ⇌ Ester + H₂O (H⁺)</text>
          <text x="473" y="214" textAnchor="middle" fill="#fda4af" fontSize="9">ออกซิเดชัน: 1° Alcohol → Aldehyde → Acid | 3° ไม่เกิด</text>
        </svg>
      );

    case 'phys-energy-circle':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Work Energy Theorem and Centripetal acceleration triangle">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Work-Energy F-x area */}
          <line x1="56" y1="36" x2="56" y2="206" stroke="#64748b" strokeWidth="2" />
          <line x1="56" y1="206" x2="296" y2="206" stroke="#64748b" strokeWidth="2" />
          <text x="176" y="28" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="700">1. พิสูจน์ Ek = ½mv² จาก W = ∫F dx</text>
          <polygon points="82,206 82,110 250,74 250,206" fill="rgba(56,189,248,0.22)" />
          <path d="M 82 110 L 250 74" stroke="#38bdf8" strokeWidth="3" />
          <text x="166" y="148" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">Area = W = ΔEk</text>
          <text x="176" y="226" textAnchor="middle" fill="#fcd34d" fontSize="9.5">F = ma = m·v(dv/dx) ⇒ ∫F dx = ½mv² − ½mu²</text>
          <text x="176" y="244" textAnchor="middle" fill="#6ee7b7" fontSize="9">แรงดล J = Δp = พื้นที่ใต้กราฟ F–t</text>
          {/* Centripetal triangle */}
          <rect x="326" y="24" width="294" height="222" rx="12" fill="#131e31" stroke="#10b981" strokeWidth="1.8" />
          <text x="473" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">2. พิสูจน์ ac = v²/r (สามเหลี่ยมคล้าย Δv)</text>
          <circle cx="404" cy="128" r="50" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 3" />
          <line x1="404" y1="128" x2="438" y2="90" stroke="#94a3b8" strokeWidth="2" />
          <line x1="404" y1="128" x2="446" y2="152" stroke="#94a3b8" strokeWidth="2" />
          <text x="424" y="128" fill="#fcd34d" fontSize="9.5" fontWeight="700">Δθ</text>
          <line x1="438" y1="90" x2="472" y2="112" stroke="#fb7185" strokeWidth="2.4" />
          <text x="466" y="96" fill="#fda4af" fontSize="9">v₁</text>
          {/* Vector triangle */}
          <polygon points="505,152 572,118 572,172" fill="#172a3a" stroke="#fbbf24" strokeWidth="2" />
          <text x="586" y="146" fill="#fcd34d" fontSize="9.5" fontWeight="700">Δv</text>
          <text x="473" y="206" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700">Δv / v = (v Δt) / r ⇒ a = Δv/Δt = v²/r</text>
          <text x="473" y="226" textAnchor="middle" fill="#7dd3fc" fontSize="9">SHM: a = −ω²x , v_max = ωA , T_pendulum = 2π√(L/g)</text>
        </svg>
      );

    case 'phys-optics-em':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Double slit path difference, Capacitor V-Q graph and Cyclotron orbit">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Left: Double Slit d sin theta */}
          <rect x="20" y="24" width="286" height="222" rx="12" fill="#131e31" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="163" y="48" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">1. Double-Slit (Δx = d sin θ = nλ)</text>
          <line x1="68" y1="68" x2="68" y2="178" stroke="#94a3b8" strokeWidth="4" />
          <circle cx="68" cy="100" r="5" fill="#fbbf24" />
          <circle cx="68" cy="146" r="5" fill="#fbbf24" />
          <line x1="68" y1="100" x2="262" y2="86" stroke="#38bdf8" strokeWidth="2" />
          <line x1="68" y1="146" x2="262" y2="86" stroke="#10b981" strokeWidth="2" />
          <text x="52" y="126" textAnchor="end" fill="#fcd34d" fontSize="9.5" fontWeight="700">d</text>
          <text x="172" y="148" fill="#6ee7b7" fontSize="9.5" fontWeight="700">ส่วนต่างระยะทาง = d sin θ</text>
          <text x="163" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="9">สว่างแทรกเสริม = nλ | หักล้าง = (n − ½)λ</text>
          <text x="163" y="206" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">Snell: n₁sinθ₁ = n₂sinθ₂ • 1/f = 1/u + 1/v</text>
          {/* Right: Capacitor Area + Cyclotron */}
          <rect x="326" y="24" width="294" height="222" rx="12" fill="#23192d" stroke="#a78bfa" strokeWidth="1.8" />
          <text x="473" y="48" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontWeight="700">2. พลังงานตัวเก็บประจุ &amp; แรงลอเรนซ์</text>
          <line x1="354" y1="146" x2="478" y2="146" stroke="#64748b" strokeWidth="1.5" />
          <line x1="354" y1="74" x2="354" y2="146" stroke="#64748b" strokeWidth="1.5" />
          <polygon points="354,146 462,84 462,146" fill="rgba(167,139,250,0.28)" />
          <line x1="354" y1="146" x2="462" y2="84" stroke="#a78bfa" strokeWidth="2.5" />
          <text x="415" y="132" textAnchor="middle" fill="#ddd6fe" fontSize="9" fontWeight="700">E = ½QV = ½CV²</text>
          <text x="475" y="166" textAnchor="middle" fill="#94a3b8" fontSize="8.5">กราฟ V = Q/C (พื้นที่สามเหลี่ยม = พลังงาน)</text>
          <circle cx="556" cy="112" r="32" fill="none" stroke="#10b981" strokeWidth="2.2" strokeDasharray="4 3" />
          <text x="556" y="116" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontWeight="700">r = mv/qB</text>
          <text x="473" y="198" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">Faraday–Lenz: ε = −N ΔΦ/Δt (ต้านการเปลี่ยนแปลง)</text>
          <text x="473" y="218" textAnchor="middle" fill="#7dd3fc" fontSize="9">จุดสำคัญ: แรง B ตั้งฉากกับ v เสมอ → งานจากแรง B = 0!</text>
        </svg>
      );

    case 'phys-thermo-quantum':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="First law thermodynamics and Photoelectric Kmax vs frequency">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Left: Photoelectric Graph */}
          <line x1="65" y1="36" x2="65" y2="212" stroke="#64748b" strokeWidth="2" />
          <line x1="65" y1="154" x2="310" y2="154" stroke="#64748b" strokeWidth="1.8" />
          <text x="188" y="26" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="700">1. โฟโตอิเล็กทริก: Kmax = hf − φ</text>
          <line x1="65" y1="196" x2="275" y2="48" stroke="#10b981" strokeWidth="2.8" />
          <line x1="65" y1="196" x2="128" y2="154" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 3" />
          <circle cx="128" cy="154" r="4.5" fill="#fbbf24" />
          <text x="136" y="170" fill="#fcd34d" fontSize="9" fontWeight="700">f₀ (Threshold)</text>
          <text x="74" y="200" fill="#fda4af" fontSize="9" fontWeight="700">−φ (Work Function)</text>
          <text x="208" y="88" fill="#6ee7b7" fontSize="9.5" fontWeight="700">Slope = h</text>
          <text x="188" y="238" textAnchor="middle" fill="#cbd5e1" fontSize="9">เพิ่มความถี่ ↑Kmax | เพิ่มความเข้มแสง ↑กระแส (I) แต่ Kmax เท่าเดิม</text>
          {/* Right: Kinetic Gas & Nuclear */}
          <rect x="330" y="24" width="290" height="222" rx="12" fill="#1b1812" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="475" y="48" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">2. กฎข้อ 1 อุณหพลศาสตร์ &amp; นิวเคลียร์</text>
          <rect x="346" y="66" width="258" height="72" rx="8" fill="#131e31" stroke="#38bdf8" />
          <text x="475" y="88" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">ΔU = Q − W  (งานที่แก๊สขยาย: W = ∫P dV)</text>
          <text x="475" y="106" textAnchor="middle" fill="#cbd5e1" fontSize="9">ก๊าซอะตอมเดี่ยว: U = (3/2)nRT ⇒ Ek_avg ขึ้นกับ T(K) เท่านั้น</text>
          <text x="475" y="124" textAnchor="middle" fill="#6ee7b7" fontSize="9">v_rms = √(3RT/M)</text>
          <rect x="346" y="152" width="258" height="76" rx="8" fill="#2c1922" stroke="#fb7185" />
          <text x="475" y="174" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">Half-life &amp; Binding Energy</text>
          <text x="475" y="194" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">N = N₀(½)^(t/T½) • A = λN • T½ = (ln 2)/λ</text>
          <text x="475" y="214" textAnchor="middle" fill="#fcd34d" fontSize="9.5">ΔE = Δm·c² (มวลพร่อง → พลังงานยึดเหนี่ยว)</text>
        </svg>
      );

    case 'math-algebra-log':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Completing the square proof and exponential inverse ln x">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Left: Completing the Square geometric proof */}
          <rect x="20" y="24" width="286" height="222" rx="12" fill="#1b182e" stroke="#a78bfa" strokeWidth="1.8" />
          <text x="163" y="48" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontWeight="700">1. ที่มาสูตร ax² + bx + c = 0</text>
          <rect x="44" y="72" width="84" height="84" fill="#2b2149" stroke="#a78bfa" strokeWidth="2" />
          <text x="86" y="118" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="700">x²</text>
          <rect x="128" y="72" width="38" height="84" fill="#163552" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="147" y="118" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">bx/2a</text>
          <rect x="44" y="156" width="84" height="38" fill="#163552" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="86" y="179" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">bx/2a</text>
          <rect x="128" y="156" width="38" height="38" fill="#1b3a2e" stroke="#10b981" strokeDasharray="4 2" strokeWidth="1.8" />
          <text x="147" y="179" textAnchor="middle" fill="#6ee7b7" fontSize="8.5">(b/2a)²</text>
          <text x="234" y="116" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">เติมจัตุรัสขาด</text>
          <text x="234" y="136" textAnchor="middle" fill="#e2e8f0" fontSize="9">(x + b/2a)² =</text>
          <text x="234" y="152" textAnchor="middle" fill="#6ee7b7" fontSize="9">(b²−4ac)/4a²</text>
          <text x="163" y="226" textAnchor="middle" fill="#ddd6fe" fontSize="10" fontWeight="700">x = [−b ± √(b² − 4ac)] / 2a</text>
          {/* Right: e^x vs ln x reflection */}
          <line x1="354" y1="40" x2="354" y2="210" stroke="#64748b" strokeWidth="1.5" />
          <line x1="354" y1="185" x2="604" y2="185" stroke="#64748b" strokeWidth="1.5" />
          <text x="480" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">2. y = eˣ และอินเวอร์ส y = ln x</text>
          <line x1="360" y1="210" x2="565" y2="44" stroke="#475569" strokeDasharray="5 4" strokeWidth="1.5" />
          <text x="540" y="54" fill="#94a3b8" fontSize="9">y = x</text>
          <path d="M 358 178 Q 418 172 465 50" fill="none" stroke="#10b981" strokeWidth="2.8" />
          <path d="M 392 212 Q 414 148 592 104" fill="none" stroke="#f59e0b" strokeWidth="2.8" />
          <text x="478" y="64" fill="#6ee7b7" fontSize="9.5" fontWeight="700">y = eˣ (ผ่าน (0,1))</text>
          <text x="545" y="128" fill="#fcd34d" fontSize="9.5" fontWeight="700">y = ln x (ผ่าน (1,0))</text>
          <text x="480" y="236" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">เปลี่ยนฐาน: logₐ b = ln b / ln a (จาก aʸ = b → เทก ln)</text>
        </svg>
      );

    case 'math-trig-matrix':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Unit circle trigonometry proof and matrix determinant parallelogram area">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Left: Unit Circle */}
          <rect x="20" y="24" width="286" height="222" rx="12" fill="#1b182e" stroke="#a78bfa" strokeWidth="1.8" />
          <text x="163" y="48" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontWeight="700">1. วงกลมหนึ่งหน่วย (r = 1)</text>
          <circle cx="145" cy="136" r="64" fill="none" stroke="#475569" strokeWidth="2" />
          <line x1="65" y1="136" x2="225" y2="136" stroke="#475569" strokeWidth="1.2" />
          <line x1="145" y1="62" x2="145" y2="210" stroke="#475569" strokeWidth="1.2" />
          <polygon points="145,136 188,136 188,88" fill="rgba(167,139,250,0.22)" stroke="#a78bfa" strokeWidth="2" />
          <text x="158" y="108" fill="#fcd34d" fontSize="9.5" fontWeight="700">r=1</text>
          <text x="168" y="150" textAnchor="middle" fill="#7dd3fc" fontSize="9">cos θ</text>
          <text x="208" y="114" fill="#6ee7b7" fontSize="9">sin θ</text>
          <text x="163" y="226" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700">x²+y²=1 ⇒ sin²θ+cos²θ=1 (หาร cos²⇒ tan²+1=sec²)</text>
          {/* Right: Matrix Area |det A| */}
          <rect x="326" y="24" width="294" height="222" rx="12" fill="#131e31" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="473" y="48" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">2. ความหมายเรขาคณิตของ det A</text>
          <polygon points="365,172 455,154 510,88 420,106" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" strokeWidth="2.2" />
          <text x="438" y="136" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Area = |ad − bc| = |det A|</text>
          <text x="473" y="198" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">ถ้า det A = 0 ⇒ เวกเตอร์ขนาน (พื้นที่ 0 ⇒ ไม่มี A⁻¹)</text>
          <text x="473" y="220" textAnchor="middle" fill="#cbd5e1" fontSize="9">A⁻¹ = (1/det A)·adj(A) • Cramer: xᵢ = det(Aᵢ)/det(A)</text>
        </svg>
      );

    case 'math-integral-series':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Riemann sum integral area and Geometric series derivation">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Left: Riemann Sum */}
          <line x1="56" y1="36" x2="56" y2="210" stroke="#64748b" strokeWidth="1.8" />
          <line x1="56" y1="210" x2="300" y2="210" stroke="#64748b" strokeWidth="1.8" />
          <text x="178" y="28" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="700">1. Riemann Sum → ∫ f(x) dx</text>
          {[82, 114, 146, 178, 210, 242].map((rx, i) => (
            <rect key={i} x={rx} y={160 - i * 16} width="32" height={50 + i * 16} fill="rgba(167,139,250,0.22)" stroke="#a78bfa" strokeWidth="1.5" />
          ))}
          <path d="M 74 174 Q 170 142 276 66" fill="none" stroke="#10b981" strokeWidth="3" />
          <text x="178" y="232" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">Σ f(xᵢ)Δx → ∫ₐᵇ f(x)dx = F(b) − F(a)</text>
          {/* Right: Geometric Series Sn - rSn */}
          <rect x="326" y="24" width="294" height="222" rx="12" fill="#131e31" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="473" y="48" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">2. พิสูจน์อนุกรมเรขาคณิต Sn &amp; ดอกเบี้ย</text>
          <rect x="342" y="68" width="262" height="90" rx="8" fill="#1b182e" stroke="#a78bfa" />
          <text x="473" y="90" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">Sₙ = a + ar + ar² + … + arⁿ⁻¹</text>
          <text x="473" y="110" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">rSₙ =      ar + ar² + … + arⁿ⁻¹ + arⁿ</text>
          <line x1="360" y1="120" x2="585" y2="120" stroke="#64748b" strokeWidth="1.2" />
          <text x="473" y="140" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">(1−r)Sₙ = a(1−rⁿ) ⇒ Sₙ = a(1−rⁿ)/(1−r)</text>
          <text x="473" y="184" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="700">เมื่อ |r| &lt; 1: rⁿ → 0 ⇒ S_∞ = a / (1 − r)</text>
          <text x="473" y="210" textAnchor="middle" fill="#fda4af" fontSize="9">ดอกเบี้ยทบต้น/ค่างวด = ผลรวม Sₙ ของเรขาคณิต!</text>
        </svg>
      );

    case 'math-conics-locus':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Ellipse a2=b2+c2 triangle proof and Parabola focus-directrix">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Left: Ellipse Proof */}
          <rect x="20" y="24" width="290" height="222" rx="12" fill="#1b182e" stroke="#a78bfa" strokeWidth="1.8" />
          <text x="165" y="46" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontWeight="700">1. วงรี (PF₁ + PF₂ = 2a) พิสูจน์ a²=b²+c²</text>
          <ellipse cx="165" cy="134" rx="108" ry="62" fill="none" stroke="#a78bfa" strokeWidth="2.5" />
          <line x1="57" y1="134" x2="273" y2="134" stroke="#475569" strokeDasharray="4 3" />
          <line x1="165" y1="72" x2="165" y2="196" stroke="#475569" strokeDasharray="4 3" />
          <circle cx="95" cy="134" r="4" fill="#fbbf24" />
          <circle cx="235" cy="134" r="4" fill="#fbbf24" />
          <text x="95" y="150" textAnchor="middle" fill="#fcd34d" fontSize="9">F₁(−c,0)</text>
          <text x="235" y="150" textAnchor="middle" fill="#fcd34d" fontSize="9">F₂(c,0)</text>
          {/* Triangle to top vertex */}
          <polygon points="95,134 165,72 235,134" fill="rgba(16,185,129,0.22)" stroke="#10b981" strokeWidth="2" />
          <text x="122" y="96" fill="#6ee7b7" fontSize="9.5" fontWeight="700">a</text>
          <text x="172" y="110" fill="#7dd3fc" fontSize="9.5" fontWeight="700">b</text>
          <text x="200" y="128" fill="#fcd34d" fontSize="9.5" fontWeight="700">c</text>
          <text x="165" y="220" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">บนแกนโท PF₁=PF₂=a ⇒ พีทาโกรัส a² = b² + c²!</text>
          {/* Right: Parabola & Hyperbola */}
          <rect x="330" y="24" width="290" height="222" rx="12" fill="#131e31" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="475" y="46" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">2. พาราโบลา (PF = PM) &amp; ไฮเพอร์โบลา</text>
          <line x1="362" y1="68" x2="362" y2="174" stroke="#fb7185" strokeWidth="2" strokeDasharray="5 3" />
          <text x="362" y="186" textAnchor="middle" fill="#fda4af" fontSize="8.5">Directrix x=−p</text>
          <path d="M 465 76 Q 368 122 465 168" fill="none" stroke="#10b981" strokeWidth="3" />
          <circle cx="436" cy="122" r="4" fill="#fbbf24" />
          <text x="454" y="126" fill="#fcd34d" fontSize="9" fontWeight="700">F(p,0)</text>
          <text x="475" y="206" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700">y² = 4px (Latus Rectum = |4p|)</text>
          <text x="475" y="226" textAnchor="middle" fill="#ddd6fe" fontSize="9">Hyperbola: |PF₁−PF₂| = 2a ⇒ c² = a² + b² (c &gt; a)</text>
        </svg>
      );

    case 'math-prob-normal':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Normal distribution empirical rule Z score and Permutation Combination formula">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Normal Curve */}
          <line x1="42" y1="186" x2="376" y2="186" stroke="#64748b" strokeWidth="2" />
          <text x="209" y="30" textAnchor="middle" fill="#a78bfa" fontSize="11" fontWeight="700">1. โค้งปกติมาตรฐาน Z = (X − μ) / σ</text>
          <path d="M 52 186 C 118 186 146 58 209 58 C 272 58 300 186 366 186" fill="rgba(167,139,250,0.22)" stroke="#a78bfa" strokeWidth="3" />
          <line x1="209" y1="58" x2="209" y2="186" stroke="#fcd34d" strokeDasharray="4 3" strokeWidth="1.5" />
          <line x1="164" y1="98" x2="164" y2="186" stroke="#38bdf8" strokeDasharray="3 3" strokeWidth="1.2" />
          <line x1="254" y1="98" x2="254" y2="186" stroke="#38bdf8" strokeDasharray="3 3" strokeWidth="1.2" />
          <text x="209" y="138" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">68.2% (±1σ)</text>
          <text x="209" y="164" textAnchor="middle" fill="#7dd3fc" fontSize="9.5">95.4% (±2σ)</text>
          <text x="209" y="206" textAnchor="middle" fill="#fcd34d" fontSize="9.5">Z = −1       0 (μ)       +1</text>
          <text x="209" y="232" textAnchor="middle" fill="#cbd5e1" fontSize="9">Binomial: P(X=k) = ₙCₖ pᵏ(1−p)ⁿ⁻ᵏ | E(X)=np</text>
          {/* Counting & Bayes */}
          <rect x="394" y="24" width="226" height="222" rx="12" fill="#131e31" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="507" y="48" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700">2. การนับ nPr vs nCr</text>
          <rect x="408" y="68" width="198" height="72" rx="8" fill="#1b182e" stroke="#a78bfa" />
          <text x="507" y="88" textAnchor="middle" fill="#ddd6fe" fontSize="10" fontWeight="700">Permutation (เรียงสับเปลี่ยน)</text>
          <text x="507" y="106" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">ₙPᵣ = n! / (n − r)! (แคร์ลำดับ)</text>
          <text x="507" y="124" textAnchor="middle" fill="#6ee7b7" fontSize="9">วงกลม: (n − 1)! (ล็อกตัวแรกกันหมุน)</text>
          <rect x="408" y="152" width="198" height="78" rx="8" fill="#122723" stroke="#10b981" />
          <text x="507" y="172" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">Combination (จัดหมู่)</text>
          <text x="507" y="190" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">ₙCᵣ = ₙPᵣ / r! = n! / [r!(n−r)!]</text>
          <text x="507" y="210" textAnchor="middle" fill="#fcd34d" fontSize="8.5">หาร r! ออกเพราะสลับที่ในกลุ่มถือว่าซ้ำกัน</text>
        </svg>
      );

    case 'phys-inclined':
      return (
        <svg viewBox="0 0 640 280" className="w-full h-auto block" role="img" aria-label="Inclined plane free body diagram">
          <rect width="640" height="280" fill="#0d1322" />
          {/* Slope */}
          <polygon points="80,232 540,232 540,76" fill="#172033" stroke="#475569" strokeWidth="2" />
          <text x="195" y="216" fill="#94a3b8" fontSize="13" fontWeight="600">θ</text>
          <path d="M 150 232 A 70 70 0 0 0 144 210" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Block rotated along slope (~-18.7 deg) */}
          <g transform="translate(335, 145) rotate(-18.7)">
            <rect x="-36" y="-26" width="72" height="52" rx="6" fill="#163552" stroke="#38bdf8" strokeWidth="2.5" />
            <text x="0" y="5" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="700">m</text>
            {/* Normal R */}
            <line x1="0" y1="-26" x2="0" y2="-92" stroke="#34d399" strokeWidth="2.8" />
            <polygon points="0,-100 -5,-88 5,-88" fill="#34d399" />
            <text x="12" y="-84" fill="#6ee7b7" fontSize="12" fontWeight="700">R = mg cos θ</text>
            {/* Friction */}
            <line x1="36" y1="0" x2="105" y2="0" stroke="#fb7185" strokeWidth="2.5" />
            <polygon points="114,0 102,-5 102,5" fill="#fb7185" />
            <text x="74" y="-12" fill="#fda4af" fontSize="11" fontWeight="600">F_friction</text>
            {/* Parallel component mg sin theta */}
            <line x1="-36" y1="0" x2="-110" y2="0" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="5 4" />
            <polygon points="-118,0 -106,-5 -106,5" fill="#fbbf24" />
            <text x="-132" y="-14" fill="#fcd34d" fontSize="11" fontWeight="700">mg sin θ</text>
            {/* Perpendicular component mg cos theta */}
            <line x1="0" y1="26" x2="0" y2="82" stroke="#fbbf24" strokeWidth="2" strokeDasharray="5 4" />
            <text x="10" y="76" fill="#fcd34d" fontSize="11">mg cos θ</text>
          </g>
          {/* True vertical Weight mg */}
          <line x1="335" y1="145" x2="335" y2="256" stroke="#a78bfa" strokeWidth="2.8" />
          <polygon points="335,264 330,252 340,252" fill="#a78bfa" />
          <text x="348" y="255" fill="#ddd6fe" fontSize="12" fontWeight="700">W = mg</text>
        </svg>
      );

    case 'phys-wave':
      return (
        <svg viewBox="0 0 640 260" className="w-full h-auto block" role="img" aria-label="Standing wave harmonics diagram">
          <rect width="640" height="260" fill="#0d1322" />
          <line x1="60" y1="130" x2="580" y2="130" stroke="#475569" strokeDasharray="4 4" strokeWidth="1.5" />
          <path d="M 60 130 Q 146 30 233 130 T 406 130 T 580 130" fill="none" stroke="#38bdf8" strokeWidth="3" />
          <path d="M 60 130 Q 146 230 233 130 T 406 130 T 580 130" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 4" opacity="0.7" />
          {[60, 233, 406, 580].map((cx, i) => (
            <g key={i}>
              <circle cx={cx} cy="130" r="6" fill="#fb7185" />
              <text x={cx} y="152" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700">N</text>
            </g>
          ))}
          {[146, 320, 493].map((cx, i) => (
            <text key={i} x={cx} y="54" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">Antinode (A)</text>
          ))}
          <line x1="60" y1="226" x2="233" y2="226" stroke="#fbbf24" strokeWidth="2" />
          <text x="146" y="244" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">λ / 2 between adjacent nodes</text>
        </svg>
      );

    case 'phys-circuit':
      return (
        <svg viewBox="0 0 640 260" className="w-full h-auto block" role="img" aria-label="Potential divider circuit diagram">
          <rect width="640" height="260" fill="#0d1322" />
          <rect x="110" y="46" width="320" height="168" rx="4" fill="none" stroke="#94a3b8" strokeWidth="2" />
          {/* Cell EMF + internal resistance */}
          <rect x="86" y="96" width="48" height="68" fill="#0d1322" />
          <line x1="94" y1="114" x2="126" y2="114" stroke="#38bdf8" strokeWidth="3" />
          <line x1="102" y1="126" x2="118" y2="126" stroke="#38bdf8" strokeWidth="2" />
          <rect x="96" y="138" width="28" height="16" fill="#172033" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="64" y="132" textAnchor="end" fill="#7dd3fc" fontSize="12" fontWeight="700">ε, r</text>
          {/* R1 & R2 */}
          <rect x="408" y="68" width="44" height="44" rx="4" fill="#172033" stroke="#38bdf8" strokeWidth="2" />
          <text x="430" y="94" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="700">R₁</text>
          <rect x="408" y="148" width="44" height="44" rx="4" fill="#172033" stroke="#10b981" strokeWidth="2" />
          <text x="430" y="174" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontWeight="700">R₂</text>
          {/* Output tap */}
          <path d="M 430 130 L 535 130 M 430 214 L 535 214" stroke="#10b981" strokeWidth="2" />
          <circle cx="535" cy="172" r="24" fill="#133129" stroke="#10b981" strokeWidth="2" />
          <text x="535" y="176" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">V_out</text>
          <text x="270" y="34" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="600">V_out = V_terminal · R₂ / (R₁ + R₂)</text>
        </svg>
      );

    case 'chem-enthalpy':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Exothermic enthalpy reaction profile">
          <rect width="640" height="270" fill="#0d1322" />
          {/* Axes */}
          <line x1="78" y1="26" x2="78" y2="234" stroke="#64748b" strokeWidth="2" />
          <line x1="78" y1="234" x2="585" y2="234" stroke="#64748b" strokeWidth="2" />
          <text x="40" y="135" transform="rotate(-90 40 135)" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">Enthalpy (H)</text>
          <text x="330" y="256" textAnchor="middle" fill="#94a3b8" fontSize="12" fontWeight="600">Reaction Progress</text>
          {/* Curve */}
          <path d="M 105 112 L 210 112 C 265 112 280 42 330 42 C 385 42 405 190 460 190 L 555 190" fill="none" stroke="#f59e0b" strokeWidth="3.2" />
          {/* Catalyzed curve */}
          <path d="M 210 112 C 265 112 290 78 330 78 C 375 78 405 190 460 190" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 4" />
          {/* Labels */}
          <text x="155" y="100" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">Reactants</text>
          <text x="510" y="178" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">Products</text>
          {/* Ea arrow */}
          <line x1="210" y1="112" x2="330" y2="112" stroke="#475569" strokeDasharray="4 4" />
          <line x1="330" y1="44" x2="330" y2="110" stroke="#fb7185" strokeWidth="2.2" />
          <text x="340" y="70" fill="#fda4af" fontSize="11" fontWeight="700">Ea (Uncatalyzed)</text>
          {/* Delta H arrow */}
          <line x1="460" y1="112" x2="460" y2="188" stroke="#10b981" strokeWidth="2.5" />
          <polygon points="460,190 455,180 465,180" fill="#10b981" />
          <text x="470" y="152" fill="#6ee7b7" fontSize="12" fontWeight="700">ΔH &lt; 0 (Exothermic)</text>
        </svg>
      );

    case 'chem-boltzmann':
      return (
        <svg viewBox="0 0 640 260" className="w-full h-auto block" role="img" aria-label="Maxwell-Boltzmann distribution">
          <rect width="640" height="260" fill="#0d1322" />
          <line x1="70" y1="24" x2="70" y2="220" stroke="#64748b" strokeWidth="2" />
          <line x1="70" y1="220" x2="585" y2="220" stroke="#64748b" strokeWidth="2" />
          <text x="36" y="124" transform="rotate(-90 36 124)" textAnchor="middle" fill="#94a3b8" fontSize="11">Molecules</text>
          <text x="330" y="244" textAnchor="middle" fill="#94a3b8" fontSize="11">Kinetic Energy (E)</text>
          {/* T1 curve */}
          <path d="M 70 220 C 125 215 160 56 225 56 C 300 56 365 208 565 218" fill="none" stroke="#f59e0b" strokeWidth="3" />
          {/* T2 > T1 curve */}
          <path d="M 70 220 C 135 216 190 100 280 100 C 375 100 440 200 575 216" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="6 4" />
          <line x1="395" y1="45" x2="395" y2="220" stroke="#fb7185" strokeWidth="2.2" />
          <text x="405" y="64" fill="#fda4af" fontSize="11" fontWeight="700">Ea (Activation Energy)</text>
          <line x1="330" y1="80" x2="330" y2="220" stroke="#10b981" strokeWidth="2" strokeDasharray="4 4" />
          <text x="318" y="72" textAnchor="end" fill="#6ee7b7" fontSize="10" fontWeight="600">Ea (Catalyst)</text>
          <text x="225" y="44" textAnchor="middle" fill="#fcd34d" fontSize="11">T₁</text>
          <text x="285" y="90" textAnchor="middle" fill="#7dd3fc" fontSize="11">T₂ &gt; T₁</text>
        </svg>
      );

    case 'math-tangent':
      return (
        <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Tangent and normal curve plot">
          <rect width="640" height="270" fill="#0d1322" />
          <line x1="70" y1="226" x2="575" y2="226" stroke="#475569" strokeWidth="1.5" />
          <line x1="110" y1="24" x2="110" y2="245" stroke="#475569" strokeWidth="1.5" />
          {/* Parabola curve */}
          <path d="M 125 220 Q 280 230 470 36" fill="none" stroke="#a78bfa" strokeWidth="3.2" />
          {/* Tangent at P(330, 146) */}
          <line x1="185" y1="234" x2="490" y2="48" stroke="#10b981" strokeWidth="2.4" />
          <text x="498" y="52" fill="#6ee7b7" fontSize="11" fontWeight="700">Tangent: m = f′(x₁)</text>
          {/* Normal at P(330, 146) */}
          <line x1="255" y1="24" x2="405" y2="262" stroke="#fb7185" strokeWidth="2.2" strokeDasharray="6 4" />
          <text x="245" y="34" textAnchor="end" fill="#fda4af" fontSize="11" fontWeight="700">Normal: −1/f′(x₁)</text>
          {/* Point P */}
          <circle cx="330" cy="146" r="6" fill="#fbbf24" />
          <text x="344" y="156" fill="#fde68a" fontSize="12" fontWeight="700">P(x₁, y₁)</text>
        </svg>
      );

    case 'math-suvat':
      return (
        <svg viewBox="0 0 640 260" className="w-full h-auto block" role="img" aria-label="Velocity-time graph and kinematics">
          <rect width="640" height="260" fill="#0d1322" />
          <line x1="75" y1="28" x2="75" y2="215" stroke="#64748b" strokeWidth="2" />
          <line x1="75" y1="215" x2="365" y2="215" stroke="#64748b" strokeWidth="2" />
          <polygon points="75,215 75,155 315,65 315,215" fill="rgba(167, 139, 250, 0.22)" />
          <line x1="75" y1="155" x2="315" y2="65" stroke="#a78bfa" strokeWidth="3" />
          <text x="64" y="158" textAnchor="end" fill="#ddd6fe" fontSize="11">u</text>
          <text x="64" y="68" textAnchor="end" fill="#ddd6fe" fontSize="11">v</text>
          <text x="315" y="234" textAnchor="middle" fill="#94a3b8" fontSize="11">t</text>
          <text x="195" y="162" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="700">Area = s = ½(u+v)t</text>
          <text x="200" y="88" fill="#6ee7b7" fontSize="11" fontWeight="600">Gradient = a</text>
          {/* Connected pulley inset */}
          <circle cx="495" cy="72" r="24" fill="#172033" stroke="#38bdf8" strokeWidth="2.5" />
          <line x1="471" y1="72" x2="471" y2="165" stroke="#cbd5e1" strokeWidth="2" />
          <line x1="519" y1="72" x2="519" y2="140" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="453" y="165" width="36" height="36" rx="5" fill="#1e293b" stroke="#10b981" strokeWidth="2" />
          <text x="471" y="187" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700">m₁</text>
          <rect x="501" y="140" width="36" height="36" rx="5" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
          <text x="519" y="162" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700">m₂</text>
          <text x="495" y="226" textAnchor="middle" fill="#94a3b8" fontSize="11">Equal T &amp; |a|</text>
        </svg>
      );

    case 'eng-rhetoric':
      return (
        <svg viewBox="0 0 640 250" className="w-full h-auto block" role="img" aria-label="Rhetorical tone and tension arc">
          <rect width="640" height="250" fill="#0d1322" />
          <rect x="34" y="42" width="165" height="106" rx="10" fill="#23192d" stroke="#fb7185" strokeWidth="2" />
          <text x="116" y="72" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700">1. Detachment</text>
          <text x="116" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10">"perfunctory courtesy"</text>
          <text x="116" y="114" textAnchor="middle" fill="#94a3b8" fontSize="10">Cold stone &amp; screens</text>
          <rect x="236" y="88" width="165" height="106" rx="10" fill="#2a221b" stroke="#f59e0b" strokeWidth="2" />
          <text x="318" y="118" textAnchor="middle" fill="#fcd34d" fontSize="12" fontWeight="700">2. Structural Volta</text>
          <text x="318" y="142" textAnchor="middle" fill="#cbd5e1" fontSize="10">"Yet beneath this veneer…"</text>
          <text x="318" y="160" textAnchor="middle" fill="#94a3b8" fontSize="10">Surface vs. hidden longing</text>
          <rect x="438" y="42" width="165" height="106" rx="10" fill="#132d29" stroke="#10b981" strokeWidth="2" />
          <text x="520" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="700">3. Fragile Resonance</text>
          <text x="520" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10">"precarious indifference"</text>
          <text x="520" y="114" textAnchor="middle" fill="#94a3b8" fontSize="10">Single candid breakthrough</text>
          <path d="M 199 95 L 234 135 M 401 135 L 436 95" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 640 240" className="w-full h-auto block" role="img" aria-label={`Concept diagram for ${topicTitle}`}>
          <rect width="640" height="240" fill="#0d1322" />
          <circle cx="320" cy="120" r="54" fill="#172033" stroke={accent} strokeWidth="2.5" />
          <text x="320" y="116" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontWeight="700">
            {topicTitle.slice(0, 18)}
          </text>
          <text x="320" y="134" textAnchor="middle" fill="#94a3b8" fontSize="10">Core Concept</text>
          <rect x="42" y="34" width="150" height="58" rx="8" fill="#141b2d" stroke="#475569" />
          <text x="117" y="60" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="600">Principles &amp; Inputs</text>
          <text x="117" y="76" textAnchor="middle" fill="#64748b" fontSize="10">Definitions &amp; rules</text>
          <rect x="448" y="34" width="150" height="58" rx="8" fill="#141b2d" stroke="#475569" />
          <text x="523" y="60" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="600">Mechanism / Proof</text>
          <text x="523" y="76" textAnchor="middle" fill="#64748b" fontSize="10">Step-by-step link</text>
          <rect x="42" y="150" width="150" height="58" rx="8" fill="#141b2d" stroke="#475569" />
          <text x="117" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="600">Conditions</text>
          <text x="117" y="192" textAnchor="middle" fill="#64748b" fontSize="10">Assumptions &amp; scope</text>
          <rect x="448" y="150" width="150" height="58" rx="8" fill="#141b2d" stroke="#475569" />
          <text x="523" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="600">Exam Application</text>
          <text x="523" y="192" textAnchor="middle" fill="#64748b" fontSize="10">Traps &amp; synthesis</text>
          <line x1="192" y1="68" x2="272" y2="102" stroke={accent} strokeWidth="2" strokeDasharray="4 4" />
          <line x1="448" y1="68" x2="368" y2="102" stroke={accent} strokeWidth="2" strokeDasharray="4 4" />
          <line x1="192" y1="176" x2="272" y2="138" stroke={accent} strokeWidth="2" strokeDasharray="4 4" />
          <line x1="448" y1="176" x2="368" y2="138" stroke={accent} strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      );
  }
}

export interface InlineFigureCardProps {
  figKey: string;
  caption?: string;
  accent?: string;
  title?: string;
}

/**
 * Shared inline diagram/illustration card embedded directly inside study text paragraphs
 * and subtopic cards, with click-to-zoom lightbox support.
 */
export const InlineFigureCard = memo(function InlineFigureCard({
  figKey,
  caption,
  accent = '#10B981',
  title,
}: InlineFigureCardProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const isLocalImg = figKey.startsWith('img/');
  const imgName = isLocalImg ? figKey.slice(4) : figKey;
  const imgSrc = resolvePublicAssetUrl(`/diagrams/${imgName.includes('.') ? imgName : `${imgName}.jpg`}`);
  const svgPreset = figKey.startsWith('svg/') ? figKey.slice(4) : figKey;
  const displayTitle = title || caption || imgName;

  const renderGraphic = (large = false) => {
    if (isLocalImg && !imgFailed) {
      return (
        <img
          src={imgSrc}
          alt={displayTitle}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={
            large
              ? 'max-h-[78vh] w-auto max-w-full object-contain rounded-lg mx-auto'
              : 'max-h-64 w-auto max-w-full object-contain rounded-lg mx-auto'
          }
        />
      );
    }
    return (
      <div className={large ? 'w-full max-w-4xl mx-auto' : 'w-full'}>
        <PresetSvgDiagram
          presetId={svgPreset}
          accent={accent}
          topicTitle={displayTitle}
        />
      </div>
    );
  };

  return (
    <>
      <figure className="my-3 rounded-xl border border-emerald-500/25 bg-[#0d1322]/95 p-2.5 shadow-sm select-none">
        <div
          role="button"
          tabIndex={0}
          onClick={() => setZoomOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setZoomOpen(true);
            }
          }}
          title="คลิกเพื่อขยายดูภาพขนาดใหญ่"
          className="cursor-zoom-in overflow-hidden rounded-lg"
        >
          {renderGraphic(false)}
        </div>
        {caption && (
          <figcaption className="mt-2 px-1 flex items-center justify-between gap-2 text-[11.5px] leading-snug text-slate-300">
            <span>{caption}</span>
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              className="shrink-0 px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 hover:bg-emerald-500/25 text-[10.5px] font-medium cursor-pointer"
            >
              ขยายภาพ
            </button>
          </figcaption>
        )}
      </figure>

      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={displayTitle}
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl bg-[#0d1322] border border-slate-700 p-4 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-emerald-300">
                {caption || displayTitle}
              </span>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
              >
                ปิด (Esc)
              </button>
            </div>
            <div className="overflow-auto max-h-[80vh]">{renderGraphic(true)}</div>
          </div>
        </div>
      )}
    </>
  );
});
