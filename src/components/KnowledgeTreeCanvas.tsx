import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  FolderPlus,
  LayoutGrid,
  Maximize2,
  Minus,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { MasteryStatus, StudyNode, SubjectId } from '../types/study';
import { SUBJECT_METAS, SUBJECT_ORDER } from '../data/seedData';
import { computeCleanTreeLayout } from '../utils/treeLayout';

interface KnowledgeTreeCanvasProps {
  nodes: StudyNode[];
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string) => void;
  onOpenWorkspace: (nodeId: string) => void;
  onMoveNode: (nodeId: string, x: number, y: number) => void;
  onBatchMoveNodes: (positions: Record<string, { x: number; y: number }>) => void;
  onToggleCollapse: (nodeId: string) => void;
  onCycleMastery: (nodeId: string) => void;
  onRenameNode: (nodeId: string, newTitle: string) => void;
  onAddChildNode: (parentId: string, title: string) => void;
  onDeleteNode: (nodeId: string) => void;
}

const MASTERY_STYLES: Record<
  MasteryStatus,
  { label: string; ringColor: string; dotBg: string; textClass: string }
> = {
  not_started: {
    label: 'Not Started',
    ringColor: '#64748B',
    dotBg: 'bg-slate-500/30 border-slate-400',
    textClass: 'text-slate-400',
  },
  reviewing: {
    label: 'Reviewing',
    ringColor: '#F59E0B',
    dotBg: 'bg-amber-400/25 border-amber-400',
    textClass: 'text-amber-400',
  },
  mastered: {
    label: 'Mastered',
    ringColor: '#10B981',
    dotBg: 'bg-emerald-400/25 border-emerald-400',
    textClass: 'text-emerald-400',
  },
};

