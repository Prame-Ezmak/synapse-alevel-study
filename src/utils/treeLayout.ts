import type { StudyNode } from '../types/study';

const CARD_W = 244;
const CARD_H = 98;
const COL_STEP = 320;
const ROOT_SUBJECT_X = 340;
const ROW_STEP = 120;
const CHAPTER_GAP = 26;
const SUBJECT_GAP = 72;

const RIGHT_SUBJECTS = new Set(['chemistry', 'physics', 'math1']);
const LEFT_SUBJECTS = new Set(['biology', 'english']);

/**
 * Checks whether any pair of nodes in the tree has overlapping card bounding boxes.
 */
export function hasTreeNodeOverlaps(
  nodes: StudyNode[],
  minGapX = 12,
  minGapY = 8
): boolean {
  const threshX = CARD_W + minGapX;
  const threshY = CARD_H + minGapY;
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      if (Math.abs(a.x - b.x) < threshX && Math.abs(a.y - b.y) < threshY) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Computes a symmetrical Left/Right hierarchical Mindmap layout around hub-root (0, 0).
 * Mathematically guarantees zero card overlaps at all depths by assigning strictly disjoint
 * vertical intervals per subtree and fixed column spacing horizontally.
 */
export function computeCleanTreeLayout(
  nodes: StudyNode[]
): Record<string, { x: number; y: number }> {
  const positions: Record<string, { x: number; y: number }> = {};
  if (nodes.length === 0) return positions;

  const nodeMap = new Map<string, StudyNode>();
  const childrenMap = new Map<string, StudyNode[]>();
  for (const n of nodes) {
    nodeMap.set(n.id, n);
  }
  for (const n of nodes) {
    if (!n.parentId || !nodeMap.has(n.parentId)) continue;
    const arr = childrenMap.get(n.parentId) || [];
    arr.push(n);
    childrenMap.set(n.parentId, arr);
  }
  for (const arr of childrenMap.values()) {
    arr.sort((a, b) => a.order - b.order || a.createdAt - b.createdAt);
  }

  const root =
    nodeMap.get('hub-root') ||
    nodes.find((n) => n.parentId === null) ||
    nodes[0];
  positions[root.id] = { x: 0, y: 0 };

  const visited = new Set<string>([root.id]);
  const rootChildren = childrenMap.get(root.id) || [];

  const leftRoots: StudyNode[] = [];
  const rightRoots: StudyNode[] = [];
  rootChildren.forEach((child, idx) => {
    if (LEFT_SUBJECTS.has(child.subject)) {
      leftRoots.push(child);
    } else if (RIGHT_SUBJECTS.has(child.subject)) {
      rightRoots.push(child);
    } else if (idx % 2 === 0) {
      rightRoots.push(child);
    } else {
      leftRoots.push(child);
    }
  });

  // Sort wings into pleasant vertical order:
  // Left: Biology (top), English (bottom)
  // Right: Chemistry (top), Physics (mid), Math 1 (bottom)
  const leftOrder: Record<string, number> = { biology: 0, english: 1 };
  const rightOrder: Record<string, number> = { chemistry: 0, physics: 1, math1: 2 };
  leftRoots.sort((a, b) => (leftOrder[a.subject] ?? a.order) - (leftOrder[b.subject] ?? b.order));
  rightRoots.sort((a, b) => (rightOrder[a.subject] ?? a.order) - (rightOrder[b.subject] ?? b.order));

  const layoutWing = (wingRoots: StudyNode[], dir: -1 | 1) => {
    if (wingRoots.length === 0) return;
    let cursorY = 0;
    const wingNodeIds: string[] = [];

    const placeSubtree = (node: StudyNode, depth: number): number => {
      visited.add(node.id);
      wingNodeIds.push(node.id);

      const x = dir * (ROOT_SUBJECT_X + (depth - 1) * COL_STEP);
      const kids = (childrenMap.get(node.id) || []).filter((k) => !visited.has(k.id));

      if (kids.length === 0) {
        const y = cursorY;
        cursorY += ROW_STEP;
        positions[node.id] = { x, y };
        return y;
      }

      let firstChildY = 0;
      let lastChildY = 0;
      kids.forEach((kid, idx) => {
        if (idx > 0 && depth === 1) {
          cursorY += CHAPTER_GAP;
        }
        const cy = placeSubtree(kid, depth + 1);
        if (idx === 0) firstChildY = cy;
        lastChildY = cy;
      });

      const midY = Math.round((firstChildY + lastChildY) / 2);
      positions[node.id] = { x, y: midY };
      return midY;
    };

    wingRoots.forEach((subj, sIdx) => {
      if (sIdx > 0) cursorY += SUBJECT_GAP;
      placeSubtree(subj, 1);
    });

    // Center entire wing vertically around y = 0
    let minY = Infinity;
    let maxY = -Infinity;
    for (const id of wingNodeIds) {
      const y = positions[id].y;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    const shiftY = Math.round(-(minY + maxY) / 2);
    for (const id of wingNodeIds) {
      positions[id] = {
        x: positions[id].x,
        y: positions[id].y + shiftY,
      };
    }
  };

  layoutWing(leftRoots, -1);
  layoutWing(rightRoots, 1);

  // Safely place any detached/orphan nodes below the tree without overlapping
  const orphans = nodes.filter((n) => !visited.has(n.id));
  if (orphans.length > 0) {
    let bottomY = 0;
    for (const pos of Object.values(positions)) {
      if (pos.y > bottomY) bottomY = pos.y;
    }
    orphans.forEach((orb, idx) => {
      positions[orb.id] = {
        x: 0,
        y: bottomY + ROW_STEP * (idx + 1) + 40,
      };
    });
  }

  return positions;
}
