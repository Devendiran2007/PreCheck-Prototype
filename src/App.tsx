import { useEffect, useMemo, useRef, useState } from 'react';
import { initialDocuments, type DocumentFields } from './data/documents';
import { incomeCeilingRuleDefault, incomeCeilingRuleUpdated, REFERENCE_DATE, type IncomeCeilingRule } from './rules/config';
import { evaluateAll } from './rules/engine';
import { ReviewScreen } from './screens/ReviewScreen';
import { VerdictScreen } from './screens/VerdictScreen';
import { RuleDetailScreen } from './screens/RuleDetailScreen';
import { DocumentPlanScreen } from './screens/DocumentPlanScreen';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import type { TranslationKey } from './i18n/translations';

type Screen = 'review' | 'verdict' | 'rule' | 'plan';

const TAB_KEYS: { id: Screen; labelKey: TranslationKey }[] = [
  { id: 'review', labelKey: 'tabReview' },
  { id: 'verdict', labelKey: 'tabVerdict' },
  { id: 'rule', labelKey: 'tabRule' },
  { id: 'plan', labelKey: 'tabPlan' },
];

const FONT_SCALE_MIN = 0.875;
const FONT_SCALE_MAX = 1.15;
const FONT_SCALE_STEP = 0.075;

function formatReferenceDate(lang: 'en' | 'hi') {
  return new Date(REFERENCE_DATE).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function AppContent() {
  const { lang, setLang, t } = useLanguage();
  const [screen, setScreen] = useState<Screen>('review');
  const [documents, setDocuments] = useState<DocumentFields>(initialDocuments);
  const [incomeRule, setIncomeRule] = useState<IncomeCeilingRule>(incomeCeilingRuleDefault);

  const referenceDateLabel = useMemo(() => formatReferenceDate(lang), [lang]);
  const evaluation = useMemo(() => evaluateAll(documents, incomeRule, t), [documents, incomeRule, t]);

  // Purely cosmetic: simulate a beat of processing whenever the verdict screen is shown,
  // so re-checking feels like real work rather than an instant lookup. The evaluation
  // above is already computed — this only delays when it's revealed.
  const [isChecking, setIsChecking] = useState(false);
  const checkTimeout = useRef<number | null>(null);

  useEffect(() => {
    if (screen !== 'verdict') return;
    setIsChecking(true);
    checkTimeout.current = window.setTimeout(() => setIsChecking(false), 1100);
    return () => {
      if (checkTimeout.current !== null) window.clearTimeout(checkTimeout.current);
    };
  }, [screen, documents, incomeRule]);

  const toggleIncomeRule = () => {
    setIncomeRule((current) =>
      current.version === incomeCeilingRuleDefault.version ? incomeCeilingRuleUpdated : incomeCeilingRuleDefault,
    );
  };

  // Text-size control, like the accessibility toolbars on real government portals —
  // scales the document root so every rem-based size across the app follows it.
  const [fontScale, setFontScale] = useState(1);
  useEffect(() => {
    document.documentElement.style.fontSize = `${fontScale * 100}%`;
    return () => {
      document.documentElement.style.fontSize = '';
    };
  }, [fontScale]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-blue-900 focus:shadow-lg"
      >
        {t('skipToMain')}
      </a>

      <div className="flex h-1.5 w-full">
        <div className="flex-1 bg-[#FF9933]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>

      <div className="border-b border-blue-950/40 bg-slate-900 text-slate-300">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded px-1.5 py-0.5 ${lang === 'en' ? 'bg-slate-700 text-white' : 'hover:bg-slate-700'}`}
            >
              English
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setLang('hi')}
              aria-pressed={lang === 'hi'}
              aria-label={t('langToggleLabel')}
              className={`rounded px-1.5 py-0.5 ${lang === 'hi' ? 'bg-slate-700 text-white' : 'hover:bg-slate-700'}`}
            >
              हिन्दी
            </button>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">{t('textSize')}</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setFontScale((s) => Math.max(FONT_SCALE_MIN, +(s - FONT_SCALE_STEP).toFixed(3)))}
                className="rounded border border-slate-600 px-1.5 py-0.5 hover:bg-slate-700"
                aria-label={t('decreaseTextSize')}
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontScale(1)}
                className="rounded border border-slate-600 px-1.5 py-0.5 hover:bg-slate-700"
                aria-label={t('resetTextSize')}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setFontScale((s) => Math.min(FONT_SCALE_MAX, +(s + FONT_SCALE_STEP).toFixed(3)))}
                className="rounded border border-slate-600 px-1.5 py-0.5 hover:bg-slate-700"
                aria-label={t('increaseTextSize')}
              >
                A+
              </button>
            </div>
            <span className="rounded-sm bg-amber-500 px-1.5 py-0.5 font-semibold text-blue-950">{t('prototype')}</span>
          </div>
        </div>
      </div>

      <header className="border-b-4 border-amber-500 bg-blue-900 text-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-3 px-4 py-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-blue-950">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#fbbf24" strokeWidth={2}>
              <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" strokeLinejoin="round" />
              <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="flex-1">
            <h1 className="text-lg font-bold tracking-tight sm:text-xl">PreCheck</h1>
            <p className="text-xs text-blue-100 sm:text-sm">
              Document-consistency risk prediction · National Scholarship Portal (Post-Matric)
            </p>
          </div>
          <div className="rounded border border-blue-700 bg-blue-800 px-2.5 py-1 text-xs text-blue-100">
            As on {referenceDateLabel}
          </div>
        </div>
      </header>

      <nav className="sticky top-0 z-10 border-b border-blue-950 bg-blue-800 shadow-sm">
        <div className="mx-auto flex max-w-4xl gap-1 overflow-x-auto px-2">
          {TABS.map((tab, i) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScreen(tab.id)}
              className={`flex shrink-0 items-center gap-2 border-b-[3px] px-3 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                screen === tab.id
                  ? 'border-amber-400 bg-blue-900 text-white'
                  : 'border-transparent text-blue-100 hover:bg-blue-700/60'
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                  screen === tab.id ? 'bg-amber-400 text-blue-950' : 'bg-blue-700 text-blue-100'
                }`}
              >
                {i + 1}
              </span>
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <main id="main-content" className="mx-auto max-w-4xl px-4 py-6">
        {screen === 'review' && (
          <ReviewScreen documents={documents} onChange={setDocuments} onContinue={() => setScreen('verdict')} />
        )}
        {screen === 'verdict' && (
          <VerdictScreen
            evaluation={evaluation}
            isChecking={isChecking}
            onBack={() => setScreen('review')}
            onViewPlan={() => setScreen('plan')}
          />
        )}
        {screen === 'rule' && (
          <RuleDetailScreen
            rule={incomeRule}
            incomeResult={evaluation.income}
            isUpdated={incomeRule.version !== incomeCeilingRuleDefault.version}
            onSimulate={toggleIncomeRule}
          />
        )}
        {screen === 'plan' && (
          <DocumentPlanScreen evaluation={evaluation} onViewVerdict={() => setScreen('verdict')} />
        )}
      </main>

      <footer className="mt-8 border-t-4 border-amber-500 bg-blue-950 text-blue-200">
        <div className="mx-auto max-w-4xl px-4 py-5 text-xs leading-relaxed">
          <p>
            PreCheck is an independent hackathon prototype. It is <span className="font-semibold text-blue-100">not</span> an
            official Government of India service and is not affiliated with the Department of School Education &amp;
            Literacy or the National Scholarship Portal.
          </p>
          <p className="mt-2 text-blue-400">Scheme rules reference: guideline_2026 · Reference date used throughout: {referenceDateLabel}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
