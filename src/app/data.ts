// ── Shared mock data used across all app pages ──────────────────────────────

export const BUSINESS = {
  name: "Nile Bakehouse",
  currency: "EGP",
  industry: "Food & Beverage",
  safetyBuffer: 8000,
  timezone: "Africa/Cairo",
};

export const CASH_PATH_30D = [
  { date: "Sep 6",  safety: 22400, expected: 22400, status: "safe" },
  { date: "Sep 10", safety: 20100, expected: 21800, status: "safe" },
  { date: "Sep 15", safety: 18700, expected: 22400, status: "safe" },
  { date: "Sep 18", safety: 17200, expected: 19500, status: "safe" },
  { date: "Sep 22", safety: 15900, expected: 18300, status: "watch" },
  { date: "Sep 28", safety: 14100, expected: 16700, status: "watch" },
  { date: "Oct 2",  safety: 12400, expected: 15200, status: "watch" },
  { date: "Oct 8",  safety: 11600, expected: 14800, status: "watch" },
  { date: "Oct 14", safety: 9800,  expected: 12600, status: "watch" },
  { date: "Oct 18", safety: 8300,  expected: 11100, status: "action" },
  { date: "Oct 22", safety: 9200,  expected: 13400, status: "watch" },
  { date: "Oct 28", safety: 11400, expected: 16200, status: "safe" },
  { date: "Nov 5",  safety: 14600, expected: 19600, status: "plan" },
];

export const LOW_POINTS = [
  {
    date: "Oct 18",
    safety: 8300,
    expected: 11100,
    status: "action" as const,
    gap: 300,
    sources: [
      { label: "Payroll", amount: -6200, due: "Oct 15", required: true },
      { label: "Rent – Unit 4B", amount: -3800, due: "Oct 20", required: true },
      { label: "Invoice #1042 – Harper Construction", amount: 2100, due: "Oct 10", confidence: "likely" },
    ],
    reason: "Payroll and rent both fall before invoice #1042 from Harper Construction is expected to clear.",
  },
];

export const RECEIVABLES = [
  { id: "REC-001", customer: "Harper Construction", amount: 2100, dueDate: "Oct 10", status: "overdue", invoiceNo: "#1042", daysOverdue: 18, confidence: "confirmed", sourceId: "INV-1042" },
  { id: "REC-002", customer: "Sunrise Builders", amount: 4750, dueDate: "Oct 22", status: "pending", invoiceNo: "#1051", daysOverdue: 0, confidence: "confirmed", sourceId: "INV-1051" },
  { id: "REC-003", customer: "Riverside Fit-out", amount: 1450, dueDate: "Oct 30", status: "unbilled", invoiceNo: null, daysOverdue: 0, confidence: "likely", sourceId: "JOB-089" },
  { id: "REC-004", customer: "Metro Apartments", amount: 6200, dueDate: "Nov 5", status: "pending", invoiceNo: "#1055", daysOverdue: 0, confidence: "likely", sourceId: "INV-1055" },
  { id: "REC-005", customer: "GreenBuild Co", amount: 770, dueDate: "Sep 28", status: "overdue", invoiceNo: "#1038", daysOverdue: 9, confidence: "confirmed", sourceId: "INV-1038" },
];

export const PAYABLES = [
  { id: "PAY-001", supplier: "PipeWorx Supply", amount: 1840, dueDate: "Sep 14", status: "due", required: true },
  { id: "PAY-002", supplier: "ATO – Payroll Tax", amount: 6200, dueDate: "Oct 15", status: "scheduled", required: true },
  { id: "PAY-003", supplier: "Unit 4B – Rent", amount: 3800, dueDate: "Oct 20", status: "scheduled", required: true },
  { id: "PAY-004", supplier: "FleetPro Vehicles", amount: 680, dueDate: "Nov 1", status: "upcoming", required: false },
  { id: "PAY-005", supplier: "ClearWork Software", amount: 149, dueDate: "Nov 12", status: "upcoming", required: false },
];

export const RECURRING_RULES = [
  { id: "RR-001", label: "Monthly rent", amount: 3800, cadence: "Monthly", nextDate: "Oct 20", type: "payable", required: true },
  { id: "RR-002", label: "Fortnightly payroll", amount: 6200, cadence: "Fortnightly", nextDate: "Oct 15", type: "payable", required: true },
  { id: "RR-003", label: "ClearWork subscription", amount: 149, cadence: "Monthly", nextDate: "Nov 12", type: "payable", required: false },
  { id: "RR-004", label: "Monthly retainer – Metro Apts", amount: 1200, cadence: "Monthly", nextDate: "Oct 1", type: "receivable", required: false },
];

