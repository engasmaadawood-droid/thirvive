import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { LEAKAGE_OPPORTUNITIES } from "../data";
import type { AppPage } from "../AppShell";
import AgentInsight from "../components/AgentInsight";

const TYPE_LABELS: Record<string, string> = {
  overdue_invoice: "Overdue invoice", unbilled_completed_work: "Unbilled work",
  missing_deposit: "Missing deposit", quote_follow_up: "Quote follow-up",
  repeat_customer: "Repeat customer", supplier_timing: "Supplier timing",
};
const CONF_CONFIG = {
  confirmed: { label: "Confirmed", bg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
  likely: { label: "Likely", bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700" },
  uncertain: { label: "Uncertain", bg: "bg-gray-100", border: "border-gray-300", text: "text-gray-600" },
} as const;

export default function LeakageFinder({ setPage }: { setPage: (p: AppPage) => void }) {
  const [opportunities, setOpportunities] = useState<any[]>(LEAKAGE_OPPORTUNITIES);
  const [loading, setLoading] = useState(true);
  const [apiOk, setApiOk] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(LEAKAGE_OPPORTUNITIES[0]?.id ?? null);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    api.leakage.get()
      .then((d) => { setOpportunities(d.opportunities ?? []); setExpandedId(d.opportunities?.[0]?.id ?? null); setApiOk(true); })
      .catch(() => { setOpportunities(LEAKAGE_OPPORTUNITIES); setApiOk(false); })
      .finally(() => setLoading(false));
  }, []);

  const total = opportunities.filter((l) => l.confidence !== "uncertain").reduce((s, l) => s + l.amount, 0);
  const confirmed = opportunities.filter((l) => l.confidence === "confirmed").reduce((s, l) => s + l.amount, 0);
  const filtered = filter === "all" ? opportunities : opportunities.filter((l) => l.confidence === filter || l.type === filter);

  return (
    <div className="p-6 space-y-6">
      {!apiOk && !loading && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-[12.5px] text-amber-700 flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Showing demo data · Deploy the Supabase edge function from Make settings to enable live Revenue Leakage detection
        </div>
      )}

      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-1">Recover · Revenue Leakage</div>
          <h1 className="text-[24px] font-extrabold text-[#0b0b0f]">Where is my money?</h1>
          <p className="text-[13.5px] text-[#6b7280] max-w-xl mt-1">Find customer money or billable value already owed, earned or contractually due. Detection does not create cash; real outcomes reconcile back into Cash Path.</p>
        </div>
      </div>

      <AgentInsight
        agent="Recovery Agent"
        title="Start with the clearest recoverable item that can change near-term cash"
        body="The agent is investigating evidence, customer timing and Cash Path impact. RecoveryOpportunity identity and amounts stay canonical; the agent cannot invent money owed or mark cash as recovered."
        findings={["Overdue receivables and linked invoices", "Completed work without a linked invoice", "Contractual deposits and payment evidence"]}
        primaryLabel="Prepare recovery step"
        secondaryLabel="Review evidence"
        tone="ready"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total recoverable", value: loading ? "…" : `$${total.toLocaleString()}`, sub: "Confirmed + likely", accent: true },
          { label: "Confirmed", value: loading ? "…" : `$${confirmed.toLocaleString()}`, sub: "High confidence" },
          { label: "Recoverable items", value: loading ? "…" : `${opportunities.length}`, sub: "Distinct business items" },
          { label: "Uncertain items", value: loading ? "…" : `${opportunities.filter(o => o.confidence === "uncertain").length}`, sub: "Not counted in Cash Path" },
        ].map((k) => (
          <div key={k.label} className={`rounded-2xl border px-5 py-4 ${k.accent ? "bg-[#4f46e5] border-[#4f46e5] text-white" : "bg-white border-gray-200"}`}>
            <div className={`text-[11px] font-semibold uppercase tracking-wide mb-1 ${k.accent ? "text-white/70" : "text-gray-400"}`}>{k.label}</div>
            <div className={`text-[24px] font-extrabold tracking-tight ${k.accent ? "text-white" : "text-[#0b0b0f]"}`}>{k.value}</div>
            <div className={`text-[11.5px] mt-0.5 ${k.accent ? "text-white/60" : "text-gray-400"}`}>{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {[
          { key: "all", label: "All" }, { key: "confirmed", label: "Confirmed" }, { key: "likely", label: "Likely" },
          { key: "uncertain", label: "Uncertain" }, { key: "overdue_invoice", label: "Overdue invoices" },
          { key: "unbilled_completed_work", label: "Unbilled work" }, { key: "quote_follow_up", label: "Quote follow-ups" },
        ].map((f) => (
          <button key={f.key} onClick={() => setFilter(f.key)}
            className={`text-[12.5px] font-semibold px-3.5 py-1.5 rounded-lg border transition-colors ${filter === f.key ? "bg-[#4f46e5] text-white border-[#4f46e5]" : "bg-white text-gray-600 border-gray-200 hover:border-[#4f46e5]/40"}`}>
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 py-16 text-center text-gray-400">
          <p className="text-[14px] font-medium">No recoverable items match this filter</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((opp, i) => {
            const conf = CONF_CONFIG[opp.confidence as keyof typeof CONF_CONFIG] ?? CONF_CONFIG.uncertain;
            const isOpen = expandedId === opp.id;
            return (
              <div key={opp.id} className={`bg-white rounded-2xl border transition-all ${isOpen ? "border-[#4f46e5]/40 shadow-sm" : "border-gray-200 hover:border-gray-300"}`}>
                <button onClick={() => setExpandedId(isOpen ? null : opp.id)} className="w-full flex items-center gap-4 px-6 py-4 text-left">
                  <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-[12px] font-bold text-gray-500 flex-shrink-0">{i + 1}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                      <span className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-wide">{TYPE_LABELS[opp.type] ?? opp.type}</span>
                      <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full border ${conf.bg} ${conf.border} ${conf.text}`}>{conf.label}</span>
                    </div>
                    <div className="text-[14px] font-bold text-[#0b0b0f]">{opp.customer}</div>
                    <div className="text-[12.5px] text-[#6b7280] mt-0.5">{opp.detail}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-[20px] font-extrabold text-[#0b0b0f]">${opp.amount.toLocaleString()}</div>
                    <div className="text-[11px] text-gray-400">recoverable</div>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                    className={`flex-shrink-0 text-gray-400 transition-transform ${isOpen ? "rotate-90" : ""}`}><path d="M9 18l6-6-6-6"/></svg>
                </button>
                {isOpen && (
                  <div className="border-t border-gray-100 px-6 py-5 space-y-4">
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                      <div className="text-[10.5px] font-bold text-gray-400 uppercase tracking-wide mb-2">Evidence</div>
                      <p className="text-[13px] text-[#374151] leading-relaxed">{opp.evidence}</p>
                    </div>
                    <div className="bg-[#4f46e5]/5 border border-[#4f46e5]/15 rounded-xl p-4">
                      <div className="text-[10.5px] font-bold text-[#4f46e5] uppercase tracking-wide mb-1">Cash Path impact</div>
                      <p className="text-[13px] text-[#0b0b0f] font-semibold">{opp.cashImpact}</p>
                    </div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <button onClick={() => setPage("approvals")}
                        className="text-[13px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-5 py-2.5 rounded-xl transition-colors flex items-center gap-2">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 12l2 2 4-4"/><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
                        Prepare draft action
                      </button>
                      <button className="text-[13px] font-medium border border-gray-200 text-gray-600 px-4 py-2.5 rounded-xl hover:border-gray-300 transition-colors">View source record</button>
                      {opp.confidence === "uncertain" && <span className="text-[12px] text-gray-400 italic">Not counted in Cash Path</span>}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-[13px] text-[#6b7280] leading-relaxed">
        <strong className="text-[#0b0b0f]">Detection rules only suggest.</strong> Each opportunity requires a source record, a plausible cash benefit, and your approval before any action is taken.
      </div>
    </div>
  );
}
