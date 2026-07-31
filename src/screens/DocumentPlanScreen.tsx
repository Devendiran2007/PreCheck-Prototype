import { buildPlanNodes, planEdges, computeCriticalPathDays, type PlanNode } from '../rules/documentPlan';
import type { EvaluationResult } from '../rules/engine';

interface Props {
  evaluation: EvaluationResult;
  onViewVerdict: () => void;
}

const POSITIONS: Record<string, { x: number; y: number; w: number; h: number }> = {
  aadhaar: { x: 10, y: 16, w: 170, h: 60 },
  marksheet: { x: 10, y: 144, w: 170, h: 60 },
  passbook: { x: 340, y: 16, w: 260, h: 60 },
  certificate: { x: 340, y: 144, w: 260, h: 60 },
};

const HELD_FILL = '#ecfdf5';
const HELD_STROKE = '#34d399';
const NEEDED_FILL = '#fffbeb';
const NEEDED_STROKE = '#f59e0b';

function nodeCenter(id: string) {
  const p = POSITIONS[id];
  return { cx: p.x + p.w / 2, cy: p.y + p.h / 2 };
}

function PlanDiagram({ nodes }: { nodes: PlanNode[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <svg viewBox="0 0 620 220" className="h-auto w-full min-w-[560px]">
        <defs>
          <marker id="plan-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#94a3b8" />
          </marker>
        </defs>

        {planEdges.map((edge) => {
          const from = POSITIONS[edge.from];
          const to = POSITIONS[edge.to];
          const y1 = from.y + from.h / 2;
          const y2 = to.y + to.h / 2;
          return (
            <line
              key={`${edge.from}-${edge.to}`}
              x1={from.x + from.w}
              y1={y1}
              x2={to.x - 8}
              y2={y2}
              stroke="#94a3b8"
              strokeWidth={2}
              markerEnd="url(#plan-arrow)"
            />
          );
        })}

        {nodes.map((node) => {
          const p = POSITIONS[node.id];
          const { cx } = nodeCenter(node.id);
          const held = node.status === 'held';
          return (
            <g key={node.id}>
              <rect
                x={p.x}
                y={p.y}
                width={p.w}
                height={p.h}
                rx={10}
                fill={held ? HELD_FILL : NEEDED_FILL}
                stroke={held ? HELD_STROKE : NEEDED_STROKE}
                strokeWidth={1.5}
              />
              <text x={cx} y={p.y + p.h / 2 - 6} textAnchor="middle" fontSize={13} fontWeight={600} fill="#1e293b">
                {node.label}
              </text>
              <text x={cx} y={p.y + p.h / 2 + 14} textAnchor="middle" fontSize={11} fill="#64748b">
                {held ? 'Already held' : `Needed · ${node.days} days`}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function DocumentPlanScreen({ evaluation, onViewVerdict }: Props) {
  const planNodes = buildPlanNodes(evaluation);
  const neededNodes = planNodes.filter((n) => n.status === 'needed');
  const criticalPath = computeCriticalPathDays(planNodes);
  const sumOfAll = neededNodes.reduce((sum, n) => sum + n.days, 0);
  const slowest = neededNodes.length > 0 ? neededNodes.reduce((a, b) => (b.days > a.days ? b : a)) : null;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Document plan</h2>
        <p className="mt-1 text-sm text-slate-500">
          What's already held and what's still needed to clear the two failing checks — and how long that
          actually takes on the calendar.
        </p>
      </div>

      <PlanDiagram nodes={planNodes} />

      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold text-slate-800">Critical path, not sum</p>
        <ul className="mt-2 flex flex-col gap-1 text-sm text-slate-600">
          {neededNodes.map((n) => (
            <li key={n.id} className="flex justify-between">
              <span>{n.label}</span>
              <span className="font-medium text-slate-800">{n.days} days</span>
            </li>
          ))}
        </ul>
        {slowest ? (
          <>
            <p className="mt-3 text-sm text-slate-600">
              {neededNodes.map((n) => n.days).join(' + ')} = {sumOfAll} days of total effort — but{' '}
              <span className="font-medium text-slate-800">{slowest.label.toLowerCase()}</span> and the other fix
              don't depend on each other, so they can happen in parallel.
            </p>
            <div className="mt-3 rounded-md bg-blue-50 p-3 text-sm text-blue-900">
              Longest path: <span className="font-semibold">max({neededNodes.map((n) => n.days).join(', ')}) = {criticalPath} days</span>{' '}
              (documents can be fixed in parallel, not sequentially).
            </div>
          </>
        ) : (
          <div className="mt-3 rounded-md bg-emerald-50 p-3 text-sm text-emerald-900">
            All documents are already held — no fixes needed, 0 days.
          </div>
        )}
      </div>

      <p className="text-xs text-slate-500">
        This {criticalPath}-day figure is the same number shown as "Fix time needed" on the Verdict screen — both
        read from the same rule config, so they can't drift apart.
      </p>

      <button
        type="button"
        onClick={onViewVerdict}
        className="self-start rounded-md bg-blue-900 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
      >
        See verdict →
      </button>
    </div>
  );
}