export const WORK_ITEMS = [
  { id: "JOB-088", customer: "Harper Construction", stage: "invoiced", value: 2100, completedDate: "Sep 3", linkedInvoice: "#1042" },
  { id: "JOB-089", customer: "Riverside Fit-out", stage: "completed", value: 1450, completedDate: "Sep 10", linkedInvoice: null },
  { id: "JOB-090", customer: "Metro Apartments", stage: "in_progress", value: 6200, completedDate: null, linkedInvoice: null },
  { id: "JOB-091", customer: "GreenBuild Co", stage: "quoted", value: 3400, completedDate: null, linkedInvoice: null },
];

export const LEAKAGE_OPPORTUNITIES = [
  {
    id: "LK-001",
    type: "overdue_invoice",
    label: "Overdue invoice",
    customer: "Harper Construction",
    amount: 2100,
    detail: "Invoice #1042 · 18 days overdue · Due Oct 10",
    evidence: "Invoice issued Sep 12. Due date passed. No payment recorded. Source: INV-1042.",
    cashImpact: "Recovers $2,100 · moves Oct 18 Safety Path above safety buffer",
    confidence: "confirmed",
    draftType: "invoice_reminder",
    priority: 1,
  },
  {
    id: "LK-002",
    type: "unbilled_completed_work",
    label: "Unbilled completed work",
    customer: "Riverside Fit-out",
    amount: 1450,
    detail: "JOB-089 marked complete Sep 10 · No invoice linked",
    evidence: "Job completion recorded. No linked invoice ID. Source: JOB-089.",
    cashImpact: "Recovers up to $1,450 once invoiced and paid",
    confidence: "confirmed",
    draftType: "invoice_create",
    priority: 2,
  },
  {
    id: "LK-003",
    type: "missing_deposit",
    label: "Missing deposit",
    customer: "Metro Apartments",
    amount: 770,
    detail: "Project signed · 25% deposit policy · $0 deposit received",
    evidence: "Contract clause: 25% deposit before materials. Project value $3,080. Source: CONTRACT-090.",
    cashImpact: "Recovers $770 deposit before materials are purchased",
    confidence: "likely",
    draftType: "deposit_request",
    priority: 3,
  },
  {
    id: "LK-004",
    type: "quote_follow_up",
    label: "Quote without follow-up",
    customer: "GreenBuild Co",
    amount: 3400,
    detail: "Quote sent Aug 28 · 9 days idle · Not won or lost",
    evidence: "Quote #Q-091 sent. No reply recorded. Owner threshold: 7 days. Source: QUOTE-091.",
    cashImpact: "Potential $3,400 · uncertain · do not count as confirmed cash",
    confidence: "uncertain",
    draftType: "quote_followup",
    priority: 4,
  },
  {
    id: "LK-005",
    type: "overdue_invoice",
    label: "Overdue invoice",
    customer: "GreenBuild Co",
    amount: 770,
    detail: "Invoice #1038 · 9 days overdue · Due Sep 28",
    evidence: "Invoice issued Sep 2. Due date passed. No payment recorded. Source: INV-1038.",
    cashImpact: "Recovers $770 · minor Cash Path improvement",
    confidence: "confirmed",
    draftType: "invoice_reminder",
    priority: 5,
  },
];

export type ActionStatus = "draft" | "reviewed" | "approved" | "executed" | "failed" | "rejected" | "outcome_recorded";

export const APPROVAL_ACTIONS = [
  {
    id: "ACT-001",
    type: "Invoice reminder",
    leakageId: "LK-001",
    customer: "Harper Construction",
    recipient: "sarah@harperconstruction.com",
    amount: 2100,
    status: "draft" as ActionStatus,
    evidenceIds: ["INV-1042"],
    expectedEffect: "Recover $2,100 · Safety Path rises above buffer by Oct 18",
    confidence: "confirmed",
    draft: "Hi Sarah,\n\nI hope you're well. I'm following up on invoice #1042 for $2,100, which was due on October 10th and is now 18 days overdue.\n\nCould you let me know if there's anything holding up payment, or confirm a date when we can expect it?\n\nThanks very much,\nAcme Plumbing",
    createdAt: "Sep 6, 2026",
    uncertainty: "Customer may be waiting on their own payment. No guarantee of recovery.",
  },
  {
    id: "ACT-002",
    type: "Deposit request",
    leakageId: "LK-003",
    customer: "Metro Apartments",
    recipient: "accounts@metroapts.com.au",
    amount: 770,
    status: "reviewed" as ActionStatus,
    evidenceIds: ["CONTRACT-090"],
    expectedEffect: "Receive $770 deposit before materials are purchased",
    confidence: "likely",
    draft: "Hi Metro Apartments team,\n\nAs agreed in our project contract (clause 3.2: 25% deposit before materials), I'm sending through the deposit invoice for $770 for the upcoming fit-out work.\n\nPlease find the invoice attached. We're ready to begin as soon as the deposit clears.\n\nKind regards,\nAcme Plumbing",
    createdAt: "Sep 5, 2026",
    uncertainty: "Contract policy confirmed. Payment timing uncertain.",
  },
  {
    id: "ACT-003",
    type: "Invoice reminder",
    leakageId: "LK-005",
    customer: "GreenBuild Co",
    recipient: "finance@greenbuild.co",
    amount: 770,
    status: "executed" as ActionStatus,
    evidenceIds: ["INV-1038"],
    expectedEffect: "Recover $770 · minor Safety Path improvement",
    confidence: "confirmed",
    draft: "Hi GreenBuild team,\n\nQuick follow-up on invoice #1038 for $770, which was due on September 28th. Please let us know if you need any details to process payment.\n\nThanks,\nAcme Plumbing",
    createdAt: "Sep 4, 2026",
    uncertainty: "Low risk. Invoice is confirmed. Customer relationship is ongoing.",
  },
  {
    id: "ACT-004",
    type: "Quote follow-up",
    leakageId: "LK-004",
    customer: "GreenBuild Co",
    recipient: "projects@greenbuild.co",
    amount: 3400,
    status: "rejected" as ActionStatus,
    evidenceIds: ["QUOTE-091"],
    expectedEffect: "Potential $3,400 if quote is accepted — not counted in Cash Path",
    confidence: "uncertain",
    draft: "Hi GreenBuild team,\n\nFollowing up on quote #Q-091 sent on August 28th. I wanted to check in and see if you had any questions or if there's anything we can clarify before you make a decision.\n\nLooking forward to hearing from you,\nAcme Plumbing",
    createdAt: "Sep 3, 2026",
    uncertainty: "No reply for 9 days. Outcome unknown.",
  },
];