export function KnowledgeTreeCanvas({
  nodes,
  selectedNodeId,
  onSelectNode,
  onOpenWorkspace,
  onMoveNode,
  onBatchMoveNodes,
  onToggleCollapse,
  onCycleMastery,
  onRenameNode,
  onAddChildNode,
  onDeleteNode,
}: KnowledgeTreeCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [viewport, setViewport] = useState({ x: 0, y: 0, scale: 0.72 });
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [addingParentId, setAddingParentId] = useState<string | null>(null);
  const [newChildTitle, setNewChildTitle] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Transient drag states kept in refs/lightweight state for smooth panning/dragging
  const panStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  const nodeDragRef = useRef<{
    nodeId: string;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef<{ lastDist: number; lastMidX: number; lastMidY: number } | null>(null);

  const [dragPreview, setDragPreview] = useState<{ nodeId: string; x: number; y: number } | null>(
    null
  );

  // Fit entire visible tree cleanly inside initial viewport on mount
  const initialFitDoneRef = useRef(false);
  useEffect(() => {
    if (initialFitDoneRef.current) return;
    const el = containerRef.current;
    if (!el || nodes.length === 0) return;
    initialFitDoneRef.current = true;
    const rect = el.getBoundingClientRect();
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const n of nodes) {
      minX = Math.min(minX, n.x - 135);
      maxX = Math.max(maxX, n.x + 135);
      minY = Math.min(minY, n.y - 72);
      maxY = Math.max(maxY, n.y + 72);
    }
    const width = Math.max(400, maxX - minX);
    const height = Math.max(400, maxY - minY);
    const nextScale = Math.min(
      0.95,
      Math.max(0.14, Math.min((rect.width - 96) / width, (rect.height - 170) / height))
    );
    setViewport({
      scale: nextScale,
      x: rect.width / 2 - ((minX + maxX) / 2) * nextScale,
      y: rect.height / 2 - ((minY + maxY) / 2) * nextScale,
    });
  }, [nodes]);

  // Build O(1) lookup maps (per vercel-react-best-practices `js-index-maps`)
  const nodeMap = useMemo(() => {
    const map = new Map<string, StudyNode>();
    for (const n of nodes) map.set(n.id, n);
    return map;
  }, [nodes]);

  const childrenMap = useMemo(() => {
    const map = new Map<string, StudyNode[]>();
    for (const n of nodes) {
      if (!n.parentId) continue;
      const arr = map.get(n.parentId) || [];
      arr.push(n);
      map.set(n.parentId, arr);
    }
    for (const arr of map.values()) {
      arr.sort((a, b) => a.order - b.order);
    }
    return map;
  }, [nodes]);

  // Compute aggregate descendant mastery stats per node
  const masteryStats = useMemo(() => {
    const stats = new Map<string, { mastered: number; reviewing: number; total: number }>();

    const compute = (id: string): { mastered: number; reviewing: number; total: number } => {
      const cached = stats.get(id);
      if (cached) return cached;
      const kids = childrenMap.get(id) || [];
      const self = nodeMap.get(id);
      if (kids.length === 0) {
        const res = {
          mastered: self?.mastery === 'mastered' ? 1 : 0,
          reviewing: self?.mastery === 'reviewing' ? 1 : 0,
          total: 1,
        };
        stats.set(id, res);
        return res;
      }
      let mastered = 0;
      let reviewing = 0;
      let total = 0;
      for (const k of kids) {
        const s = compute(k.id);
        mastered += s.mastered;
        reviewing += s.reviewing;
        total += s.total;
      }
      const res = { mastered, reviewing, total };
      stats.set(id, res);
      return res;
    };

    for (const n of nodes) compute(n.id);
    return stats;
  }, [nodes, childrenMap, nodeMap]);

  // Visible nodes (respecting collapsed ancestors & subject filter)
  const visibleNodes = useMemo(() => {
    const visible: StudyNode[] = [];
    const visit = (node: StudyNode) => {
      if (
        subjectFilter !== 'all' &&
        node.kind !== 'hub' &&
        node.subject !== subjectFilter
      ) {
        return;
      }
      visible.push(node);
      if (!node.collapsed) {
        const kids = childrenMap.get(node.id) || [];
        for (const k of kids) visit(k);
      }
    };
    const root = nodeMap.get('hub-root') || nodes.find((n) => n.parentId === null);
    if (root) visit(root);
    return visible;
  }, [nodes, nodeMap, childrenMap, subjectFilter]);

  const visibleIdSet = useMemo(() => new Set(visibleNodes.map((n) => n.id)), [visibleNodes]);

  const getNodeCoords = useCallback(
    (node: StudyNode) => {
      if (dragPreview && dragPreview.nodeId === node.id) {
        return { x: dragPreview.x, y: dragPreview.y };
      }
      return { x: node.x, y: node.y };
    },
    [dragPreview]
  );

  // Smooth zoom toward cursor
  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const pointerX = e.clientX - rect.left;
    const pointerY = e.clientY - rect.top;

    setViewport((prev) => {
      const zoomFactor = e.deltaY < 0 ? 1.09 : 0.91;
      const nextScale = Math.min(1.65, Math.max(0.14, prev.scale * zoomFactor));
      const worldX = (pointerX - prev.x) / prev.scale;
      const worldY = (pointerY - prev.y) / prev.scale;
      return {
        scale: nextScale,
        x: pointerX - worldX * nextScale,
        y: pointerY - worldY * nextScale,
      };
    });
  }, []);

  const handleCanvasPointerDownCapture = (e: React.PointerEvent<HTMLDivElement>) => {
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointersRef.current.size === 2 && containerRef.current) {
      nodeDragRef.current = null;
      setDragPreview(null);
      panStateRef.current.active = false;
      const pts = Array.from(activePointersRef.current.values());
      const rect = containerRef.current.getBoundingClientRect();
      pinchRef.current = {
        lastDist: Math.max(10, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)),
        lastMidX: (pts[0].x + pts[1].x) / 2 - rect.left,
        lastMidY: (pts[0].y + pts[1].y) / 2 - rect.top,
      };
    }
  };

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointersRef.current.size >= 2) return;
    if ((e.target as HTMLElement).closest('[data-tree-node="true"]')) return;
    setConfirmDeleteId(null);
    panStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: viewport.x,
      origY: viewport.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (activePointersRef.current.size >= 2 && pinchRef.current && containerRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const rect = containerRef.current.getBoundingClientRect();
      const midX = (pts[0].x + pts[1].x) / 2 - rect.left;
      const midY = (pts[0].y + pts[1].y) / 2 - rect.top;
      const dist = Math.max(10, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
      const prevPinch = pinchRef.current;
      const ratio = dist / prevPinch.lastDist;
      pinchRef.current = { lastDist: dist, lastMidX: midX, lastMidY: midY };

      setViewport((prev) => {
        const nextScale = Math.min(1.65, Math.max(0.14, prev.scale * ratio));
        const worldX = (prevPinch.lastMidX - prev.x) / prev.scale;
        const worldY = (prevPinch.lastMidY - prev.y) / prev.scale;
        return {
          scale: nextScale,
          x: midX - worldX * nextScale,
          y: midY - worldY * nextScale,
        };
      });
      return;
    }

    if (nodeDragRef.current) {
      const drag = nodeDragRef.current;
      const dx = (e.clientX - drag.startClientX) / viewport.scale;
      const dy = (e.clientY - drag.startClientY) / viewport.scale;
      if (Math.hypot(e.clientX - drag.startClientX, e.clientY - drag.startClientY) > 4) {
        drag.moved = true;
      }
      setDragPreview({
        nodeId: drag.nodeId,
        x: Math.round(drag.origX + dx),
        y: Math.round(drag.origY + dy),
      });
      return;
    }

    if (panStateRef.current.active) {
      const pan = panStateRef.current;
      setViewport((prev) => ({
        ...prev,
        x: pan.origX + (e.clientX - pan.startX),
        y: pan.origY + (e.clientY - pan.startY),
      }));
    }
  };

  const handleCanvasPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    activePointersRef.current.delete(e.pointerId);
    if (activePointersRef.current.size < 2) {
      pinchRef.current = null;
    }
    if (nodeDragRef.current) {
      const drag = nodeDragRef.current;
      if (drag.moved && dragPreview && dragPreview.nodeId === drag.nodeId) {
        onMoveNode(drag.nodeId, dragPreview.x, dragPreview.y);
      } else if (!drag.moved) {
        onSelectNode(drag.nodeId);
        const clicked = nodeMap.get(drag.nodeId);
        if (clicked && (clicked.kind === 'subtopic' || clicked.kind === 'note' || clicked.kind === 'chapter')) {
          onOpenWorkspace(drag.nodeId);
        }
      }
      nodeDragRef.current = null;
      setDragPreview(null);
    }
    panStateRef.current.active = false;
  };

  const handleFitView = useCallback(() => {
    const el = containerRef.current;
    if (!el || visibleNodes.length === 0) return;
    const rect = el.getBoundingClientRect();
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const n of visibleNodes) {
      minX = Math.min(minX, n.x - 135);
      maxX = Math.max(maxX, n.x + 135);
      minY = Math.min(minY, n.y - 72);
      maxY = Math.max(maxY, n.y + 72);
    }
    const width = Math.max(400, maxX - minX);
    const height = Math.max(400, maxY - minY);
    const nextScale = Math.min(
      1.05,
      Math.max(0.14, Math.min((rect.width - 96) / width, (rect.height - 176) / height))
    );
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    setViewport({
      scale: nextScale,
      x: rect.width / 2 - cx * nextScale,
      y: rect.height / 2 - cy * nextScale,
    });
  }, [visibleNodes]);

  // Refit view cleanly whenever the user switches subject filter tabs
  const prevSubjectFilterRef = useRef(subjectFilter);
  useEffect(() => {
    if (prevSubjectFilterRef.current === subjectFilter) return;
    prevSubjectFilterRef.current = subjectFilter;
    const timer = window.setTimeout(handleFitView, 30);
    return () => window.clearTimeout(timer);
  }, [subjectFilter, handleFitView]);

  const handleAutoLayout = useCallback(() => {
    const positions = computeCleanTreeLayout(nodes);
    onBatchMoveNodes(positions);
    window.setTimeout(handleFitView, 60);
  }, [nodes, onBatchMoveNodes, handleFitView]);

  const startRename = (node: StudyNode) => {
    setEditingId(node.id);
    setEditingTitle(node.title);
  };

  const commitRename = () => {
    if (editingId && editingTitle.trim()) {
      onRenameNode(editingId, editingTitle.trim());
    }
    setEditingId(null);
  };

  const submitAddChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addingParentId || !newChildTitle.trim()) return;
    onAddChildNode(addingParentId, newChildTitle.trim());
    setNewChildTitle('');
    setAddingParentId(null);
  };

  return (
    <div className="relative w-full h-full overflow-hidden select-none tree-grid-bg">
      {/* Top Floating Canvas Bar (responsive non-overlapping flex layout) */}
      <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-xl bg-[var(--bg-elevated)]/92 backdrop-blur-md border border-[var(--border-subtle)] p-1.5 shadow-lg">
          <button
            type="button"
            onClick={() => setSubjectFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              subjectFilter === 'all'
                ? 'bg-slate-200 text-slate-900 light:bg-slate-900 light:text-white'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)]'
            }`}
          >
            All 5 Subjects
          </button>
          {SUBJECT_ORDER.map((subId) => {
            const meta = SUBJECT_METAS[subId];
            const active = subjectFilter === subId;
            return (
              <button
                key={subId}
                type="button"
                onClick={() => setSubjectFilter(active ? 'all' : subId)}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer border"
                style={{
                  borderColor: active ? meta.accentHex : 'transparent',
                  backgroundColor: active ? meta.accentSoft : 'transparent',
                  color: active ? meta.accentHex : 'var(--text-secondary)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: meta.accentHex }}
                />
                {meta.shortName}
              </button>
            );
          })}
        </div>

        <div className="pointer-events-auto hidden xl:flex items-center gap-2 rounded-xl bg-[var(--bg-elevated)]/88 backdrop-blur-md border border-[var(--border-subtle)] px-3 py-2 text-xs text-[var(--text-secondary)]">
          <Compass className="w-3.5 h-3.5 text-sky-400 light:text-sky-600" aria-hidden="true" />
          <span>Drag nodes • Click to study • Scroll or pinch to zoom</span>
        </div>
      </div>

      {/* Interactive Pan/Zoom Canvas */}
      <div
        ref={containerRef}
        onWheel={handleWheel}
        onPointerDownCapture={handleCanvasPointerDownCapture}
        onPointerDown={handleCanvasPointerDown}
        onPointerMove={handleCanvasPointerMove}
        onPointerUp={handleCanvasPointerUp}
        onPointerCancel={handleCanvasPointerUp}
        className="w-full h-full touch-none cursor-grab active:cursor-grabbing relative"
      >
        <div
          style={{
            transform: `translate3d(${viewport.x}px, ${viewport.y}px, 0) scale(${viewport.scale})`,
            transformOrigin: '0 0',
          }}
          className="absolute top-0 left-0 will-change-transform"
        >
          {/* SVG Cubic Bezier Edges */}
          <svg
            width="4800"
            height="4800"
            viewBox="-2400 -2400 4800 4800"
            className="absolute -left-[2400px] -top-[2400px] pointer-events-none overflow-visible"
          >
            {visibleNodes.map((node) => {
              if (!node.parentId || !visibleIdSet.has(node.parentId)) return null;
              const parent = nodeMap.get(node.parentId);
              if (!parent) return null;
              const p1 = getNodeCoords(parent);
              const p2 = getNodeCoords(node);
              const dx = p2.x - p1.x;
              const c1x = p1.x + dx * 0.45;
              const c2x = p2.x - dx * 0.45;
              const accent =
                node.subject !== 'hub' ? SUBJECT_METAS[node.subject].accentHex : '#64748B';
              const isHighlighted =
                selectedNodeId === node.id || selectedNodeId === parent.id;
              return (
                <path
                  key={`edge-${parent.id}-${node.id}`}
                  d={`M ${p1.x} ${p1.y} C ${c1x} ${p1.y}, ${c2x} ${p2.y}, ${p2.x} ${p2.y}`}
                  fill="none"
                  stroke={accent}
                  strokeWidth={isHighlighted ? 3 : node.kind === 'subject' ? 2.5 : 1.75}
                  strokeOpacity={isHighlighted ? 0.85 : node.kind === 'subject' ? 0.52 : 0.36}
                  strokeDasharray={node.mastery === 'not_started' ? '5 4' : undefined}
                />
              );
            })}
          </svg>

          {/* Tree Nodes */}
          {visibleNodes.map((node) => {
            const coords = getNodeCoords(node);
            const children = childrenMap.get(node.id) || [];
            const hasChildren = children.length > 0;
            const stats = masteryStats.get(node.id) || { mastered: 0, reviewing: 0, total: 1 };
            const pct = Math.round((stats.mastered / Math.max(1, stats.total)) * 100);
            const accent =
              node.subject !== 'hub' ? SUBJECT_METAS[node.subject].accentHex : '#94A3B8';
            const isSelected = selectedNodeId === node.id;
            const masteryStyle = MASTERY_STYLES[node.mastery];
            const isHub = node.kind === 'hub';
            const isSubject = node.kind === 'subject';

            return (
              <div
                key={node.id}
                data-tree-node="true"
                style={{
                  transform: `translate3d(${coords.x}px, ${coords.y}px, 0) translate(-50%, -50%)`,
                  borderColor: isSelected ? accent : 'var(--border-subtle)',
                  boxShadow: isSelected
                    ? `0 0 0 2px ${accent}55, 0 18px 36px -12px rgba(0,0,0,0.6)`
                    : '0 10px 26px -10px rgba(0,0,0,0.45)',
                }}
                onPointerDown={(e) => {
                  if ((e.target as HTMLElement).closest('button, input')) return;
                  e.stopPropagation();
                  nodeDragRef.current = {
                    nodeId: node.id,
                    startClientX: e.clientX,
                    startClientY: e.clientY,
                    origX: node.x,
                    origY: node.y,
                    moved: false,
                  };
                }}
                className={`group absolute rounded-2xl border backdrop-blur-md transition-[border-color,box-shadow] duration-150 cursor-pointer ${
                  isHub
                    ? 'w-[244px] bg-[var(--bg-elevated)] px-4 py-3.5'
                    : isSubject
                      ? 'w-[228px] bg-[var(--bg-elevated)] px-3.5 py-3'
                      : 'w-[238px] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] px-3.5 py-2.5'
                }`}
              >
                {/* Top colored accent bar for subjects & topics */}
                {!isHub && (
                  <div
                    className="absolute top-0 left-4 right-4 h-[2.5px] rounded-full opacity-85"
                    style={{ backgroundColor: accent }}
                  />
                )}

                <div className="flex items-start gap-2.5">
                  {/* Mastery Progress Ring / Interactive Status Dot */}
                  <button
                    type="button"
                    aria-label={`Mastery status: ${masteryStyle.label}. Click to cycle status.`}
                    title={
                      hasChildren
                        ? `${stats.mastered}/${stats.total} mastered (${pct}%) • Click to mark status`
                        : `${masteryStyle.label} • Click to cycle status`
                    }
                    onClick={(e) => {
                      e.stopPropagation();
                      onCycleMastery(node.id);
                    }}
                    className="relative mt-0.5 shrink-0 w-7 h-7 flex items-center justify-center rounded-full hover:scale-110 transition-transform cursor-pointer"
                  >
                    <svg className="w-7 h-7 -rotate-90" viewBox="0 0 28 28">
                      <circle
                        cx="14"
                        cy="14"
                        r="11"
                        fill="none"
                        stroke="rgba(148,163,184,0.22)"
                        strokeWidth="2.5"
                      />
                      <circle
                        cx="14"
                        cy="14"
                        r="11"
                        fill="none"
                        stroke={
                          hasChildren
                            ? pct === 100
                              ? '#10B981'
                              : pct > 0
                                ? accent
                                : masteryStyle.ringColor
                            : masteryStyle.ringColor
                        }
                        strokeWidth="2.5"
                        strokeDasharray={69.1}
                        strokeDashoffset={
                          hasChildren
                            ? 69.1 * (1 - pct / 100)
                            : node.mastery === 'mastered'
                              ? 0
                              : node.mastery === 'reviewing'
                                ? 34.5
                                : 56
                        }
                        strokeLinecap="round"
                      />
                    </svg>
                    {node.mastery === 'mastered' || (hasChildren && pct === 100) ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400 absolute" aria-hidden="true" />
                    ) : (
                      <span
                        className="w-2 h-2 rounded-full absolute"
                        style={{
                          backgroundColor:
                            node.mastery === 'reviewing' ? '#F59E0B' : 'rgba(148,163,184,0.45)',
                        }}
                      />
                    )}
                  </button>

                  {/* Title & Subtitle */}
                  <div className="min-w-0 flex-1">
                    {editingId === node.id ? (
                      <input
                        type="text"
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                        onBlur={commitRename}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') commitRename();
                          if (e.key === 'Escape') setEditingId(null);
                        }}
                        autoFocus
                        aria-label="Rename node"
                        className="w-full rounded bg-[var(--bg-canvas)] px-1.5 py-0.5 text-xs font-semibold text-[var(--text-primary)] border border-sky-400 focus:outline-none"
                      />
                    ) : (
                      <div
                        onDoubleClick={(e) => {
                          e.stopPropagation();
                          startRename(node);
                        }}
                        className="text-[13px] font-semibold leading-snug text-[var(--text-primary)] truncate"
                        title={node.title}
                      >
                        {node.title}
                      </div>
                    )}

                    <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
                      {hasChildren ? (
                        <span className="tabular-nums truncate">
                          {stats.mastered}/{stats.total} mastered
                        </span>
                      ) : (
                        <span className={`truncate font-medium ${masteryStyle.textClass}`}>
                          {masteryStyle.label}
                        </span>
                      )}
                      {node.kind !== 'hub' && node.kind !== 'subject' && (
                        <span className="opacity-60 capitalize">• {node.kind}</span>
                      )}
                    </div>
                  </div>

                  {/* Collapse / Expand Button */}
                  {hasChildren && (
                    <button
                      type="button"
                      aria-label={node.collapsed ? `Expand ${node.title}` : `Collapse ${node.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCollapse(node.id);
                      }}
                      className="shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)]/70 cursor-pointer"
                    >
                      {node.collapsed ? (
                        <ChevronRight className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>

                {/* Collapsed descendant badge */}
                {node.collapsed && hasChildren && (
                  <div className="mt-2 text-[11px] px-2 py-0.5 rounded-full inline-flex items-center gap-1 bg-[var(--bg-canvas)]/80 text-[var(--text-secondary)] border border-[var(--border-subtle)] tabular-nums">
                    +{children.length} hidden {children.length === 1 ? 'branch' : 'branches'}
                  </div>
                )}

                {/* Quick Action Bar on hover/selection */}
                <div className="mt-2 pt-1.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-1 opacity-85 group-hover:opacity-100">
                  {!isHub ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenWorkspace(node.id);
                      }}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium hover:bg-[var(--bg-canvas)] transition-colors cursor-pointer"
                      style={{ color: accent }}
                    >
                      <BookOpen className="w-3 h-3" aria-hidden="true" />
                      Study
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] px-1">
                      <Sparkles className="w-3 h-3 text-sky-400" aria-hidden="true" />
                      Root Hub
                    </span>
                  )}

                  <div className="flex items-center gap-0.5">
                    {node.kind !== 'note' && (
                      <button
                        type="button"
                        aria-label={`Add subtopic under ${node.title}`}
                        title="Add child node"
                        onClick={(e) => {
                          e.stopPropagation();
                          setAddingParentId(node.id);
                          setNewChildTitle('');
                        }}
                        className="p-1 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] cursor-pointer"
                      >
                        <FolderPlus className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {!isHub && (
                      <button
                        type="button"
                        aria-label={`Rename ${node.title}`}
                        title="Rename node"
                        onClick={(e) => {
                          e.stopPropagation();
                          startRename(node);
                        }}
                        className="p-1 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {!isHub && !isSubject && (
                      confirmDeleteId === node.id ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteNode(node.id);
                            setConfirmDeleteId(null);
                          }}
                          className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-semibold hover:bg-rose-500/30 cursor-pointer"
                        >
                          Confirm
                        </button>
                      ) : (
                        <button
                          type="button"
                          aria-label={`Delete ${node.title}`}
                          title="Delete node"
                          onClick={(e) => {
                            e.stopPropagation();
                            setConfirmDeleteId(node.id);
                          }}
                          className="p-1 rounded-md text-[var(--text-secondary)] hover:text-rose-400 hover:bg-[var(--bg-canvas)] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Child Node Quick Modal */}
      {addingParentId && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setAddingParentId(null)}
        >
          <form
            onSubmit={submitAddChild}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-5 shadow-2xl"
          >
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Add New Branch under “{nodeMap.get(addingParentId)?.title}”
            </h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Creates a linked chapter, subtopic, or leaf study note with automatic summary &amp; visual companion support.
            </p>
            <label className="block mt-4 text-xs font-medium text-[var(--text-secondary)]" htmlFor="new-node-title">
              Topic Title
            </label>
            <input
              id="new-node-title"
              type="text"
              value={newChildTitle}
              onChange={(e) => setNewChildTitle(e.target.value)}
              placeholder="e.g., Bohr Effect & Oxygen Dissociation…"
              autoFocus
              className="mt-1.5 w-full rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-strong)] px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAddingParentId(null)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-card)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!newChildTitle.trim()}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 disabled:opacity-40 cursor-pointer"
              >
                Create Node
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Bottom-Left Mastery Legend */}
      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-3 rounded-xl bg-[var(--bg-elevated)]/90 backdrop-blur-md border border-[var(--border-subtle)] px-3.5 py-2 text-xs text-[var(--text-secondary)] shadow-lg">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
          Not Started
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          Reviewing
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          Mastered
        </span>
      </div>

      {/* Bottom-Right Zoom & Layout Controls */}
      <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5 rounded-xl bg-[var(--bg-elevated)]/90 backdrop-blur-md border border-[var(--border-subtle)] p-1.5 shadow-lg">
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => setViewport((v) => ({ ...v, scale: Math.max(0.14, v.scale * 0.85) }))}
          className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] cursor-pointer"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="px-1.5 text-xs font-mono-tech tabular-nums text-[var(--text-secondary)]">
          {Math.round(viewport.scale * 100)}%
        </span>
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => setViewport((v) => ({ ...v, scale: Math.min(1.65, v.scale * 1.18) }))}
          className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
        <div className="w-px h-5 bg-[var(--border-subtle)] mx-0.5" />
        <button
          type="button"
          aria-label="Fit tree to screen"
          title="Fit tree to screen"
          onClick={handleFitView}
          className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] cursor-pointer"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleAutoLayout}
          title="จัดกิ่งก้านอัตโนมัติไม่ให้การ์ดทับซ้อน"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--text-primary)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] cursor-pointer"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
          Auto-Layout
        </button>
      </div>
    </div>
  );
}
