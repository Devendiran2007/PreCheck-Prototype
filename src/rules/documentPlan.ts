import type { EvaluationResult } from './engine';
import type { TranslationKey } from '../i18n/translations';

type Translate = (key: TranslationKey, vars?: Record<string, string | number>) => string;

export interface PlanNode {
  id: string;
  label: string;
  status: 'held' | 'needed';
  /** Days to obtain/fix this node. 0 for already-held documents. */
  days: number;
}

export interface PlanEdge {
  from: string;
  to: string;
}

/**
 * Node/edge shape is fixed for this one demo case (Aadhaar, Marksheet, passbook,
 * income certificate), but held/needed status and day estimates are derived from
 * the live rule evaluation so this screen tracks corrections made on the Review
 * screen instead of a frozen snapshot.
 */
export function buildPlanNodes(evaluation: EvaluationResult, t: Translate): PlanNode[] {
  return [
    { id: 'aadhaar', label: t('docAadhaar'), status: 'held', days: 0 },
    { id: 'marksheet', label: t('docMarksheet'), status: 'held', days: 0 },
    {
      id: 'passbook',
      label: t('planPassbookLabel'),
      status: evaluation.name.passes ? 'held' : 'needed',
      days: evaluation.name.passes ? 0 : evaluation.name.estimatedFixDays,
    },
    {
      id: 'certificate',
      label: t('planCertificateLabel'),
      status: evaluation.certificate.passes ? 'held' : 'needed',
      days: evaluation.certificate.passes ? 0 : evaluation.certificate.estimatedFixDays,
    },
  ];
}

export const planEdges: PlanEdge[] = [
  { from: 'aadhaar', to: 'passbook' },
  { from: 'aadhaar', to: 'certificate' },
  { from: 'marksheet', to: 'certificate' },
];

/**
 * The only algorithm this screen needs: the needed documents don't depend on
 * each other, so they can be worked on in parallel. The critical path is the
 * longest single fix, not the sum of all fixes.
 */
export function computeCriticalPathDays(nodes: PlanNode[]): number {
  const neededDays = nodes.filter((n) => n.status === 'needed').map((n) => n.days);
  return neededDays.length === 0 ? 0 : Math.max(...neededDays);
}