export const EVIDENCE_HISTORY = [
  { id: "EV-001", type: "forecast_run", description: "30-day Cash Path calculated", detail: "Safety Path low: $8,300 on Oct 18. Rule version v1.4.2. Data version d-20260906.", actor: "System", timestamp: "Sep 6, 2026 · 09:14", recordType: "forecast", confidence: "confirmed" },
  { id: "EV-002", type: "action_created", description: "Draft action created: Invoice reminder for Harper Construction", detail: "Evidence: INV-1042. Expected effect: +$2,100 to Safety Path.", actor: "AI (Thirvive)", timestamp: "Sep 6, 2026 · 09:15", recordType: "action", confidence: "confirmed" },
  { id: "EV-003", type: "action_reviewed", description: "ACT-001 reviewed by owner", detail: "Owner opened and viewed the draft and evidence.", actor: "Owner", timestamp: "Sep 6, 2026 · 09:32", recordType: "action", confidence: "confirmed" },
  { id: "EV-004", type: "action_created", description: "Draft action created: Deposit request for Metro Apartments", detail: "Evidence: CONTRACT-090. Clause 3.2: 25% deposit before materials.", actor: "AI (Thirvive)", timestamp: "Sep 5, 2026 · 14:02", recordType: "action", confidence: "likely" },
  { id: "EV-005", type: "action_approved", description: "ACT-003 approved by owner", detail: "Invoice reminder for GreenBuild Co approved. Payload hash: a8f3c12d.", actor: "Owner", timestamp: "Sep 4, 2026 · 16:45", recordType: "action", confidence: "confirmed" },
  { id: "EV-006", type: "action_rejected", description: "ACT-004 rejected by owner", detail: "Quote follow-up for GreenBuild Co rejected. Reason: Will call directly.", actor: "Owner", timestamp: "Sep 3, 2026 · 11:20", recordType: "action", confidence: null },
  { id: "EV-007", type: "data_uploaded", description: "CSV uploaded: invoices_aug2026.csv", detail: "48 rows imported. 3 warnings: duplicate invoice IDs excluded.", actor: "Owner", timestamp: "Sep 1, 2026 · 08:55", recordType: "data", confidence: null },
  { id: "EV-008", type: "forecast_run", description: "30-day Cash Path calculated", detail: "Safety Path low: $11,200 on Oct 14. Rule version v1.4.1.", actor: "System", timestamp: "Sep 1, 2026 · 09:00", recordType: "forecast", confidence: "confirmed" },
];

export const OUTCOMES = [
  { id: "OUT-001", actionId: "ACT-003", type: "Invoice reminder", customer: "GreenBuild Co", amount: 770, expectedDate: "Oct 5", outcome: "paid", actualDate: "Oct 3", actualAmount: 770, forecastEffect: "Safety Path updated. $770 confirmed cash.", recordedAt: "Oct 3, 2026", recordedBy: "Owner" },
];

export const AI_CONNECTIONS = [
  { id: "AI-001", name: "Claude (Personal)", provider: "Anthropic", connectedAt: "Sep 1, 2026", scopes: ["cash:read", "leakage:read", "drafts:create"], status: "active", lastUsed: "Sep 6, 2026 · 09:32" },
];
