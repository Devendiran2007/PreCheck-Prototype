import type { ReactNode } from 'react';
import type { DocumentFields } from '../data/documents';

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
        <h2 className="text-lg font-semibold text-slate-900">Review extracted fields</h2>
        <p className="mt-1 text-sm text-slate-500">
          These values stand in for what document extraction would have produced. Edit any field — the verdict
          on the next screen recomputes live from the rule engine, nothing here is scripted.
        </p>
      </div>

      <DocCard title="Aadhaar">
        <Field field={{ label: 'Name', value: documents.aadhaar.name, onChange: (v) => update('aadhaar', 'name', v) }} />
        <Field
          field={{
            label: 'Date of birth',
            value: documents.aadhaar.dob,
            onChange: (v) => update('aadhaar', 'dob', v),
            type: 'date',
          }}
        />
      </DocCard>

      <DocCard title="Marksheet">
        <Field field={{ label: 'Name', value: documents.marksheet.name, onChange: (v) => update('marksheet', 'name', v) }} />
        <Field
          field={{
            label: 'Date of birth',
            value: documents.marksheet.dob,
            onChange: (v) => update('marksheet', 'dob', v),
            type: 'date',
          }}
        />
        <Field
          field={{
            label: 'Academic year',
            value: documents.marksheet.academicYear,
            onChange: (v) => update('marksheet', 'academicYear', v),
          }}
        />
      </DocCard>

      <DocCard title="Bank passbook">
        <Field
          field={{
            label: 'Account holder name',
            value: documents.bankPassbook.accountHolderName,
            onChange: (v) => update('bankPassbook', 'accountHolderName', v),
          }}
        />
        <Field
          field={{ label: 'IFSC code', value: documents.bankPassbook.ifsc, onChange: (v) => update('bankPassbook', 'ifsc', v) }}
        />
      </DocCard>

      <DocCard title="Income certificate">
        <Field
          field={{
            label: 'Annual income (₹)',
            value: String(documents.incomeCertificate.annualIncome),
            onChange: (v) => update('incomeCertificate', 'annualIncome', v),
            type: 'number',
          }}
        />
        <Field
          field={{
            label: 'Issue date',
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
        See verdict →
      </button>

      {/* Future item: toggle field labels between English and Tamil. */}
    </div>
  );
}
