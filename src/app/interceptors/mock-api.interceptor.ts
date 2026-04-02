import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, delay } from 'rxjs';
import { Account, Transaction, Policy, Claim, MonthlyData } from '../models/finance.models';

// ── Mock Data Store ──────────────────────────────────────────────────

const accounts: Account[] = [
  {
    id: 'acc-001', name: 'Main Checking', type: 'checking',
    balance: 12450.80, currency: 'EUR', iban: 'IT60X0542811101000000123456',
    lastActivity: new Date('2026-03-30'), status: 'active'
  },
  {
    id: 'acc-002', name: 'Savings Plan', type: 'savings',
    balance: 34200.00, currency: 'EUR', iban: 'IT60X0542811101000000789012',
    lastActivity: new Date('2026-03-28'), status: 'active'
  },
  {
    id: 'acc-003', name: 'Investment Portfolio', type: 'investment',
    balance: 78650.45, currency: 'EUR', iban: 'IT60X0542811101000000345678',
    lastActivity: new Date('2026-03-25'), status: 'active'
  },
  {
    id: 'acc-004', name: 'Credit Card', type: 'credit',
    balance: -1890.30, currency: 'EUR', iban: 'IT60X0542811101000000901234',
    lastActivity: new Date('2026-04-01'), status: 'active'
  }
];

const transactions: Transaction[] = [
  { id: 'tx-001', accountId: 'acc-001', date: new Date('2026-04-01'), description: 'Salary Deposit', amount: 3200, type: 'credit', category: 'Income', status: 'completed', counterparty: 'TechCorp S.r.l.' },
  { id: 'tx-002', accountId: 'acc-001', date: new Date('2026-04-01'), description: 'Rent Payment', amount: 850, type: 'debit', category: 'Housing', status: 'completed', counterparty: 'Immobiliare Roma' },
  { id: 'tx-003', accountId: 'acc-004', date: new Date('2026-03-31'), description: 'Grocery Store', amount: 67.50, type: 'debit', category: 'Food', status: 'completed', counterparty: 'Conad Superstore' },
  { id: 'tx-004', accountId: 'acc-001', date: new Date('2026-03-30'), description: 'Electric Bill', amount: 125.40, type: 'debit', category: 'Utilities', status: 'completed', counterparty: 'Enel Energia' },
  { id: 'tx-005', accountId: 'acc-002', date: new Date('2026-03-28'), description: 'Savings Transfer', amount: 500, type: 'credit', category: 'Transfer', status: 'completed', counterparty: 'Self Transfer' },
  { id: 'tx-006', accountId: 'acc-001', date: new Date('2026-03-27'), description: 'Freelance Payment', amount: 1500, type: 'credit', category: 'Income', status: 'completed', counterparty: 'GameStudio Milano' },
  { id: 'tx-007', accountId: 'acc-004', date: new Date('2026-03-26'), description: 'Restaurant', amount: 45.00, type: 'debit', category: 'Food', status: 'completed', counterparty: 'Trattoria da Mario' },
  { id: 'tx-008', accountId: 'acc-001', date: new Date('2026-03-25'), description: 'Insurance Premium', amount: 180.00, type: 'debit', category: 'Insurance', status: 'completed', counterparty: 'Generali Italia' },
  { id: 'tx-009', accountId: 'acc-001', date: new Date('2026-03-24'), description: 'ATM Withdrawal', amount: 200, type: 'debit', category: 'Cash', status: 'completed', counterparty: 'ATM Naples Centro' },
  { id: 'tx-010', accountId: 'acc-003', date: new Date('2026-03-23'), description: 'Dividend Payment', amount: 342.15, type: 'credit', category: 'Investment', status: 'completed', counterparty: 'Borsa Italiana ETF' },
  { id: 'tx-011', accountId: 'acc-001', date: new Date('2026-03-22'), description: 'Internet Service', amount: 29.99, type: 'debit', category: 'Utilities', status: 'pending', counterparty: 'TIM S.p.A.' },
  { id: 'tx-012', accountId: 'acc-004', date: new Date('2026-03-21'), description: 'Online Shopping', amount: 129.99, type: 'debit', category: 'Shopping', status: 'completed', counterparty: 'Amazon.it' },
  { id: 'tx-013', accountId: 'acc-001', date: new Date('2026-03-20'), description: 'Gym Membership', amount: 49.90, type: 'debit', category: 'Health', status: 'completed', counterparty: 'FitActive Napoli' },
  { id: 'tx-014', accountId: 'acc-001', date: new Date('2026-03-19'), description: 'Gas Station', amount: 55.00, type: 'debit', category: 'Transport', status: 'completed', counterparty: 'ENI Station' },
  { id: 'tx-015', accountId: 'acc-002', date: new Date('2026-03-18'), description: 'Interest Payment', amount: 28.50, type: 'credit', category: 'Interest', status: 'completed', counterparty: 'Bank Interest' },
];

