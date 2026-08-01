import type { DocumentFields } from '../data/documents';
import {
  REFERENCE_DATE,
  APPLICATION_DEADLINE,
  nameConsistencyRule,
  certificateValidityRule,
  type IncomeCeilingRule,
} from './config';
import type { NameRuleResult, RuleResult } from './types';
import type { TranslationKey } from '../i18n/translations';

type Translate = (key: TranslationKey, vars?: Record<string, string | number>) => string;

const HONORIFICS = new Set(['mr', 'mrs', 'ms', 'miss', 'dr', 'shri', 'smt', 'kum', 'sri', 'er']);

function normalizeTokens(name: string): string[] {
  return name
    .toLowerCase()
    .replace(/[.,]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .filter((token) => !HONORIFICS.has(token));
}

function tokensCompatible(a: string, b: string): boolean {
  if (a === b) return true;
  // an initial ("k") is compatible with any full token starting with that letter ("kathir")
  if (a.length === 1 && b.startsWith(a)) return true;
  if (b.length === 1 && a.startsWith(b)) return true;
  return false;
}

/** Lenient check: normalizes case/honorifics and treats initials as compatible with full names. */
export function isSamePerson(nameA: string, nameB: string): boolean {
  const tokensA = normalizeTokens(nameA);
  const tokensB = normalizeTokens(nameB);
  if (tokensA.length === 0 || tokensB.length === 0) return false;
  const len = Math.min(tokensA.length, tokensB.length);
  for (let i = 0; i < len; i++) {
    if (!tokensCompatible(tokensA[i], tokensB[i])) return false;
  }
  return true;
}

/** Strict check mirroring a verifier's exact-match system: trims whitespace only. */
export function isExactMatch(nameA: string, nameB: string): boolean {
  return nameA.trim() === nameB.trim();
}

function clampScore(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}

/**
 * Graded confidence instead of a bare pass/fail, so the UI can say "72/100"
 * rather than a blunt accept/reject. An exact match scores highest; a
 * same-person-but-different-formatting mismatch (the common case) still
 * scores decently since it's a low-risk, easily fixed issue; anything that
 * fails even the lenient check scores low.
 */
function nameConsistencyScore(exactMatchPasses: boolean, samePersonPasses: boolean): number {
  if (exactMatchPasses) return 100;
  if (samePersonPasses) return 65;
  return 20;
}

/** Scores the certificate's age against the recency window, degrading smoothly past it rather than cliff-dropping. */
function certificateValidityScore(ageMonths: number, recencyMonths: number): number {
  if (ageMonths <= recencyMonths) {
    return clampScore(100 - (ageMonths / recencyMonths) * 30);
  }
  const excessMonths = ageMonths - recencyMonths;
  return clampScore(70 - excessMonths * 8);
}

/** Scores income against the ceiling as a ratio, degrading smoothly past it rather than cliff-dropping. */
function incomeCeilingScore(income: number, ceiling: number): number {
  const ratio = income / ceiling;
  if (ratio <= 1) {
    return clampScore(100 - ratio * 25);
  }
  const overRatio = ratio - 1;
  return clampScore(75 - overRatio * 100);
}

export function evaluateNameConsistency(docs: DocumentFields, t: Translate): NameRuleResult {
  const names = [
    { source: t('docAadhaar'), value: docs.aadhaar.name },
    { source: t('docMarksheet'), value: docs.marksheet.name },
    { source: t('docBankPassbook'), value: docs.bankPassbook.accountHolderName },
  ];

  let samePersonPasses = true;
  let exactMatchPasses = true;
  let mismatchPair: { a: (typeof names)[number]; b: (typeof names)[number] } | null = null;

  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      const same = isSamePerson(names[i].value, names[j].value);
      const exact = isExactMatch(names[i].value, names[j].value);
      if (!same) samePersonPasses = false;
      if (!exact) {
        exactMatchPasses = false;
        if (!mismatchPair) mismatchPair = { a: names[i], b: names[j] };
      }
    }
  }

  // Predicted risk follows the strict check, because that's what a real verifier applies.
  const passes = exactMatchPasses;

  return {
    ruleId: nameConsistencyRule.id,
    title: nameConsistencyRule.title,
    version: nameConsistencyRule.version,
    effectiveFrom: nameConsistencyRule.effectiveFrom,
    sourceClause: nameConsistencyRule.sourceClause,
    estimatedFixDays: nameConsistencyRule.estimatedFixDays,
    severity: nameConsistencyRule.severity,
    passes,
    score: nameConsistencyScore(exactMatchPasses, samePersonPasses),
    message: mismatchPair
      ? t('nameMismatchMsg', {
          sourceA: mismatchPair.a.source,
          valueA: mismatchPair.a.value,
          sourceB: mismatchPair.b.source,
          valueB: mismatchPair.b.value,
        })
      : t('nameMatchMsg'),
    fixSuggestion: exactMatchPasses ? t('fixNoActionNeeded') : t('nameFixSuggestion'),
    samePerson: {
      passes: samePersonPasses,
      label: t(samePersonPasses ? 'samePersonPassLabel' : 'samePersonFailLabel'),
      detail: t(samePersonPasses ? 'samePersonPassDetail' : 'samePersonFailDetail'),
    },
    exactMatch: {
      passes: exactMatchPasses,
      label: t(exactMatchPasses ? 'exactMatchPassLabel' : 'exactMatchFailLabel'),
      detail: t(exactMatchPasses ? 'exactMatchPassDetail' : 'exactMatchFailDetail'),
    },
  };
}

