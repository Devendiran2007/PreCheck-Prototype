export interface DocumentFields {
  aadhaar: {
    name: string;
    dob: string;
  };
  marksheet: {
    name: string;
    dob: string;
    academicYear: string;
  };
  bankPassbook: {
    accountHolderName: string;
    ifsc: string;
  };
  incomeCertificate: {
    annualIncome: number;
    issueDate: string;
  };
}

/**
 * Deliberately seeded to trigger two failures for the demo:
 * 1. Bank passbook name is initialed ("Devendiran K") vs the full Aadhaar/marksheet name.
 * 2. Income certificate is issued well over 12 months before the fixed reference date.
 */
export const initialDocuments: DocumentFields = {
  aadhaar: {
    name: 'Devendiran Kathir',
    dob: '2006-03-14',
  },
  marksheet: {
    name: 'Devendiran Kathir',
    dob: '2006-03-14',
    academicYear: '2025-2026',
  },
  bankPassbook: {
    accountHolderName: 'Devendiran K',
    ifsc: 'SBIN0001234',
  },
  incomeCertificate: {
    annualIncome: 250000,
    issueDate: '2025-05-10',
  },
};
