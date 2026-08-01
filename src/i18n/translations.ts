export type Lang = 'en' | 'hi';

type Vars = Record<string, string | number>;

const dict = {
  skipToMain: { en: 'Skip to main content', hi: 'मुख्य सामग्री पर जाएँ' },
  langToggleLabel: { en: 'Switch to Hindi', hi: 'अंग्रेज़ी में बदलें' },
  textSize: { en: 'Text size', hi: 'फ़ॉन्ट आकार' },
  decreaseTextSize: { en: 'Decrease text size', hi: 'फ़ॉन्ट आकार घटाएँ' },
  resetTextSize: { en: 'Reset text size', hi: 'फ़ॉन्ट आकार रीसेट करें' },
  increaseTextSize: { en: 'Increase text size', hi: 'फ़ॉन्ट आकार बढ़ाएँ' },
  prototype: { en: 'PROTOTYPE', hi: 'प्रोटोटाइप' },
  appTitle: { en: 'PreCheck', hi: 'प्रीचेक' },
  appSubtitle: {
    en: 'Document-consistency risk prediction · National Scholarship Portal (Post-Matric)',
    hi: 'दस्तावेज़-संगति जोखिम पूर्वानुमान · राष्ट्रीय छात्रवृत्ति पोर्टल (पोस्ट-मैट्रिक)',
  },
  asOn: { en: 'As on {{date}}', hi: '{{date}} तक' },

  tabReview: { en: 'Review documents', hi: 'दस्तावेज़ जांचें' },
  tabVerdict: { en: 'Verdict', hi: 'निर्णय' },
  tabRule: { en: 'Rule detail', hi: 'नियम विवरण' },
  tabPlan: { en: 'Document plan', hi: 'दस्तावेज़ योजना' },

  footerDisclaimerPre: {
    en: 'PreCheck is an independent hackathon prototype. It is',
    hi: 'प्रीचेक एक स्वतंत्र हैकाथॉन प्रोटोटाइप है। यह',
  },
  footerDisclaimerNot: { en: 'not', hi: 'नहीं' },
  footerDisclaimerPost: {
    en: 'an official Government of India service and is not affiliated with the Department of School Education & Literacy or the National Scholarship Portal.',
    hi: 'भारत सरकार की आधिकारिक सेवा है और न ही यह स्कूल शिक्षा एवं साक्षरता विभाग या राष्ट्रीय छात्रवृत्ति पोर्टल से संबद्ध है।',
  },
  footerSchemeRef: {
    en: 'Scheme rules reference: guideline_2026 · Reference date used throughout: {{date}}',
    hi: 'योजना नियम संदर्भ: guideline_2026 · पूरे में उपयोग की गई संदर्भ तिथि: {{date}}',
  },

  // Review screen
  reviewTitle: { en: 'Review extracted fields', hi: 'निकाले गए फ़ील्ड जांचें' },
  reviewDesc: {
    en: 'These values stand in for what document extraction would have produced. Edit any field — the verdict on the next screen recomputes live from the rule engine, nothing here is scripted.',
    hi: 'ये मान उसी का प्रतिनिधित्व करते हैं जो दस्तावेज़ निष्कर्षण से प्राप्त होता। किसी भी फ़ील्ड को संपादित करें — अगली स्क्रीन पर निर्णय नियम इंजन से लाइव पुनर्गणना होता है, यहां कुछ भी स्क्रिप्टेड नहीं है।',
  },
  docAadhaar: { en: 'Aadhaar', hi: 'आधार' },
  docMarksheet: { en: 'Marksheet', hi: 'मार्कशीट' },
  docBankPassbook: { en: 'Bank passbook', hi: 'बैंक पासबुक' },
  docIncomeCertificate: { en: 'Income certificate', hi: 'आय प्रमाण पत्र' },
  fieldName: { en: 'Name', hi: 'नाम' },
  fieldDob: { en: 'Date of birth', hi: 'जन्म तिथि' },
  fieldAcademicYear: { en: 'Academic year', hi: 'शैक्षणिक वर्ष' },
  fieldAccountHolderName: { en: 'Account holder name', hi: 'खाताधारक का नाम' },
  fieldIfsc: { en: 'IFSC code', hi: 'IFSC कोड' },
  fieldAnnualIncome: { en: 'Annual income (₹)', hi: 'वार्षिक आय (₹)' },
  fieldIssueDate: { en: 'Issue date', hi: 'जारी करने की तिथि' },
  seeVerdict: { en: 'See verdict →', hi: 'निर्णय देखें →' },

  // Verdict screen
  checkingDocuments: {
    en: 'Checking documents against scheme rules…',
    hi: 'योजना नियमों के विरुद्ध दस्तावेज़ जांचे जा रहे हैं…',
  },
  predictedReadiness: { en: 'Predicted readiness', hi: 'अनुमानित तैयारी' },
  readinessScoreLabel: { en: 'Readiness score', hi: 'तैयारी स्कोर' },
  scoreBadge: { en: '{{score}}/100', hi: '{{score}}/100' },
  readyToSubmit: { en: 'Ready to submit', hi: 'जमा करने के लिए तैयार' },
  notReadyYet: { en: 'Not ready yet', hi: 'अभी तैयार नहीं' },
  noInconsistencies: {
    en: 'No document inconsistencies were predicted against this scheme’s rules.',
    hi: 'इस योजना के नियमों के विरुद्ध कोई दस्तावेज़ असंगति अनुमानित नहीं हुई।',
  },
  checksNeedAttention: {
    en: '{{failing}} of {{total}} checks need attention before submitting.',
    hi: 'जमा करने से पहले {{total}} में से {{failing}} जांचों पर ध्यान देने की आवश्यकता है।',
  },
  timeToFixVsLeft: { en: 'Time to fix vs. time left', hi: 'ठीक करने का समय बनाम शेष समय' },
  howCalculated: { en: 'How is this calculated? →', hi: 'यह कैसे गणना की जाती है? →' },
  fixTimeNeeded: { en: 'Fix time needed', hi: 'सुधार हेतु आवश्यक समय' },
  daysLeftInWindow: { en: 'Days left in window', hi: 'विंडो में शेष दिन' },
  daysSuffix: { en: '{{n}} days', hi: '{{n}} दिन' },
  overTimeWarning: {
    en: 'These fixes can happen in parallel, but even the longest one alone may not finish before the window closes — start it first.',
    hi: 'ये सुधार समानांतर में हो सकते हैं, लेकिन सबसे लंबा सुधार अकेले विंडो बंद होने से पहले पूरा नहीं हो सकता — इसे पहले शुरू करें।',
  },
  inTimeNote: {
    en: 'These fixes can happen in parallel, and there’s enough time to complete the longest one before the window closes.',
    hi: 'ये सुधार समानांतर में हो सकते हैं, और विंडो बंद होने से पहले सबसे लंबे सुधार को पूरा करने के लिए पर्याप्त समय है।',
  },
  needsAttention: { en: 'Needs attention', hi: 'ध्यान देने योग्य' },
  alreadyChecksOut: { en: 'Already checks out', hi: 'पहले से सही पाया गया' },
  editDocuments: { en: '← Edit documents', hi: '← दस्तावेज़ संपादित करें' },
  submitAnyway: { en: 'Submit anyway', hi: 'फिर भी जमा करें' },
  submitNoted: {
    en: 'Noted — PreCheck only predicts risk, it never blocks your submission.',
    hi: 'नोट किया गया — प्रीचेक केवल जोखिम का अनुमान लगाता है, यह आपके सबमिशन को कभी नहीं रोकता।',
  },
  samePersonQ: { en: 'Same person?', hi: 'क्या एक ही व्यक्ति है?' },
  exactMatchVerifier: { en: 'Exact-match verifier', hi: 'सटीक-मिलान सत्यापनकर्ता' },
  suggestedFix: { en: 'Suggested fix: ', hi: 'सुझाया गया सुधार: ' },

  // Rule detail screen
  ruleConfigTitle: { en: 'Rule config — {{title}}', hi: 'नियम कॉन्फ़िग — {{title}}' },
  ruleConfigDesc: {
    en: 'Rules are versioned config, not scattered if-statements. This is the exact object the engine evaluated against the income certificate.',
    hi: 'नियम संस्करणबद्ध कॉन्फ़िग हैं, न कि बिखरे हुए if-statements। यह वही ऑब्जेक्ट है जिसका इंजन ने आय प्रमाण पत्र के विरुद्ध मूल्यांकन किया।',
  },
  version2Live: { en: 'Version 2 is live', hi: 'संस्करण 2 लाइव है' },
  version1Live: { en: 'Version 1 is live', hi: 'संस्करण 1 लाइव है' },
  simulatingUpdate: {
    en: 'Simulating a guideline update that tightened the income ceiling. Re-evaluate below.',
    hi: 'एक दिशानिर्देश अपडेट का अनुकरण जिसने आय सीमा को कड़ा किया। नीचे पुनः मूल्यांकन करें।',
  },
  clickToSimulate: {
    en: 'Click to simulate the scheme authority publishing a new, lower income ceiling.',
    hi: 'योजना प्राधिकरण द्वारा नई, कम आय सीमा प्रकाशित करने का अनुकरण करने के लिए क्लिक करें।',
  },
  resetToV1: { en: 'Reset to v1', hi: 'v1 पर रीसेट करें' },
  simulateRuleUpdate: { en: 'Simulate rule update', hi: 'नियम अपडेट का अनुकरण करें' },
  liveVerdict: { en: 'Live verdict for this rule', hi: 'इस नियम के लिए लाइव निर्णय' },

  // Document plan screen
  documentPlanTitle: { en: 'Document plan', hi: 'दस्तावेज़ योजना' },
  documentPlanDesc: {
    en: "What's already held and what's still needed to clear the two failing checks — and how long that actually takes on the calendar.",
    hi: 'क्या पहले से मौजूद है और दो असफल जांचों को दूर करने के लिए अभी क्या आवश्यक है — और कैलेंडर पर वास्तव में इसमें कितना समय लगता है।',
  },
  alreadyHeld: { en: 'Already held', hi: 'पहले से उपलब्ध' },
  neededDays: { en: 'Needed · {{n}} days', hi: 'आवश्यक · {{n}} दिन' },
  criticalPathTitle: { en: 'Critical path, not sum', hi: 'महत्वपूर्ण पथ, योग नहीं' },
  totalEffortLine: {
    en: "{{sum}} = {{total}} days of total effort — but {{label}} and the other fix don't depend on each other, so they can happen in parallel.",
    hi: '{{sum}} = कुल प्रयास के {{total}} दिन — लेकिन {{label}} और दूसरा सुधार एक-दूसरे पर निर्भर नहीं हैं, इसलिए वे समानांतर में हो सकते हैं।',
  },
  longestPath: { en: 'Longest path: ', hi: 'सबसे लंबा पथ: ' },
  longestPathDetail: { en: 'max({{list}}) = {{n}} days', hi: 'max({{list}}) = {{n}} दिन' },
  parallelNote: {
    en: ' (documents can be fixed in parallel, not sequentially).',
    hi: ' (दस्तावेज़ों को समानांतर में ठीक किया जा सकता है, क्रमिक रूप से नहीं)।',
  },
  allHeld: {
    en: 'All documents are already held — no fixes needed, 0 days.',
    hi: 'सभी दस्तावेज़ पहले से उपलब्ध हैं — किसी सुधार की आवश्यकता नहीं, 0 दिन।',
  },
  sameFigureNote: {
    en: 'This {{n}}-day figure is the same number shown as "Fix time needed" on the Verdict screen — both read from the same rule config, so they can\'t drift apart.',
    hi: 'यह {{n}}-दिन का आंकड़ा वही संख्या है जो निर्णय स्क्रीन पर "सुधार हेतु आवश्यक समय" के रूप में दिखाई गई है — दोनों एक ही नियम कॉन्फ़िग से पढ़े जाते हैं, इसलिए वे अलग नहीं हो सकते।',
  },
  planPassbookLabel: { en: 'Updated passbook', hi: 'अद्यतन पासबुक' },
  planCertificateLabel: { en: 'New income certificate', hi: 'नया आय प्रमाण पत्र' },

  // Rule titles (used as translation keys stored on rule config, resolved via t())
  'rule.name_consistency.title': {
    en: 'Name consistency across documents',
    hi: 'दस्तावेज़ों में नाम की संगति',
  },
  'rule.certificate_validity.title': {
    en: 'Income certificate validity window',
    hi: 'आय प्रमाण पत्र वैधता अवधि',
  },
  'rule.income_ceiling.title': {
    en: 'Family income vs category ceiling',
    hi: 'पारिवारिक आय बनाम श्रेणी सीमा',
  },

  // Rule engine — name consistency
  nameMismatchMsg: {
    en: '{{sourceA}} shows "{{valueA}}" but {{sourceB}} shows "{{valueB}}".',
    hi: '{{sourceA}} में "{{valueA}}" दिखता है लेकिन {{sourceB}} में "{{valueB}}" दिखता है।',
  },
  nameMatchMsg: { en: 'Names match exactly across all documents.', hi: 'सभी दस्तावेज़ों में नाम बिल्कुल मेल खाते हैं।' },
  fixNoActionNeeded: { en: 'No action needed.', hi: 'कोई कार्रवाई आवश्यक नहीं।' },
  nameFixSuggestion: {
    en: 'Update the shorter/initialed name so it matches the Aadhaar name exactly, or keep a signed name-affidavit ready in case the verifier asks for one.',
    hi: 'छोटे/आद्याक्षर वाले नाम को अपडेट करें ताकि यह आधार नाम से बिल्कुल मेल खाए, या यदि सत्यापनकर्ता मांगे तो एक हस्ताक्षरित नाम-शपथपत्र तैयार रखें।',
  },
  samePersonPassLabel: { en: 'Likely the same person', hi: 'संभवतः एक ही व्यक्ति' },
  samePersonFailLabel: { en: 'Identity unclear', hi: 'पहचान स्पष्ट नहीं' },
  samePersonPassDetail: {
    en: 'Once case, honorifics, and initials are normalized, these names look like the same person.',
    hi: 'केस, सम्मानसूचक शब्द और आद्याक्षरों को सामान्य करने पर, ये नाम एक ही व्यक्ति के लगते हैं।',
  },
  samePersonFailDetail: {
    en: 'Even under a lenient check, these names do not look like variants of the same person.',
    hi: 'शिथिल जांच के तहत भी, ये नाम एक ही व्यक्ति के प्रकार नहीं लगते।',
  },
  exactMatchPassLabel: { en: 'Verifier will accept', hi: 'सत्यापनकर्ता स्वीकार करेगा' },
  exactMatchFailLabel: { en: 'Verifier will likely flag', hi: 'सत्यापनकर्ता संभवतः फ़्लैग करेगा' },
  exactMatchPassDetail: {
    en: 'Strings are identical after trimming whitespace, so a strict exact-match verifier will accept them.',
    hi: 'व्हाइटस्पेस हटाने के बाद स्ट्रिंग समान हैं, इसलिए एक सख्त सटीक-मिलान सत्यापनकर्ता उन्हें स्वीकार करेगा।',
  },
  exactMatchFailDetail: {
    en: 'Strings differ character-for-character, so a strict exact-match verifier is unlikely to accept this pairing automatically — that pulls the match score down below.',
    hi: 'स्ट्रिंग अक्षर-दर-अक्षर भिन्न हैं, इसलिए एक सख्त सटीक-मिलान सत्यापनकर्ता इस जोड़ी को स्वतः स्वीकार करने की संभावना कम है — इससे नीचे मिलान स्कोर घट जाता है।',
  },

  // Rule engine — certificate validity
  certValidPassMsg: {
    en: 'Income certificate is {{months}} month(s) old, within the required {{recency}}-month window.',
    hi: 'आय प्रमाण पत्र {{months}} महीने पुराना है, जो आवश्यक {{recency}}-महीने की अवधि के भीतर है।',
  },
  certValidFailMsg: {
    en: 'Income certificate is {{months}} month(s) old — this scheme requires one issued within the last {{recency}} months.',
    hi: 'आय प्रमाण पत्र {{months}} महीने पुराना है — इस योजना के लिए पिछले {{recency}} महीनों के भीतर जारी प्रमाण पत्र आवश्यक है।',
  },
  certFixSuggestion: {
    en: 'Apply for a fresh income certificate from your local revenue office (Tahsildar / e-Sevai) dated within the last 12 months.',
    hi: 'अपने स्थानीय राजस्व कार्यालय (तहसीलदार / ई-सेवाई) से पिछले 12 महीनों के भीतर की तिथि वाला नया आय प्रमाण पत्र प्राप्त करें।',
  },

  // Rule engine — income ceiling
  incomePassMsg: {
    en: 'Annual family income {{income}} is within the {{ceiling}} ceiling for this category.',
    hi: 'वार्षिक पारिवारिक आय {{income}} इस श्रेणी के लिए {{ceiling}} सीमा के भीतर है।',
  },
  incomeFailMsg: {
    en: 'Annual family income {{income}} exceeds the {{ceiling}} ceiling for this category.',
    hi: 'वार्षिक पारिवारिक आय {{income}} इस श्रेणी के लिए {{ceiling}} सीमा से अधिक है।',
  },
  incomeFixSuggestion: {
    en: 'Double-check the income certificate reflects the correct head-of-family income, or confirm whether a different category ceiling applies to you.',
    hi: 'सुनिश्चित करें कि आय प्रमाण पत्र में परिवार के मुखिया की सही आय दर्शाई गई है, या पुष्टि करें कि क्या आप पर कोई अलग श्रेणी सीमा लागू होती है।',
  },
} as const satisfies Record<string, Record<Lang, string>>;

export type TranslationKey = keyof typeof dict;

export function translate(lang: Lang, key: TranslationKey, vars?: Vars): string {
  const template: string = dict[key]?.[lang] ?? dict[key]?.en ?? key;
  if (!vars) return template;
  return Object.entries(vars).reduce(
    (str, [name, value]) => str.replaceAll(`{{${name}}}`, String(value)),
    template,
  );
}
