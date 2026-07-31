import type { RuleMeta } from './types';

/**
 * Fixed "today" for this prototype (no live clock — keeps the demo reproducible).
 */
export const REFERENCE_DATE = '2026-07-31';

/**
 * Fixed close date of the application window for this scheme.
 */
export const APPLICATION_DEADLINE = '2026-08-12';

export const nameConsistencyRule: RuleMeta = {
  id: 'name_consistency_nsp_postmatric',
  title: 'rule.name_consistency.title',
  version: 1,
  effectiveFrom: '2026-04-01',
  sourceClause: 'guideline_2026_clause_2.1',
  severity: 'blocking',
  estimatedFixDays: 4,
};

export interface CertificateValidityRule extends RuleMeta {
  recencyMonths: number;
}

export const certificateValidityRule: CertificateValidityRule = {
  id: 'certificate_validity_window_nsp_postmatric',
  title: 'rule.certificate_validity.title',
  version: 1,
  effectiveFrom: '2026-04-01',
  sourceClause: 'guideline_2026_clause_3.4',
  severity: 'blocking',
  estimatedFixDays: 14,
  recencyMonths: 12,
};

export interface IncomeCeilingRule extends RuleMeta {
  ceiling: number;
}

export const incomeCeilingRuleDefault: IncomeCeilingRule = {
  id: 'income_ceiling_nsp_postmatric',
  title: 'rule.income_ceiling.title',
  version: 1,
  effectiveFrom: '2026-04-01',
  sourceClause: 'guideline_2026_clause_4.2',
  severity: 'blocking',
  estimatedFixDays: 7,
  ceiling: 800000,
};

/** What "Simulate rule update" flips the income rule to, for the live-demo moment. */
export const incomeCeilingRuleUpdated: IncomeCeilingRule = {
  ...incomeCeilingRuleDefault,
  version: 2,
  effectiveFrom: REFERENCE_DATE,
  ceiling: 200000,
};
