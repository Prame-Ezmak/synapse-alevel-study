import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookMarked,
  ChevronDown,
  ChevronRight,
  Compass,
  FolderOpen,
  FolderPlus,
  GitBranch,
  Layers,
  Plus,
  Search,
  Sigma,
  Sparkles,
  Table as TableIcon,
  Trash2,
} from 'lucide-react';
import type {
  ComparisonTable,
  Flashcard,
  FormulaEntry,
  ProcessFlow,
  StructuredSummary,
  StudyNode,
} from '../types/study';
import { MathBlock, RichMathText } from './MathDisplay';
import { BilingualMeaningBlock, SpeakButton, VocabAudioControls } from './SpeakButton';
import {
  buildEnglishChapterDecks,
  collectDescendantNodeIds,
  lookupEnglishWord,
  parseAndBuildBulkFlashcards,
} from '../services/vocabLookup';
import {
  computeSm2Next,
  formatCardScheduleBadge,
  formatIntervalLabel,
  gradeCardSm2,
  type Sm2Grade,
} from '../services/spacedRepetition';

/* ============================================================================
   1. BIOLOGY MODE PANEL (Process Flows + Comparison Tables)
   ============================================================================ */

interface BiologyModePanelProps {
  summary: StructuredSummary;
  onUpdateSummary: (next: StructuredSummary) => void;
}