function monthsBetween(fromISO: string, toISO: string): number {
  const from = new Date(fromISO);
  const to = new Date(toISO);
  let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (to.getDate() < from.getDate()) months -= 1;
  return months;
}

function daysBetween(fromISO: string, toISO: string): number {
  const from = new Date(fromISO);
  const to = new Date(toISO);
  return Math.round((to.getTime() - from.getTime()) / 86_400_000);
}

export function evaluateCertificateValidity(docs: DocumentFields, t: Translate): RuleResult {
  const ageMonths = monthsBetween(docs.incomeCertificate.issueDate, REFERENCE_DATE);
  const passes = ageMonths <= certificateValidityRule.recencyMonths && ageMonths >= 0;

  return {
    ruleId: certificateValidityRule.id,
    title: certificateValidityRule.title,
    version: certificateValidityRule.version,
    effectiveFrom: certificateValidityRule.effectiveFrom,
    sourceClause: certificateValidityRule.sourceClause,
    estimatedFixDays: certificateValidityRule.estimatedFixDays,
    severity: certificateValidityRule.severity,
    passes,
    score: certificateValidityScore(ageMonths, certificateValidityRule.recencyMonths),
    message: t(passes ? 'certValidPassMsg' : 'certValidFailMsg', {
      months: ageMonths,
      recency: certificateValidityRule.recencyMonths,
    }),
    fixSuggestion: passes ? t('fixNoActionNeeded') : t('certFixSuggestion'),
  };
}

export function evaluateIncomeCeiling(docs: DocumentFields, rule: IncomeCeilingRule, t: Translate): RuleResult {
  const income = docs.incomeCertificate.annualIncome;
  const passes = income <= rule.ceiling;
  const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;

  return {
    ruleId: rule.id,
    title: rule.title,
    version: rule.version,
    effectiveFrom: rule.effectiveFrom,
    sourceClause: rule.sourceClause,
    estimatedFixDays: rule.estimatedFixDays,
    severity: rule.severity,
    passes,
    score: incomeCeilingScore(income, rule.ceiling),
    message: t(passes ? 'incomePassMsg' : 'incomeFailMsg', {
      income: fmt(income),
      ceiling: fmt(rule.ceiling),
    }),
    fixSuggestion: passes ? t('fixNoActionNeeded') : t('incomeFixSuggestion'),
  };
}

export interface EvaluationResult {
  name: NameRuleResult;
  certificate: RuleResult;
  income: RuleResult;
  all: RuleResult[];
  overallReady: boolean;
  /** 0-100. Weighted so the worst-scoring rule drags the total down, not just an average. */
  readinessScore: number;
  fixDaysNeeded: number;
  daysLeft: number;
}

export function evaluateAll(docs: DocumentFields, incomeRule: IncomeCeilingRule, t: Translate): EvaluationResult {
  const name = evaluateNameConsistency(docs, t);
  const certificate = evaluateCertificateValidity(docs, t);
  const income = evaluateIncomeCeiling(docs, incomeRule, t);
  const all = [name, certificate, income];

  const overallReady = all.every((r) => r.passes || r.severity !== 'blocking');
  // Critical path, not a sum: the failing rules' fixes don't depend on each other
  // (see the document plan screen), so they can be worked on in parallel — the
  // calendar time needed is the longest single fix, not the total effort.
  const fixDaysNeeded = all
    .filter((r) => !r.passes)
    .reduce((longest, r) => Math.max(longest, r.estimatedFixDays), 0);
  const daysLeft = daysBetween(REFERENCE_DATE, APPLICATION_DEADLINE);

  // Half average, half worst-of — a single weak rule pulls the score down hard
  // (matches how a real verifier behaves: one bad document sinks the whole
  // application) while still giving partial credit for the rules that are fine.
  const scores = all.map((r) => r.score);
  const averageScore = scores.reduce((sum, s) => sum + s, 0) / scores.length;
  const worstScore = Math.min(...scores);
  const readinessScore = clampScore(0.5 * worstScore + 0.5 * averageScore);

  return { name, certificate, income, all, overallReady, readinessScore, fixDaysNeeded, daysLeft };
}