const policies: Policy[] = [
  {
    id: 'pol-001', type: 'auto', name: 'Auto Insurance - Fiat 500',
    policyNumber: 'AUT-2025-00847', premium: 85, premiumFrequency: 'monthly',
    coverageAmount: 50000, startDate: new Date('2025-06-01'),
    endDate: new Date('2026-06-01'), status: 'active', beneficiary: 'Giuseppe Monfregola'
  },
  {
    id: 'pol-002', type: 'health', name: 'Health Premium Plan',
    policyNumber: 'HLT-2025-01234', premium: 120, premiumFrequency: 'monthly',
    coverageAmount: 200000, startDate: new Date('2025-01-01'),
    endDate: new Date('2026-01-01'), status: 'active', beneficiary: 'Giuseppe Monfregola'
  },
  {
    id: 'pol-003', type: 'home', name: 'Home Contents Insurance',
    policyNumber: 'HOM-2024-05678', premium: 450, premiumFrequency: 'annually',
    coverageAmount: 100000, startDate: new Date('2024-09-15'),
    endDate: new Date('2025-09-15'), status: 'expired', beneficiary: 'Giuseppe Monfregola'
  },
  {
    id: 'pol-004', type: 'life', name: 'Term Life Insurance',
    policyNumber: 'LIF-2025-09012', premium: 200, premiumFrequency: 'quarterly',
    coverageAmount: 500000, startDate: new Date('2025-03-01'),
    endDate: new Date('2055-03-01'), status: 'active', beneficiary: 'Family'
  },
  {
    id: 'pol-005', type: 'travel', name: 'Annual Travel Cover',
    policyNumber: 'TRV-2026-00123', premium: 180, premiumFrequency: 'annually',
    coverageAmount: 30000, startDate: new Date('2026-01-01'),
    endDate: new Date('2027-01-01'), status: 'active', beneficiary: 'Giuseppe Monfregola'
  }
];

const claims: Claim[] = [
  {
    id: 'clm-001', policyId: 'pol-001', policyType: 'auto',
    claimNumber: 'CLM-2026-00342', dateSubmitted: new Date('2026-02-15'),
    amount: 2300, status: 'approved', description: 'Minor fender bender in parking lot',
    documents: ['police_report.pdf', 'photos.zip', 'repair_estimate.pdf']
  },
  {
    id: 'clm-002', policyId: 'pol-002', policyType: 'health',
    claimNumber: 'CLM-2026-00567', dateSubmitted: new Date('2026-03-10'),
    amount: 450, status: 'under_review', description: 'Dental procedure - wisdom tooth extraction',
    documents: ['dental_invoice.pdf', 'doctor_referral.pdf']
  },
  {
    id: 'clm-003', policyId: 'pol-002', policyType: 'health',
    claimNumber: 'CLM-2026-00210', dateSubmitted: new Date('2026-01-20'),
    dateResolved: new Date('2026-02-05'),
    amount: 180, status: 'paid', description: 'Annual eye examination and new prescription glasses',
    documents: ['eye_exam_receipt.pdf']
  },
  {
    id: 'clm-004', policyId: 'pol-003', policyType: 'home',
    claimNumber: 'CLM-2025-04521', dateSubmitted: new Date('2025-08-12'),
    dateResolved: new Date('2025-09-01'),
    amount: 1200, status: 'rejected', description: 'Water damage to living room carpet',
    documents: ['damage_photos.zip', 'plumber_report.pdf']
  }
];

