import { useState } from 'react';
import type { EvaluationResult } from '../rules/engine';
import type { NameRuleResult, RuleResult, SubVerdict } from '../rules/types';

interface Props {
  evaluation: EvaluationResult;
  isChecking: boolean;
  onBack: () => void;
  onViewPlan: () => void;
}

function CheckingState({ ruleTitles }: { ruleTitles: string[] }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-blue-800" />
        <p className="text-sm font-medium text-slate-700">Checking documents against scheme rules…</p>
      </div>
      <ul className="mt-4 flex flex-col gap-2.5">
        {ruleTitles.map((title, i) => (
          <li
            key={title}
            className="flex items-center gap-2 text-sm text-slate-500 opacity-0"
            style={{ animation: 'precheck-fade-in 0.4s ease-out forwards', animationDelay: `${i * 280 + 150}ms` }}
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
            {title}
          </li>
        ))}
      </ul>
    </div>
  );
}

function isNameResult(r: RuleResult): r is NameRuleResult {
  return 'samePerson' in r && 'exactMatch' in r;
}

function SubVerdictPill({ verdict }: { verdict: SubVerdict }) {
  return (
    <div
      className={`rounded-md border p-3 ${
        verdict.passes ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'
      }`}
    >
      <p className={`text-sm font-semibold ${verdict.passes ? 'text-emerald-800' : 'text-amber-800'}`}>
        {verdict.label}
      </p>
      <p className="mt-1 text-xs text-slate-600">{verdict.detail}</p>
    </div>
  );
}

function RuleCard({ result }: { result: RuleResult }) {
  const severityColor =
    result.severity === 'blocking' ? 'border-l-red-400' : result.severity === 'review' ? 'border-l-amber-400' : 'border-l-slate-300';

  return (
    <div className={`rounded-lg border border-slate-200 border-l-4 ${severityColor} bg-white p-4 shadow-sm`}>
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-sm font-semibold text-slate-900">{result.title}</h4>
        <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
          {result.sourceClause}
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-700">{result.message}</p>

      {isNameResult(result) && (
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-[11px] font-medium tracking-wide text-slate-400 uppercase">Same person?</p>
            <SubVerdictPill verdict={result.samePerson} />
          </div>
          <div>
            <p className="mb-1 text-[11px] font-medium tracking-wide text-slate-400 uppercase">Exact-match verifier</p>
            <SubVerdictPill verdict={result.exactMatch} />
          </div>
        </div>
      )}

      <div className="mt-3 rounded-md bg-slate-50 p-3 text-sm text-slate-700">
        <span className="font-medium text-slate-500">Suggested fix: </span>
        {result.fixSuggestion}
      </div>
    </div>
  );
}

export function VerdictScreen({ evaluation, isChecking, onBack, onViewPlan }: Props) {
  const [submitClicked, setSubmitClicked] = useState(false);
  const failing = evaluation.all.filter((r) => !r.passes);
  const passing = evaluation.all.filter((r) => r.passes);
  const overTime = evaluation.fixDaysNeeded > evaluation.daysLeft;
  const barMax = Math.max(evaluation.fixDaysNeeded, evaluation.daysLeft, 1);

  if (isChecking) {
    return (
      <div className="flex flex-col gap-5">
        <CheckingState ruleTitles={evaluation.all.map((r) => r.title)} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div
        className={`rounded-lg border p-5 ${
          evaluation.overallReady ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'
        }`}
      >
        <p className={`text-xs font-medium tracking-wide uppercase ${evaluation.overallReady ? 'text-emerald-700' : 'text-amber-700'}`}>
          Predicted readiness
        </p>
        <h2 className={`mt-1 text-2xl font-semibold ${evaluation.overallReady ? 'text-emerald-900' : 'text-amber-900'}`}>
          {evaluation.overallReady ? 'Ready to submit' : 'Not ready yet'}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {evaluation.overallReady
            ? 'No document inconsistencies were predicted against this scheme’s rules.'
            : `${failing.length} of ${evaluation.all.length} checks need attention before submitting.`}
        </p>
      </div>

      {!evaluation.overallReady && (
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-slate-800">Time to fix vs. time left</p>
            <button type="button" onClick={onViewPlan} className="text-xs font-medium text-blue-800 hover:text-blue-600">
              How is this calculated? →
            </button>
          </div>
          <div className="flex flex-col gap-2">
            <div>
              <div className="mb-1 flex justify-between text-xs text-slate-500">
                <span>Fix time needed</span>
                <span>{evaluation.fixDaysNeeded} days</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100">
                <div
                  className={`h-2.5 rounded-full ${overTime ? 'bg-red-400' : 'bg-blue-700'}`}
                  style={{ width: `${(evaluation.fixDaysNeeded / barMax) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-xs text-slate-500">
                <span>Days left in window</span>
                <span>{evaluation.daysLeft} days</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100">
                <div className="h-2.5 rounded-full bg-slate-400" style={{ width: `${(evaluation.daysLeft / barMax) * 100}%` }} />
              </div>
            </div>
          </div>
          <p className={`mt-2 text-xs font-medium ${overTime ? 'text-red-600' : 'text-slate-500'}`}>
            {overTime
              ? 'These fixes can happen in parallel, but even the longest one alone may not finish before the window closes — start it first.'
              : 'These fixes can happen in parallel, and there’s enough time to complete the longest one before the window closes.'}
          </p>
        </div>
      )}

      {failing.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-slate-800">Needs attention</h3>
          {failing.map((r) => (
            <RuleCard key={r.ruleId} result={r} />
          ))}
        </div>
      )}

      {passing.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold text-slate-800">Already checks out</h3>
          {passing.map((r) => (
            <div key={r.ruleId} className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
              <span className="text-emerald-500">✓</span>
              {r.title}
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
        <button type="button" onClick={onBack} className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
          ← Edit documents
        </button>
        <button
          type="button"
          onClick={() => setSubmitClicked(true)}
          className="rounded-md px-4 py-2 text-sm font-medium text-slate-500 underline decoration-dotted hover:text-slate-700"
        >
          Submit anyway
        </button>
        {submitClicked && (
          <span className="text-xs text-slate-500">
            Noted — PreCheck only predicts risk, it never blocks your submission.
          </span>
        )}
      </div>
    </div>
  );
}
