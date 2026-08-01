export type Severity = 'blocking' | 'review' | 'cosmetic';

export interface RuleMeta {
  id: string;
  title: string;
  version: number;
  effectiveFrom: string;
  sourceClause: string;
  severity: Severity;
  /** Realistic estimate of how many days it takes a student to fix a failure of this rule. */
  estimatedFixDays: number;
}

export interface RuleResult {
  ruleId: string;
  title: string;
  version: number;
  effectiveFrom: string;
  sourceClause: string;
  estimatedFixDays: number;
  severity: Severity;
  passes: boolean;
  /** 0-100, how close this rule is to passing — not just pass/fail. */
  score: number;
  message: string;
  fixSuggestion: string;
}

export interface SubVerdict {
  passes: boolean;
  label: string;
  detail: string;
}

/** The name rule additionally reports two distinct verdicts side by side. */
export interface NameRuleResult extends RuleResult {
  samePerson: SubVerdict;
  exactMatch: SubVerdict;
}