export function BiologyModePanel({ summary, onUpdateSummary }: BiologyModePanelProps) {
  const [newFlowTitle, setNewFlowTitle] = useState('');
  const [addingFlow, setAddingFlow] = useState(false);
  const [addingRowTableId, setAddingRowTableId] = useState<string | null>(null);
  const [newRowInputs, setNewRowInputs] = useState<string[]>(['', '', '']);

  const flows = summary.processFlows || [];
  const tables = summary.comparisonTables || [];

  const addFlow = () => {
    if (!newFlowTitle.trim()) return;
    const nextFlow: ProcessFlow = {
      id: `pf-${Date.now().toString(36)}`,
      title: newFlowTitle.trim(),
      steps: [
        { id: `pfs-1-${Date.now()}`, label: 'Stage 1: Stimulus / Input', detail: 'Describe initial state or uptake.' },
        { id: `pfs-2-${Date.now()}`, label: 'Stage 2: Mechanism', detail: 'Describe cellular or tissue pathway.' },
      ],
    };
    onUpdateSummary({
      ...summary,
      processFlows: [...flows, nextFlow],
      updatedAt: Date.now(),
    });
    setNewFlowTitle('');
    setAddingFlow(false);
  };

  const addStepToFlow = (flowId: string) => {
    const nextFlows = flows.map((f) =>
      f.id === flowId
        ? {
            ...f,
            steps: [
              ...f.steps,
              {
                id: `pfs-${Date.now().toString(36)}`,
                label: `Stage ${f.steps.length + 1}`,
                detail: 'Click to edit pathway step details.',
              },
            ],
          }
        : f
    );
    onUpdateSummary({ ...summary, processFlows: nextFlows, updatedAt: Date.now() });
  };

  const updateStep = (flowId: string, stepId: string, field: 'label' | 'detail', val: string) => {
    const nextFlows = flows.map((f) =>
      f.id === flowId
        ? {
            ...f,
            steps: f.steps.map((s) => (s.id === stepId ? { ...s, [field]: val } : s)),
          }
        : f
    );
    onUpdateSummary({ ...summary, processFlows: nextFlows, updatedAt: Date.now() });
  };

  const addComparisonTable = () => {
    const nextTable: ComparisonTable = {
      id: `ct-${Date.now().toString(36)}`,
      title: 'Structure vs. Function Comparison',
      columns: ['Feature', 'Pathway / Structure A', 'Pathway / Structure B'],
      rows: [['Key Distinction', 'Describe A…', 'Describe B…']],
    };
    onUpdateSummary({
      ...summary,
      comparisonTables: [...tables, nextTable],
      updatedAt: Date.now(),
    });
  };

  const addRowToTable = (tableId: string) => {
    if (newRowInputs.every((v) => !v.trim())) return;
    const nextTables = tables.map((t) =>
      t.id === tableId
        ? { ...t, rows: [...t.rows, newRowInputs.map((v) => v.trim() || '—')] }
        : t
    );
    onUpdateSummary({ ...summary, comparisonTables: nextTables, updatedAt: Date.now() });
    setAddingRowTableId(null);
    setNewRowInputs(['', '', '']);
  };

  return (
    <div className="space-y-4">
      {/* Process Flows Section */}
      <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Biological Process Flows &amp; Hierarchies
            </h3>
          </div>
            <button
              type="button"
              onClick={() => setAddingFlow((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-500/15 text-emerald-300 light:text-emerald-700 hover:bg-emerald-500/25 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              New Flow
            </button>
        </div>

        {addingFlow && (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newFlowTitle}
              onChange={(e) => setNewFlowTitle(e.target.value)}
              placeholder="e.g., Tissue → Organ → Organ System Hierarchy…"
              className="flex-1 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-strong)] px-3 py-1.5 text-xs text-[var(--text-primary)]"
            />
            <button
              type="button"
              onClick={addFlow}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 cursor-pointer"
            >
              Add
            </button>
          </div>
        )}

        {flows.length === 0 ? (
          <p className="text-xs text-[var(--text-secondary)]">
            No process flow yet. Click “New Flow” or include “A → B → C” arrows in your source notes and click Re-Analyze.
          </p>
        ) : (
          flows.map((flow) => (
            <div key={flow.id} className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-300 light:text-emerald-800">{flow.title}</span>
                <button
                  type="button"
                  onClick={() => addStepToFlow(flow.id)}
                  className="text-[11px] text-emerald-400 light:text-emerald-700 hover:underline cursor-pointer"
                >
                  + Add Step
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {flow.steps.map((step, idx) => (
                  <div key={step.id} className="flex items-stretch gap-2">
                    <div className="flex flex-col items-center pt-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-[11px] font-bold text-emerald-300 light:text-emerald-800 flex items-center justify-center tabular-nums">
                        {idx + 1}
                      </span>
                      {idx < flow.steps.length - 1 && (
                        <div className="w-px flex-1 bg-emerald-500/30 my-1" />
                      )}
                    </div>
                    <div className="flex-1 rounded-xl bg-[var(--bg-canvas)]/80 border border-[var(--border-subtle)] p-2.5 space-y-1">
                      <input
                        type="text"
                        value={step.label}
                        aria-label={`Step ${idx + 1} title`}
                        onChange={(e) => updateStep(flow.id, step.id, 'label', e.target.value)}
                        className="w-full bg-transparent text-xs font-semibold text-[var(--text-primary)] focus:outline-none focus:underline"
                      />
                      <textarea
                        value={step.detail}
                        aria-label={`Step ${idx + 1} details`}
                        rows={2}
                        onChange={(e) => updateStep(flow.id, step.id, 'detail', e.target.value)}
                        className="w-full bg-transparent text-xs text-[var(--text-secondary)] resize-none focus:outline-none leading-relaxed"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Comparison Tables Section */}
      <div className="rounded-xl border border-emerald-500/25 bg-[var(--bg-canvas)]/60 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TableIcon className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Comparison Tables
            </h3>
          </div>
          <button
            type="button"
            onClick={addComparisonTable}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add Table
          </button>
        </div>

        {tables.length === 0 ? (
          <p className="text-xs text-[var(--text-secondary)]">
            Add a comparison matrix to contrast tissues, organelles, or metabolic pathways side by side.
          </p>
        ) : (
          tables.map((table) => (
            <div key={table.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--text-primary)]">{table.title}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setAddingRowTableId(table.id);
                      setNewRowInputs(table.columns.map(() => ''));
                    }}
                    className="text-[11px] text-emerald-400 light:text-emerald-700 hover:underline cursor-pointer"
                  >
                    + Add Row
                  </button>
              </div>
              <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-[var(--bg-card)] text-[var(--text-secondary)]">
                    <tr>
                      {table.columns.map((col, cIdx) => (
                        <th key={cIdx} className="px-3 py-2 font-semibold border-b border-[var(--border-subtle)]">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="border-b border-[var(--border-subtle)] last:border-b-0 odd:bg-transparent even:bg-[var(--bg-card)]/35"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-3 py-2 align-top ${
                              cIdx === 0 ? 'font-medium text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {addingRowTableId === table.id && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                  {table.columns.map((col, i) => (
                    <input
                      key={i}
                      type="text"
                      value={newRowInputs[i] || ''}
                      onChange={(e) => {
                        const copy = [...newRowInputs];
                        copy[i] = e.target.value;
                        setNewRowInputs(copy);
                      }}
                      placeholder={`${col}…`}
                      className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-strong)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
                    />
                  ))}
                  <div className="sm:col-span-3 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setAddingRowTableId(null)}
                      className="px-2.5 py-1 text-xs text-[var(--text-secondary)] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => addRowToTable(table.id)}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 cursor-pointer"
                    >
                      Save Row
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   2. FORMULA VAULT + FIRST PRINCIPLES PANEL (Physics, Chemistry, Math 1)
   ============================================================================ */

interface FormulaVaultPanelProps {
  node: StudyNode;
  nodes?: StudyNode[];
  subject: 'physics' | 'chemistry' | 'math1';
  formulas: FormulaEntry[];
  accentHex: string;
  onAddFormula: (entry: FormulaEntry) => void;
  onDeleteFormula: (id: string) => void;
}

export function FormulaVaultPanel({
  node,
  nodes,
  subject,
  formulas,
  accentHex,
  onAddFormula,
  onDeleteFormula,
}: FormulaVaultPanelProps) {
  const [scope, setScope] = useState<'node' | 'subject'>('node');
  const [expandedSections, setExpandedSections] = useState<Record<string, Record<string, boolean>>>({});
  const [showBuilder, setShowBuilder] = useState(false);

  // Builder form states
  const [title, setTitle] = useState('');
  const [latex, setLatex] = useState('v^2 = u^2 + 2as');
  const [varsText, setVarsText] = useState('v | Final velocity | m s⁻¹\nu | Initial velocity | m s⁻¹\na | Constant acceleration | m s⁻²\ns | Displacement | m');
  const [derivationText, setDerivationText] = useState('Eliminate time t between $v = u + at$ and $s = \\frac{1}{2}(u+v)t$.\nSubstitute $t = \\frac{v-u}{a}$ to get $2as = v^2 - u^2$.');
  const [conditionText, setConditionText] = useState('Constant acceleration along a straight line.');
  const [trapText, setTrapText] = useState('s is DISPLACEMENT (can be negative), not distance travelled!');

  const branchIds = useMemo(
    () => collectDescendantNodeIds(nodes && nodes.length > 0 ? nodes : [node], node.id),
    [nodes, node]
  );

  const visibleFormulas = useMemo(() => {
    const bySubject = formulas.filter((f) => f.subject === subject);
    if (scope === 'subject') return bySubject;
    const nodeMatches = bySubject.filter((f) => branchIds.has(f.nodeId));
    return nodeMatches.length > 0 ? nodeMatches : bySubject;
  }, [formulas, subject, scope, branchIds]);

  const toggleSection = (formulaId: string, sec: 'vars' | 'deriv' | 'traps') => {
    setExpandedSections((prev) => ({
      ...prev,
      [formulaId]: {
        ...(prev[formulaId] || { vars: true, deriv: true, traps: false }),
        [sec]: !(prev[formulaId]?.[sec] ?? (sec === 'vars' || sec === 'deriv')),
      },
    }));
  };

  const handleCreateFormula = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !latex.trim()) return;
    const variables = varsText
      .split('\n')
      .map((l) => l.split('|').map((s) => s.trim()))
      .filter((parts) => parts[0])
      .map(([symbol, name = 'Quantity', unit = 'SI']) => ({ symbol, name, unit }));

    const derivationSteps = derivationText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((step) => ({ step }));

    onAddFormula({
      id: `fm-${Date.now().toString(36)}`,
      nodeId: node.id,
      subject,
      title: title.trim(),
      latex: latex.trim(),
      variables,
      derivationSteps,
      conditionsAndTraps: [
        {
          condition: conditionText.trim() || 'Standard A-Level conditions.',
          examTrap: trapText.trim() || 'Double-check units and vector directions.',
        },
      ],
      createdAt: Date.now(),
    });
    setTitle('');
    setShowBuilder(false);
  };

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sigma className="w-4 h-4" style={{ color: accentHex }} aria-hidden="true" />
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
            Formula Vault &amp; First Principles
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="inline-flex rounded-lg bg-[var(--bg-card)] p-0.5 border border-[var(--border-subtle)] text-[11px]">
            <button
              type="button"
              onClick={() => setScope('node')}
              className={`px-2 py-1 rounded-md cursor-pointer ${
                scope === 'node' ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] font-semibold' : 'text-[var(--text-secondary)]'
              }`}
            >
              This Topic
            </button>
            <button
              type="button"
              onClick={() => setScope('subject')}
              className={`px-2 py-1 rounded-md cursor-pointer ${
                scope === 'subject' ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] font-semibold' : 'text-[var(--text-secondary)]'
              }`}
            >
              All Subject
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowBuilder((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-950 cursor-pointer"
            style={{ backgroundColor: accentHex }}
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add Formula
          </button>
        </div>
      </div>

      {/* Add Formula Builder */}
      {showBuilder && (
        <form
          onSubmit={handleCreateFormula}
          className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3.5 space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-medium text-[var(--text-secondary)]">
                Equation Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., SUVAT Velocity-Displacement…"
                className="mt-1 w-full rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-strong)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[var(--text-secondary)]">
                LaTeX Expression
              </label>
              <input
                type="text"
                value={latex}
                onChange={(e) => setLatex(e.target.value)}
                placeholder="e.g., E_k = \frac{1}{2}mv^2"
                className="mt-1 w-full rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-strong)] px-2.5 py-1.5 text-xs font-mono-tech text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div className="rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-3 py-2 text-center">
            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Live KaTeX Preview</span>
            <MathBlock latex={latex} displayMode />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[var(--text-secondary)]">
              Variables (one per line: `symbol | physical meaning | unit`)
            </label>
            <textarea
              rows={3}
              value={varsText}
              onChange={(e) => setVarsText(e.target.value)}
              className="mt-1 w-full rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-2 text-xs font-mono-tech text-[var(--text-primary)]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-[var(--text-secondary)]">
              First Principles Derivation (use `$...$` for inline math)
            </label>
            <textarea
              rows={2}
              value={derivationText}
              onChange={(e) => setDerivationText(e.target.value)}
              className="mt-1 w-full rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-2 text-xs text-[var(--text-primary)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-medium text-[var(--text-secondary)]">
                Validity Conditions
              </label>
              <input
                type="text"
                value={conditionText}
                onChange={(e) => setConditionText(e.target.value)}
                className="mt-1 w-full rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[var(--text-secondary)]">
                Common Exam Trap
              </label>
              <input
                type="text"
                value={trapText}
                onChange={(e) => setTrapText(e.target.value)}
                className="mt-1 w-full rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowBuilder(false)}
              className="px-3 py-1.5 text-xs text-[var(--text-secondary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg text-xs font-semibold text-slate-950 cursor-pointer"
              style={{ backgroundColor: accentHex }}
            >
              Save to Formula Vault
            </button>
          </div>
        </form>
      )}

      {/* Formula Cards */}
      {visibleFormulas.length === 0 ? (
        <p className="text-xs text-[var(--text-secondary)] py-2">
          No formulas saved yet for this topic. Click “Add Formula” above or upload notes containing equations.
        </p>
      ) : (
        <div className="space-y-3">
          {visibleFormulas.map((fm) => {
            const state = expandedSections[fm.id] || { vars: true, deriv: true, traps: false };
            return (
              <div
                key={fm.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold text-[var(--text-primary)]">{fm.title}</h4>
                  <button
                    type="button"
                    aria-label={`Delete formula ${fm.title}`}
                    onClick={() => onDeleteFormula(fm.id)}
                    className="p-1 text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="px-4 py-3 bg-[var(--bg-canvas)]/55 text-center border-b border-[var(--border-subtle)]">
                  <MathBlock latex={fm.latex} displayMode className="text-base" />
                </div>

                {/* Expandable 1: Variable Definitions */}
                <div className="border-b border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => toggleSection(fm.id, 'vars')}
                    className="w-full px-4 py-2 flex items-center justify-between text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-card)]/50 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-sky-400 light:text-sky-700" aria-hidden="true" />
                      1. Variable Definitions ({fm.variables.length})
                    </span>
                    {state.vars ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                  {state.vars && (
                    <div className="px-4 pb-3">
                      {fm.variables.length === 0 ? (
                        <p className="text-xs text-[var(--text-muted)]">No variable definitions listed.</p>
                      ) : (
                        <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden">
                          <table className="w-full text-xs">
                            <thead className="bg-[var(--bg-card)] text-[var(--text-muted)]">
                              <tr>
                                <th className="px-2.5 py-1.5 text-left">Symbol</th>
                                <th className="px-2.5 py-1.5 text-left">Physical Meaning</th>
                                <th className="px-2.5 py-1.5 text-left">Unit</th>
                              </tr>
                            </thead>
                            <tbody>
                              {fm.variables.map((v, i) => (
                                <tr key={i} className="border-t border-[var(--border-subtle)]">
                                  <td className="px-2.5 py-1.5 font-medium">
                                    <MathBlock latex={v.symbol} />
                                  </td>
                                  <td className="px-2.5 py-1.5 text-[var(--text-secondary)]">
                                    <RichMathText text={v.name} />
                                  </td>
                                  <td className="px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                                    {v.unit}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Expandable 2: Derivation / First Principles */}
                <div className="border-b border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => toggleSection(fm.id, 'deriv')}
                    className="w-full px-4 py-2 flex items-center justify-between text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-card)]/50 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-emerald-400 light:text-emerald-700" aria-hidden="true" />
                      2. Derivation &amp; First Principles ({fm.derivationSteps.length} steps)
                    </span>
                    {state.deriv ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                  {state.deriv && (
                    <div className="px-4 pb-3 space-y-2">
                      {fm.derivationSteps.map((st, idx) => (
                        <div key={idx} className="rounded-lg bg-[var(--bg-canvas)]/70 p-2.5 text-xs">
                          <div className="text-[var(--text-primary)] leading-relaxed">
                            <span className="font-semibold text-emerald-400 light:text-emerald-700 mr-1.5">
                              Step {idx + 1}:
                            </span>
                            <RichMathText text={st.step} />
                          </div>
                          {st.latex && (
                            <div className="mt-1.5 text-center">
                              <MathBlock latex={st.latex} displayMode />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Expandable 3: Conditions & Exam Traps */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleSection(fm.id, 'traps')}
                    className="w-full px-4 py-2 flex items-center justify-between text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-card)]/50 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400 light:text-amber-700" aria-hidden="true" />
                      3. Conditions &amp; Exam Traps
                    </span>
                    {state.traps ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                  {state.traps && (
                    <div className="px-4 pb-3 space-y-2">
                      {fm.conditionsAndTraps.map((ct, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg border border-amber-500/25 bg-amber-500/5 p-2.5 text-xs space-y-1.5"
                        >
                          <p className="text-[var(--text-primary)]">
                            <span className="font-semibold text-sky-300 light:text-sky-700">Applies when: </span>
                            <RichMathText text={ct.condition} />
                          </p>
                          <p className="text-amber-200/95 light:text-amber-950">
                            <span className="font-semibold text-rose-400 light:text-rose-700">Exam trap: </span>
                            <RichMathText text={ct.examTrap} />
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   3. ENGLISH MODE PANEL (Highlight-to-Flashcard / Quizlet-style Review)
   ============================================================================ */

interface EnglishFlashcardsPanelProps {
  node: StudyNode;
  nodes?: StudyNode[];
  flashcards: Flashcard[];
  onUpdateCard: (card: Flashcard) => void;
  onAddCard: (card: Flashcard) => void;
  onAddCardsBatch?: (cards: Flashcard[]) => void;
  onDeleteCard: (id: string) => void;
  onNavigateNode?: (nodeId: string) => void;
  onCreateVocabChapter?: (title: string, parentId?: string) => void;
}

export function EnglishFlashcardsPanel({
  node,
  nodes,
  flashcards,
  onUpdateCard,
  onAddCard,
  onAddCardsBatch,
  onDeleteCard,
  onNavigateNode,
  onCreateVocabChapter,
}: EnglishFlashcardsPanelProps) {
  const allNodes = useMemo(
    () => (nodes && nodes.length > 0 ? nodes : [node]),
    [nodes, node]
  );

  const nodeTitleMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const n of allNodes) map.set(n.id, n.title);
    return map;
  }, [allNodes]);

  const branchNodeIds = useMemo(
    () => collectDescendantNodeIds(allNodes, node.id),
    [allNodes, node.id]
  );

  const chapterDecks = useMemo(
    () => buildEnglishChapterDecks(allNodes, flashcards),
    [allNodes, flashcards]
  );

  const branchHasChildren = branchNodeIds.size > 1;
  const branchCards = useMemo(
    () => flashcards.filter((c) => branchNodeIds.has(c.nodeId)),
    [flashcards, branchNodeIds]
  );
  const childDecksInBranch = useMemo(
    () =>
      chapterDecks.filter(
        (d) => d.node.id !== node.id && branchNodeIds.has(d.node.id) && d.cards.length > 0
      ),
    [chapterDecks, node.id, branchNodeIds]
  );

  const [tab, setTab] = useState<'review' | 'deck'>('review');
  const [scope, setScope] = useState<'branch' | 'all'>('branch');
  const [subChapterFilter, setSubChapterFilter] = useState<string>('all');
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [filter, setFilter] = useState<'all' | 'still_learning' | 'mastered'>('all');
  const [deckSearch, setDeckSearch] = useState('');
  const [deckLimit, setDeckLimit] = useState(50);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // New chapter creator state
  const [showNewChapter, setShowNewChapter] = useState(false);
  const [newChapterTitle, setNewChapterTitle] = useState('');

  // Add card form + Auto-Lookup + Bulk Paste + Target Chapter
  const [addMode, setAddMode] = useState<'single' | 'bulk'>('single');
  const [targetChapterId, setTargetChapterId] = useState<string>(node.id);
  const [newWord, setNewWord] = useState('');
  const [newContext, setNewContext] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [newSynonyms, setNewSynonyms] = useState('');
  const [newNuance, setNewNuance] = useState('');
  const [bulkInput, setBulkInput] = useState('');
  const [lookupBusy, setLookupBusy] = useState(false);
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    setTargetChapterId(node.id);
    setSubChapterFilter('all');
    setSectionFilter('all');
    setDeckSearch('');
    setDeckLimit(50);
  }, [node.id]);

  const baseScopedPool = useMemo(() => {
    if (scope === 'all') return flashcards;
    if (subChapterFilter !== 'all') {
      return branchCards.filter((c) => c.nodeId === subChapterFilter);
    }
    return branchCards;
  }, [scope, subChapterFilter, flashcards, branchCards]);

  const availableSections = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of baseScopedPool) {
      if (c.section) {
        counts.set(c.section, (counts.get(c.section) || 0) + 1);
      }
    }
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [baseScopedPool]);

  const scopedPool = useMemo(() => {
    if (sectionFilter === 'all') return baseScopedPool;
    return baseScopedPool.filter((c) => c.section === sectionFilter);
  }, [baseScopedPool, sectionFilter]);

  const deckCards = useMemo(() => {
    if (filter === 'all') return scopedPool;
    return scopedPool.filter((c) => c.status === filter);
  }, [scopedPool, filter]);

  const managedDeckCards = useMemo(() => {
    const q = deckSearch.trim().toLowerCase();
    if (!q) return deckCards;
    return deckCards.filter(
      (c) =>
        c.word.toLowerCase().includes(q) ||
        c.meaning.toLowerCase().includes(q) ||
        (c.section && c.section.toLowerCase().includes(q))
    );
  }, [deckCards, deckSearch]);

  const currentCard = deckCards[cardIndex % Math.max(1, deckCards.length)];
  const scopedMastered = scopedPool.filter((c) => c.status === 'mastered').length;

  useEffect(() => {
    setFlipped(false);
    if (cardIndex >= deckCards.length && deckCards.length > 0) {
      setCardIndex(0);
    }
  }, [deckCards.length, cardIndex]);

  const gradeCurrentCard = (grade: Sm2Grade) => {
    if (!currentCard) return;
    onUpdateCard(gradeCardSm2(currentCard, grade));
    setFlipped(false);
    setCardIndex((idx) => (deckCards.length > 1 ? (idx + 1) % deckCards.length : 0));
  };

  const handleAutoFillSingle = async () => {
    if (!newWord.trim()) return;
    setLookupBusy(true);
    try {
      const res = await lookupEnglishWord(newWord);
      setNewWord(res.word);
      if (!newMeaning.trim()) setNewMeaning(res.meaning);
      if (!newSynonyms.trim() && res.synonyms.length > 0) {
        setNewSynonyms(res.synonyms.join(', '));
      }
      if (!newContext.trim()) setNewContext(res.example);
      if (!newNuance.trim()) setNewNuance(res.nuance);
    } finally {
      setLookupBusy(false);
    }
  };

  const handleBulkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkInput.trim()) return;
    setLookupBusy(true);
    try {
      const destId = targetChapterId || node.id;
      const cards = await parseAndBuildBulkFlashcards(bulkInput, destId);
      if (onAddCardsBatch) {
        onAddCardsBatch(cards);
      } else {
        for (const c of cards) onAddCard(c);
      }
      setBulkInput('');
      setShowAdd(false);
    } finally {
      setLookupBusy(false);
    }
  };

  const submitNewCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim()) return;
    const destId = targetChapterId || node.id;
    const destTitle = nodeTitleMap.get(destId) || node.title;
    onAddCard({
      id: `fc-${Date.now().toString(36)}`,
      nodeId: destId,
      word: newWord.trim(),
      context: newContext.trim() || `Highlighted in ${destTitle}`,
      meaning: newMeaning.trim() || 'Click edit in Deck tab to refine meaning.',
      synonyms: newSynonyms
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      nuance: newNuance.trim() || 'Academic / literary vocabulary.',
      status: 'still_learning',
      reviewCount: 0,
      createdAt: Date.now(),
    });
    setNewWord('');
    setNewContext('');
    setNewMeaning('');
    setNewSynonyms('');
    setNewNuance('');
    setShowAdd(false);
  };

  const handleCreateChapterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newChapterTitle.trim();
    if (!title || !onCreateVocabChapter) return;
    const parentForNew =
      node.kind === 'chapter'
        ? node.id
        : node.parentId && node.parentId !== 'subj-english'
          ? node.parentId
          : 'eng-ch-vocab';
    onCreateVocabChapter(title, parentForNew);
    setNewChapterTitle('');
    setShowNewChapter(false);
  };

  return (
    <div className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-4 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookMarked className="w-4 h-4 text-rose-400 light:text-rose-600" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Flashcards &amp; Spaced Repetition
            </h3>
            <p className="text-[11px] text-[var(--text-secondary)] tabular-nums">
              {scopedMastered} / {scopedPool.length} mastered{' '}
              {scope === 'all'
                ? 'across All English chapters'
                : subChapterFilter !== 'all'
                  ? `in ${nodeTitleMap.get(subChapterFilter) || 'Unit'}`
                  : `in ${node.title}`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex rounded-lg bg-[var(--bg-card)] p-0.5 border border-[var(--border-subtle)] text-[11px]">
            <button
              type="button"
              onClick={() => setTab('review')}
              className={`px-2.5 py-1 rounded-md cursor-pointer ${
                tab === 'review' ? 'bg-rose-500 text-white font-semibold' : 'text-[var(--text-secondary)]'
              }`}
            >
              Flip Review
            </button>
            <button
              type="button"
              onClick={() => setTab('deck')}
              className={`px-2.5 py-1 rounded-md cursor-pointer ${
                tab === 'deck' ? 'bg-rose-500 text-white font-semibold' : 'text-[var(--text-secondary)]'
              }`}
            >
              Manage Deck ({deckCards.length})
            </button>
          </div>
          {onCreateVocabChapter && (
            <button
              type="button"
              onClick={() => {
                setShowNewChapter((v) => !v);
                setShowAdd(false);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-rose-300 light:text-rose-700 border border-rose-400/30 cursor-pointer"
              title="สร้างบท/ชุดคำศัพท์ใหม่แยกจากบทนี้"
            >
              <FolderPlus className="w-3.5 h-3.5" aria-hidden="true" />
              New Chapter
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setShowAdd((v) => !v);
              setShowNewChapter(false);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            Add Vocab
          </button>
        </div>
      </div>

      {/* Chapter Scope Switcher Bar */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-elevated)] p-0.5 border border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => {
                setScope('branch');
                setSectionFilter('all');
                setCardIndex(0);
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md cursor-pointer ${
                scope === 'branch'
                  ? 'bg-rose-500/20 text-rose-200 light:text-rose-800 font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <FolderOpen className="w-3 h-3" aria-hidden="true" />
              {branchHasChildren ? 'This Branch' : 'This Chapter'} ({branchCards.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setScope('all');
                setSectionFilter('all');
                setCardIndex(0);
              }}
              className={`px-2.5 py-1 rounded-md cursor-pointer ${
                scope === 'all'
                  ? 'bg-rose-500/20 text-rose-200 light:text-rose-800 font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              All English ({flashcards.length})
            </button>
          </div>

          {chapterDecks.length > 1 && onNavigateNode && (
            <select
              aria-label="Jump to another vocab chapter"
              value=""
              onChange={(e) => {
                if (e.target.value) onNavigateNode(e.target.value);
              }}
              className="rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2 py-1 text-[11px] text-[var(--text-secondary)] max-w-[210px] cursor-pointer"
            >
              <option value="">Switch chapter…</option>
              {chapterDecks.map((d) => (
                <option key={d.node.id} value={d.node.id}>
                  {d.node.title} ({d.cards.length})
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Sub-unit filter pills when viewing a container chapter */}
        {scope === 'branch' && childDecksInBranch.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => {
                setSubChapterFilter('all');
                setCardIndex(0);
              }}
              className={`shrink-0 px-2.5 py-0.5 rounded-full border cursor-pointer ${
                subChapterFilter === 'all'
                  ? 'border-rose-400/60 bg-rose-500/20 text-rose-200 light:text-rose-800 font-semibold'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              All Units ({branchCards.length})
            </button>
            {childDecksInBranch.map((d) => (
              <button
                key={d.node.id}
                type="button"
                onClick={() => {
                  setSubChapterFilter(d.node.id);
                  setSectionFilter('all');
                  setCardIndex(0);
                }}
                className={`shrink-0 px-2.5 py-0.5 rounded-full border cursor-pointer ${
                  subChapterFilter === d.node.id
                    ? 'border-rose-400/60 bg-rose-500/20 text-rose-200 light:text-rose-800 font-semibold'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {d.node.title} ({d.cards.length})
              </button>
            ))}
          </div>
        )}

        {/* Section / Part filter pills (e.g. CONVERSATION, ADS & REVIEW, WRITING & LOGIC) */}
        {availableSections.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => {
                setSectionFilter('all');
                setCardIndex(0);
              }}
              className={`shrink-0 px-2.5 py-0.5 rounded-full border cursor-pointer ${
                sectionFilter === 'all'
                  ? 'border-amber-400/60 bg-amber-500/20 text-amber-200 light:text-amber-800 font-semibold'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              All Parts ({baseScopedPool.length})
            </button>
            {availableSections.map((sec) => (
              <button
                key={sec.name}
                type="button"
                onClick={() => {
                  setSectionFilter(sec.name);
                  setCardIndex(0);
                }}
                className={`shrink-0 px-2.5 py-0.5 rounded-full border cursor-pointer ${
                  sectionFilter === sec.name
                    ? 'border-amber-400/60 bg-amber-500/20 text-amber-200 light:text-amber-800 font-semibold'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {sec.name} ({sec.count})
              </button>
            ))}
          </div>
        )}
      </div>

      {showNewChapter && onCreateVocabChapter && (
        <form
          onSubmit={handleCreateChapterSubmit}
          className="rounded-xl bg-[var(--bg-elevated)] border border-rose-400/35 p-3 flex flex-wrap items-center gap-2"
        >
          <input
            type="text"
            autoFocus
            value={newChapterTitle}
            onChange={(e) => setNewChapterTitle(e.target.value)}
            placeholder="ชื่อบทศัพท์ใหม่ เช่น Test 3: Cloze & Phrasal Verbs…"
            aria-label="New vocabulary chapter title"
            className="flex-1 min-w-[180px] rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
          />
          <button
            type="button"
            onClick={() => setShowNewChapter(false)}
            className="px-2.5 py-1.5 text-xs text-[var(--text-secondary)] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!newChapterTitle.trim()}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500 text-white hover:bg-rose-400 disabled:opacity-45 cursor-pointer"
          >
            Create &amp; Open
          </button>
        </form>
      )}

      {showAdd && (
        <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
            <div className="inline-flex rounded-lg bg-[var(--bg-canvas)] p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => setAddMode('single')}
                className={`px-2.5 py-1 rounded-md cursor-pointer ${
                  addMode === 'single'
                    ? 'bg-rose-500 text-white font-semibold'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                1 คำ (+ Auto-Fill)
              </button>
              <button
                type="button"
                onClick={() => setAddMode('bulk')}
                className={`px-2.5 py-1 rounded-md cursor-pointer ${
                  addMode === 'bulk'
                    ? 'bg-rose-500 text-white font-semibold'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                เพิ่มทีละหลายคำ (Bulk)
              </button>
            </div>
            <label className="flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
              <span>Save to chapter:</span>
              <select
                value={targetChapterId}
                onChange={(e) => setTargetChapterId(e.target.value)}
                aria-label="Target chapter for new flashcards"
                className="rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2 py-1 text-[11px] text-[var(--text-primary)] max-w-[190px]"
              >
                {!chapterDecks.some((d) => d.node.id === node.id) && (
                  <option value={node.id}>{node.title}</option>
                )}
                {chapterDecks.map((d) => (
                  <option key={d.node.id} value={d.node.id}>
                    {d.node.title} ({d.cards.length})
                  </option>
                ))}
              </select>
            </label>
          </div>

          {addMode === 'single' ? (
            <form onSubmit={submitNewCard} className="space-y-2">
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={newWord}
                  onChange={(e) => setNewWord(e.target.value)}
                  placeholder="Word or phrase…"
                  className="flex-1 min-w-[140px] rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
                />
                <button
                  type="button"
                  disabled={lookupBusy || !newWord.trim()}
                  onClick={() => void handleAutoFillSingle()}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-sky-500/20 text-sky-300 light:text-sky-700 border border-sky-400/35 hover:bg-sky-500/30 disabled:opacity-45 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  {lookupBusy ? 'Looking up…' : 'Auto-Fill'}
                </button>
                <input
                  type="text"
                  value={newSynonyms}
                  onChange={(e) => setNewSynonyms(e.target.value)}
                  placeholder="Synonyms…"
                  className="flex-1 min-w-[130px] rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
                />
              </div>
              <input
                type="text"
                value={newMeaning}
                onChange={(e) => setNewMeaning(e.target.value)}
                placeholder="Meaning / คำแปล…"
                className="w-full rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
              />
              <input
                type="text"
                value={newContext}
                onChange={(e) => setNewContext(e.target.value)}
                placeholder="Context sentence from passage…"
                className="w-full rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
              />
              <input
                type="text"
                value={newNuance}
                onChange={(e) => setNewNuance(e.target.value)}
                placeholder="Nuance / exam trap note…"
                className="w-full rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="px-2.5 py-1 text-xs text-[var(--text-secondary)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1 rounded-lg text-xs font-semibold bg-rose-500 text-white cursor-pointer"
                >
                  Add Card
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={(e) => void handleBulkSubmit(e)} className="space-y-2">
              <p className="text-[11px] text-[var(--text-secondary)]">
                พิมพ์คำที่ไม่รู้ทีละบรรทัด (ใส่แค่คำศัพท์ หรือพิมพ์ <code className="text-rose-400 light:text-rose-700">คำศัพท์ - คำแปล</code> ก็ได้ เช่น <code className="text-rose-400 light:text-rose-700">adamant - ยืนกราน</code>):
              </p>
              <textarea
                rows={4}
                value={bulkInput}
                onChange={(e) => setBulkInput(e.target.value)}
                placeholder={'adamant\nwithered - เหี่ยวเฉา/ซบเซา\ncoercive\nenigmatic - ลึกลับชวนพิศวง'}
                className="w-full rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-2.5 text-xs text-[var(--text-primary)]"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="px-2.5 py-1 text-xs text-[var(--text-secondary)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={lookupBusy || !bulkInput.trim()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-500 text-white hover:bg-rose-400 disabled:opacity-45 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  {lookupBusy ? 'Fetching definitions…' : 'Auto-Lookup & Add All'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex items-center gap-1.5 text-[11px]">
        {(['all', 'still_learning', 'mastered'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => {
              setFilter(f);
              setCardIndex(0);
            }}
            className={`px-2.5 py-1 rounded-full border cursor-pointer ${
              filter === f
                ? 'border-rose-400/60 bg-rose-500/20 text-rose-200 light:text-rose-800 font-semibold'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
            }`}
          >
            {f === 'all' ? 'All' : f === 'still_learning' ? 'Still Learning' : 'Mastered'}
          </button>
        ))}
      </div>

      {tab === 'review' ? (
        currentCard ? (
          <div className="space-y-3">
            <VocabAudioControls
              word={currentCard.word}
              context={currentCard.context}
              cardId={currentCard.id}
              card={currentCard}
              onUpdateCard={onUpdateCard}
            />
            {/* Quizlet-style Interactive Flip Card */}
            <div className="perspective-1000">
              <button
                type="button"
                onClick={() => setFlipped((v) => !v)}
                aria-label="Flip flashcard"
                className="w-full text-left relative h-52 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 rounded-2xl"
              >
                <div
                  className={`w-full h-full transition-transform duration-500 preserve-3d relative ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front: Word & Context */}
                  <div className="absolute inset-0 backface-hidden rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-5 flex flex-col justify-between shadow-lg">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                      {(() => {
                        const sched = formatCardScheduleBadge(currentCard);
                        return (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                              sched.tone === 'due'
                                ? 'bg-rose-500/20 text-rose-300 light:text-rose-700'
                                : sched.tone === 'new'
                                  ? 'bg-sky-500/20 text-sky-300 light:text-sky-700'
                                  : 'bg-emerald-500/20 text-emerald-300 light:text-emerald-700'
                            }`}
                          >
                            {sched.label}
                          </span>
                        );
                      })()}
                      <div className="flex items-center gap-1.5">
                        {currentCard.section && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500/15 text-amber-300 light:text-amber-800 border border-amber-400/30 truncate max-w-[130px]">
                            {currentCard.section}
                          </span>
                        )}
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-500/12 text-rose-300 light:text-rose-700 border border-rose-400/25 truncate max-w-[155px]">
                          {nodeTitleMap.get(currentCard.nodeId) || node.title}
                        </span>
                        <span className="tabular-nums">
                          {(cardIndex % deckCards.length) + 1}/{deckCards.length}
                        </span>
                      </div>
                    </div>
                    <div className="text-center space-y-2 px-2">
                      <div className="text-2xl font-bold font-editorial text-[var(--text-primary)]">
                        {currentCard.word}
                      </div>
                      <p className="text-xs italic text-[var(--text-secondary)] line-clamp-3">
                        “{currentCard.context}”
                      </p>
                    </div>
                    <div className="text-center text-[11px] text-[var(--text-muted)]">
                      Click card to reveal meaning, synonyms &amp; nuance
                    </div>
                  </div>

                  {/* Back: Meaning, Synonyms, Nuance */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-[var(--bg-elevated)] border border-rose-400/40 p-5 flex flex-col justify-between shadow-lg overflow-y-auto">
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                      <span className="uppercase tracking-wider font-semibold text-emerald-400">
                        Back • Meaning &amp; Nuance
                      </span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {currentCard.word}
                      </span>
                    </div>
                    <div className="space-y-2 my-auto">
                      <BilingualMeaningBlock meaning={currentCard.meaning} />
                      {currentCard.synonyms.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {currentCard.synonyms.map((syn) => (
                            <span
                              key={syn}
                              className="px-2 py-0.5 rounded-full text-[11px] bg-rose-500/15 text-rose-300 border border-rose-500/20"
                            >
                              {syn}
                            </span>
                          ))}
                        </div>
                      )}
                      <p className="text-xs text-[var(--text-secondary)]">
                        <span className="font-semibold text-amber-300 light:text-amber-800">Nuance: </span>
                        {currentCard.nuance}
                      </p>
                    </div>
                    <div className="text-center text-[11px] text-[var(--text-muted)]">
                      Click to flip back
                    </div>
                  </div>
                </div>
              </button>
            </div>

            {/* SM-2 Spaced-Repetition Grading Actions */}
            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  { grade: 1 as const, label: 'Again', cls: 'bg-rose-500/15 text-rose-300 light:text-rose-800 border-rose-400/35 hover:bg-rose-500/25' },
                  { grade: 3 as const, label: 'Hard', cls: 'bg-amber-500/15 text-amber-300 light:text-amber-800 border-amber-400/35 hover:bg-amber-500/25' },
                  { grade: 4 as const, label: 'Good', cls: 'bg-sky-500/15 text-sky-300 light:text-sky-800 border-sky-400/35 hover:bg-sky-500/25' },
                  { grade: 5 as const, label: 'Easy', cls: 'bg-emerald-500/15 text-emerald-300 light:text-emerald-700 border-emerald-400/35 hover:bg-emerald-500/25' },
                ] as const
              ).map((btn) => {
                const preview = computeSm2Next(currentCard, btn.grade);
                return (
                  <button
                    key={btn.grade}
                    type="button"
                    onClick={() => gradeCurrentCard(btn.grade)}
                    className={`py-1.5 px-2 rounded-xl text-center border cursor-pointer transition-colors ${btn.cls}`}
                  >
                    <div className="text-xs font-bold">{btn.label}</div>
                    <div className="text-[10px] opacity-85 tabular-nums">
                      {formatIntervalLabel(preview.intervalDays)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-6 text-center text-xs text-[var(--text-secondary)] space-y-2.5">
            <Sparkles className="w-5 h-5 text-rose-400 mx-auto" aria-hidden="true" />
            <p>
              {scope === 'branch' && branchCards.length === 0
                ? `ยังไม่มีคำศัพท์ในบท "${node.title}" — กด + Add Vocab เพื่อเพิ่มคำศัพท์เฉพาะบทนี้ หรือลากคลุมคำจากเนื้อหาฝั่งซ้ายได้เลย`
                : 'ไม่พบคำศัพท์ในตัวกรองที่เลือก'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setShowAdd(true)}
                className="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-rose-500 text-white hover:bg-rose-400 cursor-pointer"
              >
                + Add Vocab Here
              </button>
              {scope === 'branch' && flashcards.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setScope('all');
                    setFilter('all');
                    setCardIndex(0);
                  }}
                  className="px-3 py-1.5 rounded-lg text-[11px] font-medium bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-rose-400/50 cursor-pointer"
                >
                  View All English ({flashcards.length})
                </button>
              )}
            </div>
          </div>
        )
      ) : (
        <div className="space-y-2">
          <div className="flex items-center gap-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-1.5">
            <Search className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={deckSearch}
              onChange={(e) => {
                setDeckSearch(e.target.value);
                setDeckLimit(50);
              }}
              placeholder="ค้นหาคำศัพท์ ความหมาย หรือชื่อพาร์ท…"
              aria-label="Search flashcards in deck"
              className="flex-1 bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
            <span className="text-[11px] text-[var(--text-muted)] tabular-nums shrink-0">
              {managedDeckCards.length} คำ
            </span>
          </div>
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {managedDeckCards.slice(0, deckLimit).map((card) => (
              <div
                key={card.id}
                className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold font-editorial text-[var(--text-primary)]">
                      {card.word}
                    </span>
                    <SpeakButton compact text={card.word} ariaLabel={`Pronounce ${card.word}`} />
                    {card.section && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500/15 text-amber-300 light:text-amber-800 border border-amber-400/25">
                        {card.section}
                      </span>
                    )}
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        card.status === 'mastered'
                          ? 'bg-emerald-500/15 text-emerald-300 light:text-emerald-700'
                          : 'bg-amber-500/15 text-amber-300 light:text-amber-800'
                      }`}
                    >
                      {card.status === 'mastered' ? 'Mastered' : 'Still Learning'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {chapterDecks.length > 0 && (
                      <select
                        aria-label={`Move ${card.word} to chapter`}
                        value={card.nodeId}
                        onChange={(e) => onUpdateCard({ ...card, nodeId: e.target.value })}
                        className="rounded bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--text-secondary)] max-w-[140px] cursor-pointer"
                      >
                        {!chapterDecks.some((d) => d.node.id === card.nodeId) && (
                          <option value={card.nodeId}>
                            {nodeTitleMap.get(card.nodeId) || card.nodeId}
                          </option>
                        )}
                        {chapterDecks.map((d) => (
                          <option key={d.node.id} value={d.node.id}>
                            {d.node.title}
                          </option>
                        ))}
                      </select>
                    )}
                    <button
                      type="button"
                      aria-label={`Delete card ${card.word}`}
                      onClick={() => onDeleteCard(card.id)}
                      className="text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  value={card.meaning}
                  aria-label={`Meaning for ${card.word}`}
                  onChange={(e) => onUpdateCard({ ...card, meaning: e.target.value })}
                  className="w-full bg-[var(--bg-canvas)]/60 rounded px-2 py-1 text-xs text-[var(--text-primary)] border border-[var(--border-subtle)]"
                />
                <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                  <span className="truncate italic">“{card.context}”</span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateCard({
                        ...card,
                        status: card.status === 'mastered' ? 'still_learning' : 'mastered',
                      })
                    }
                    className="shrink-0 ml-2 text-rose-300 light:text-rose-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    Toggle Status <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
            {managedDeckCards.length > deckLimit && (
              <button
                type="button"
                onClick={() => setDeckLimit((n) => n + 60)}
                className="w-full py-2 rounded-xl text-xs font-semibold bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-rose-300 light:text-rose-700 hover:border-rose-400/50 cursor-pointer"
              >
                แสดงเพิ่มอีก {Math.min(60, managedDeckCards.length - deckLimit)} คำ (เหลือ {managedDeckCards.length - deckLimit} คำ)
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
