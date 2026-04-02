export interface Account {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'investment' | 'credit';
  balance: number;
  currency: string;
  iban: string;
  lastActivity: Date;
  status: 'active' | 'frozen' | 'closed';
}

export interface Transaction {
  id: string;
  accountId: string;
  date: Date;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  category: string;
  status: 'completed' | 'pending' | 'failed';
  counterparty: string;
}

export interface Policy {
  id: string;
  type: 'life' | 'health' | 'auto' | 'home' | 'travel';
  name: string;
  policyNumber: string;
  premium: number;
  premiumFrequency: 'monthly' | 'quarterly' | 'annually';
  coverageAmount: number;
  startDate: Date;
  endDate: Date;
  status: 'active' | 'expired' | 'pending' | 'cancelled';
  beneficiary: string;
}

export interface Claim {
  id: string;
  policyId: string;
  policyType: Policy['type'];
  claimNumber: string;
  dateSubmitted: Date;
  dateResolved?: Date;
  amount: number;
  status: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'paid';
  description: string;
  documents: string[];
}

export interface Transfer {
  fromAccountId: string;
  toIban: string;
  beneficiaryName: string;
  amount: number;
  currency: string;
  description: string;
  scheduledDate?: Date;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  role: string;
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
}
