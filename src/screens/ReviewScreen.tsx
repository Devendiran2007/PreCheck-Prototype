import type { ReactNode } from 'react';
import type { DocumentFields } from '../data/documents';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  documents: DocumentFields;
  onChange: (documents: DocumentFields) => void;
  onContinue: () => void;
}

interface FieldSpec {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'date' | 'number';
}

function Field({ field }: { field: FieldSpec }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-medium text-slate-500">{field.label}</span>
      <input
        type={field.type ?? 'text'}
        value={field.value}
        onChange={(e) => field.onChange(e.target.value)}
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 focus:outline-none"
      />
    </label>
  );
}

function DocCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-slate-800">{title}</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{children}</div>
    </section>
  );
}

export function ReviewScreen({ documents, onChange, onContinue }: Props) {
  const { t } = useLanguage();
  const update = <K extends keyof DocumentFields>(
    doc: K,
    field: keyof DocumentFields[K],
    value: string,
  ) => {
    onChange({
      ...documents,
      [doc]: {
        ...documents[doc],
        [field]: field === 'annualIncome' ? Number(value) : value,
      },
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">{t('reviewTitle')}</h2>
        <p className="mt-1 text-sm text-slate-500">{t('reviewDesc')}</p>
      </div>

      <DocCard title={t('docAadhaar')}>
        <Field field={{ label: t('fieldName'), value: documents.aadhaar.name, onChange: (v) => update('aadhaar', 'name', v) }} />
        <Field
          field={{
            label: t('fieldDob'),
            value: documents.aadhaar.dob,
            onChange: (v) => update('aadhaar', 'dob', v),
            type: 'date',
          }}
        />
      </DocCard>

      <DocCard title={t('docMarksheet')}>
        <Field field={{ label: t('fieldName'), value: documents.marksheet.name, onChange: (v) => update('marksheet', 'name', v) }} />
        <Field
          field={{
            label: t('fieldDob'),
            value: documents.marksheet.dob,
            onChange: (v) => update('marksheet', 'dob', v),
            type: 'date',
          }}
        />
        <Field
          field={{
            label: t('fieldAcademicYear'),
            value: documents.marksheet.academicYear,
            onChange: (v) => update('marksheet', 'academicYear', v),
          }}
        />
      </DocCard>

      <DocCard title={t('docBankPassbook')}>
        <Field
          field={{
            label: t('fieldAccountHolderName'),
            value: documents.bankPassbook.accountHolderName,
            onChange: (v) => update('bankPassbook', 'accountHolderName', v),
          }}
        />
        <Field
          field={{ label: t('fieldIfsc'), value: documents.bankPassbook.ifsc, onChange: (v) => update('bankPassbook', 'ifsc', v) }}
        />
      </DocCard>

      <DocCard title={t('docIncomeCertificate')}>
        <Field
          field={{
            label: t('fieldAnnualIncome'),
            value: String(documents.incomeCertificate.annualIncome),
            onChange: (v) => update('incomeCertificate', 'annualIncome', v),
            type: 'number',
          }}
        />
        <Field
          field={{
            label: t('fieldIssueDate'),
            value: documents.incomeCertificate.issueDate,
            onChange: (v) => update('incomeCertificate', 'issueDate', v),
            type: 'date',
          }}
        />
      </DocCard>

      <button
        type="button"
        onClick={onContinue}
        className="mt-2 self-start rounded-md bg-blue-900 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
      >
        {t('seeVerdict')}
      </button>
    </div>
  );
}
