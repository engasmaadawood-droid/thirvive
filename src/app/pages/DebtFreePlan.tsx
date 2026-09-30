import { useState } from "react";
import type { AppPage } from "../AppShell";
import AgentInsight from "../components/AgentInsight";

const ACTIONS = [
  { n: 1, title: "Collect Café Nile invoice", type: "overdue_invoice", value: 25000, currency: "EGP", confidence: "confirmed", timing: "3–10 days", id: "ACT-001" },
  { n: 2, title: "Request deposits for three confirmed bookings", type: "missing_deposit", value: 16000, currency: "EGP", confidence: "likely", timing: "1–5 days", id: "ACT-002" },
  { n: 3, title: "Invoice completed wholesale delivery", type: "unbilled_work", value: 14000, currency: "EGP", confidence: "confirmed", timing: "Immediately", id: "ACT-003" },
  { n: 4, title: "Follow up on Horizon Café quote", type: "quote_follow_up", value: 12000, currency: "EGP", confidence: "likely", timing: "7–14 days", id: "ACT-004" },
  { n: 5, title: "Move packaging payment to 15 October", type: "supplier_timing", value: 7000, currency: "EGP", confidence: "uncertain", timing: "Cash timing benefit", id: "ACT-005" },
];

const PRIORITY_STEPS = [
  "Recover money already earned.",
  "Invoice completed work.",
  "Ask for deposits where appropriate.",
  "Follow up on quotes and missed leads.",
  "Improve payment timing with suppliers.",
  "Reduce or pause non-essential spending.",
  "Use pre-orders, buyer, or distributor partnerships.",
  "Only after the remaining gap is clear: prepare a non-debt opportunity profile.",
];

const CONF_CONFIG: Record<string, string> = {
  confirmed: "text-green-700 bg-green-50 border-green-200",
  likely: "text-amber-700 bg-amber-50 border-amber-200",
  uncertain: "text-gray-600 bg-gray-100 border-gray-300",
};

const TYPE_LABELS: Record<string, string> = {
  overdue_invoice: "Overdue invoice",
  missing_deposit: "Missing deposit",
  unbilled_work: "Unbilled work",
  quote_follow_up: "Quote follow-up",
  supplier_timing: "Supplier timing",
};

export default function DebtFreePlan({ setPage }: { setPage: (p: AppPage) => void }) {
  const [reviewed, setReviewed] = useState<string[]>([]);

  const totalReduced = ACTIONS.filter((a) => a.confidence !== "uncertain").reduce((s, a) => s + a.value, 0);
  const reviewedAmount = ACTIONS.filter((a) => reviewed.includes(a.id)).reduce((s, a) => s + a.value, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-1">Recover · Plan</div>
        <h1 className="text-[24px] font-extrabold text-[#0b0b0f]">Cash Protection / Recovery Plan</h1>
        <p className="text-[13.5px] text-[#6b7280] max-w-xl mt-1">A versioned, prioritized operating plan that combines recovery and protection actions against the current planning baseline. Plan items are not Actions until you explicitly prepare them.</p>
      </div>

      <AgentInsight
        agent="Recovery / Protection Agent"
        title="Recovery first, then protection where the remaining gap still matters"
        body="The agent can compare plan options, dependencies and conditional impact, but it cannot silently add excluded PlanItems or turn financing into recovered revenue."
        findings={["Current Plan version and owner-confirmed subset", "Recovery impact before protection trade-offs", "Dependencies and remaining gap"]}
        primaryLabel="Review prioritized set"
        secondaryLabel="Ask why this order"
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { label: "Estimated pressure reduced", value: `${totalReduced.toLocaleString()} EGP`, accent: true },
          { label: "Actions available", value: `${ACTIONS.length}`, sub: "Ranked by cash impact" },
          { label: "Reviewed so far", value: `${reviewedAmount.toLocaleString()} EGP`, sub: `${reviewed.length} of ${ACTIONS.length} actions` },
        ].map((k) => (
          <div key={k.label} className={`rounded-2xl border px-5 py-4 ${k.accent ? "bg-[#4f46e5] border-[#4f46e5]" : "bg-white border-gray-200"}`}>
            <div className={`text-[11px] font-semibold uppercase tracking-wide mb-1 ${k.accent ? "text-white/70" : "text-gray-400"}`}>{k.label}</div>
            <div className={`text-[24px] font-extrabold tracking-tight ${k.accent ? "text-white" : "text-[#0b0b0f]"}`}>{k.value}</div>
            {k.sub && <div className={`text-[11.5px] mt-0.5 ${k.accent ? "text-white/60" : "text-gray-400"}`}>{k.sub}</div>}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="text-[14px] font-bold text-[#0b0b0f]">Recommended plan items</div>
          <div className="text-[12px] text-gray-400 mt-0.5">In priority order · recovery and protection</div>
        </div>
        <div className="divide-y divide-gray-50">
          {ACTIONS.map((action) => {
            const done = reviewed.includes(action.id);
            return (
              <div key={action.id} className={`flex items-start gap-4 px-6 py-5 transition-colors ${done ? "bg-green-50/40" : ""}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0 mt-0.5 ${done ? "bg-green-500 text-white" : "bg-gray-100 text-gray-500"}`}>
                  {done ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg> : action.n}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-wide">{TYPE_LABELS[action.type]}</span>
                    <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full border ${CONF_CONFIG[action.confidence]}`}>{action.confidence}</span>
                  </div>
                  <div className="text-[14px] font-bold text-[#0b0b0f] mb-1">{action.title}</div>
                  <div className="text-[12.5px] text-gray-400">Expected cash timing: {action.timing}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-[18px] font-extrabold text-[#0b0b0f]">{action.value.toLocaleString()} {action.currency}</div>
                  <div className="text-[11px] text-gray-400 mb-2">potential value</div>
                  <button onClick={() => setPage("approvals")}
                    className="text-[12px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-4 py-2 rounded-lg transition-colors">
                    Review action
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="text-[14px] font-bold text-[#0b0b0f] mb-4">Planning principles</div>
        <div className="space-y-3">
          {PRIORITY_STEPS.map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#4f46e5]/10 flex items-center justify-center text-[11px] font-bold text-[#4f46e5] flex-shrink-0 mt-0.5">{i + 1}</div>
              <p className="text-[13.5px] text-[#374151] leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 pt-5 border-t border-gray-100">
          <p className="text-[12.5px] text-[#6b7280] leading-relaxed">
            <strong className="text-[#0b0b0f]">Plan impact is conditional until outcomes occur.</strong> Funding or capital can be modeled separately, but it is never counted as recovered revenue and does not silently rewrite the operating Cash Path.
          </p>
        </div>
      </div>
    </div>
  );
}