const monthlyData: MonthlyData[] = [
  { month: 'Oct', income: 3200, expenses: 2100 },
  { month: 'Nov', income: 3700, expenses: 2400 },
  { month: 'Dec', income: 4200, expenses: 3100 },
  { month: 'Jan', income: 3200, expenses: 1950 },
  { month: 'Feb', income: 3500, expenses: 2200 },
  { month: 'Mar', income: 4700, expenses: 2800 },
];

// ── Route Handlers ───────────────────────────────────────────────────

function respond<T>(body: T, delayMs = 200) {
  return of(new HttpResponse({ status: 200, body })).pipe(delay(delayMs));
}

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  const url = req.url;

  // Only intercept /api/* requests
  if (!url.startsWith('/api/')) {
    return next(req);
  }

  const path = url.replace('/api/', '');

  // ── GET /api/accounts ──
  if (req.method === 'GET' && path === 'accounts') {
    return respond(accounts, 300);
  }

  // ── GET /api/accounts/:id ──
  if (req.method === 'GET' && path.startsWith('accounts/')) {
    const id = path.split('/')[1];
    const account = accounts.find(a => a.id === id);
    return account
      ? respond(account)
      : of(new HttpResponse({ status: 404, body: { error: 'Account not found' } }));
  }

  // ── GET /api/accounts/balance/total ──
  if (req.method === 'GET' && path === 'accounts/balance/total') {
    const total = accounts
      .filter(a => a.status === 'active')
      .reduce((sum, a) => sum + a.balance, 0);
    return respond({ total });
  }

  // ── GET /api/transactions?accountId=...&limit=... ──
  if (req.method === 'GET' && path === 'transactions') {
    const accountId = req.params.get('accountId');
    const limit = req.params.get('limit');
    let result = accountId
      ? transactions.filter(t => t.accountId === accountId)
      : [...transactions];
    result.sort((a, b) => b.date.getTime() - a.date.getTime());
    if (limit) {
      result = result.slice(0, parseInt(limit, 10));
    }
    return respond(result, 300);
  }

  // ── GET /api/policies ──
  if (req.method === 'GET' && path === 'policies') {
    return respond(policies, 300);
  }

  // ── GET /api/claims ──
  if (req.method === 'GET' && path === 'claims') {
    return respond(claims, 300);
  }

  // ── GET /api/analytics/monthly ──
  if (req.method === 'GET' && path === 'analytics/monthly') {
    return respond(monthlyData);
  }

  // ── POST /api/transfers ──
  if (req.method === 'POST' && path === 'transfers') {
    const transfer = req.body as any;
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      accountId: transfer.fromAccountId,
      date: transfer.scheduledDate ? new Date(transfer.scheduledDate) : new Date(),
      description: transfer.description,
      amount: transfer.amount,
      type: 'debit',
      category: 'Transfer',
      status: 'pending',
      counterparty: transfer.beneficiaryName
    };
    transactions.unshift(newTx);

    const account = accounts.find(a => a.id === transfer.fromAccountId);
    if (account) {
      account.balance -= transfer.amount;
      account.lastActivity = new Date();
    }

    return respond({ success: true, transactionId: newTx.id }, 800);
  }

  // ── POST /api/claims ──
  if (req.method === 'POST' && path === 'claims') {
    const claimData = req.body as any;
    const newClaim: Claim = {
      ...claimData,
      id: `clm-${Date.now()}`,
      claimNumber: `CLM-2026-${String(Math.floor(Math.random() * 99999)).padStart(5, '0')}`,
      dateSubmitted: new Date(),
      status: 'submitted',
      documents: []
    };
    claims.unshift(newClaim);
    return respond(newClaim, 600);
  }

  // Unmatched /api/* route
  return of(new HttpResponse({ status: 404, body: { error: `Unknown API route: ${path}` } }));
};
