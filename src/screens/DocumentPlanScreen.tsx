import { buildPlanNodes, planEdges, computeCriticalPathDays, type PlanNode } from '../rules/documentPlan';
import type { EvaluationResult } from '../rules/engine';
import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';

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

function PlanDiagram({ nodes, t }: { nodes: PlanNode[]; t: (key: TranslationKey, vars?: Record<string, string | number>) => string }) {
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
                {held ? t('alreadyHeld') : t('neededDays', { n: node.days })}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function DocumentPlanScreen({ evaluation, onViewVerdict }: Props) {
  const { t } = useLanguage();
  const planNodes = buildPlanNodes(evaluation, t);
  const neededNodes = planNodes.filter((n) => n.status === 'needed');
  const criticalPath = computeCriticalPathDays(planNodes);
  const sumOfAll = neededNodes.reduce((sum, n) => sum + n.days, 0);
  const slowest = neededNodes.length > 0 ? neededNodes.reduce((a, b) => (b.days > a.days ? b : a)) : null;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">{t('documentPlanTitle')}</h2>
        <p className="mt-1 text-sm text-slate-500">{t('documentPlanDesc')}</p>
      </div>

      <PlanDiagram nodes={planNodes} t={t} />

      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold text-slate-800">{t('criticalPathTitle')}</p>
        <ul className="mt-2 flex flex-col gap-1 text-sm text-slate-600">
          {neededNodes.map((n) => (
            <li key={n.id} className="flex justify-between">
              <span>{n.label}</span>
              <span className="font-medium text-slate-800">{t('daysSuffix', { n: n.days })}</span>
            </li>
          ))}
        </ul>
        {slowest ? (
          <>
            <p className="mt-3 text-sm text-slate-600">
              {t('totalEffortLine', {
                sum: `${neededNodes.map((n) => n.days).join(' + ')}`,
                total: sumOfAll,
                label: slowest.label.toLowerCase(),
              })}
            </p>
            <div className="mt-3 rounded-md bg-blue-50 p-3 text-sm text-blue-900">
              {t('longestPath')}
              <span className="font-semibold">
                {t('longestPathDetail', { list: neededNodes.map((n) => n.days).join(', '), n: criticalPath })}
              </span>
              {t('parallelNote')}
            </div>
          </>
        ) : (
          <div className="mt-3 rounded-md bg-emerald-50 p-3 text-sm text-emerald-900">{t('allHeld')}</div>
        )}
      </div>

      <p className="text-xs text-slate-500">{t('sameFigureNote', { n: criticalPath })}</p>

      <button
        type="button"
        onClick={onViewVerdict}
        className="self-start rounded-md bg-blue-900 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
      >
        {t('seeVerdict')}
      </button>
    </div>
  );
}
