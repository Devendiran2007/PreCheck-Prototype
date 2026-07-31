import type { IncomeCeilingRule } from '../rules/config';
import type { RuleResult } from '../rules/types';

interface Props {
  rule: IncomeCeilingRule;
  incomeResult: RuleResult;
  isUpdated: boolean;
  onSimulate: () => void;
}

export function RuleDetailScreen({ rule, incomeResult, isUpdated, onSimulate }: Props) {
  const configJson = JSON.stringify(
    {
      id: rule.id,
      version: rule.version,
      effectiveFrom: rule.effectiveFrom,
      ceiling: rule.ceiling,
      source: rule.sourceClause,
      severity: rule.severity,
    },
    null,
    2,
  );

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Rule config — {rule.title}</h2>
        <p className="mt-1 text-sm text-slate-500">
          Rules are versioned config, not scattered if-statements. This is the exact object the engine evaluated
          against the income certificate.
        </p>
      </div>

      <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 text-xs text-slate-100">
        <code>{configJson}</code>
      </pre>

      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-800">
            {isUpdated ? 'Version 2 is live' : 'Version 1 is live'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {isUpdated
              ? 'Simulating a guideline update that tightened the income ceiling. Re-evaluate below.'
              : 'Click to simulate the scheme authority publishing a new, lower income ceiling.'}
          </p>
        </div>
        <button
          type="button"
          onClick={onSimulate}
          className="shrink-0 rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-blue-950 hover:bg-amber-400"
        >
          {isUpdated ? 'Reset to v1' : 'Simulate rule update'}
        </button>
      </div>

      <div
        className={`rounded-lg border p-4 ${
          incomeResult.passes ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'
        }`}
      >
        <p className={`text-xs font-medium tracking-wide uppercase ${incomeResult.passes ? 'text-emerald-700' : 'text-amber-700'}`}>
          Live verdict for this rule
        </p>
        <p className="mt-1 text-sm text-slate-800">{incomeResult.message}</p>
      </div>
    </div>
  );
}
