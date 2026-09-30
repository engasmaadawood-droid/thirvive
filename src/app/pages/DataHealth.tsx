import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import AgentInsight from "../components/AgentInsight";

const MOCK_HEALTH = {
  overall: "Usable",
  confirmed: [
    { label: "Accounting data", detail: "Updated today", icon: "accounting" },
    { label: "Payment source", detail: "Updated 2 hours ago", icon: "payment" },
    { label: "Current cash", detail: "Updated today", icon: "cash" },
  ],
  attention: [
    { label: "Supplier bill data is 21 days old", action: "Reconnect", impact: "Could affect Cash Now and Cash Ahead treatment" },
    { label: "No payroll dates entered for next month", action: "Add payroll", impact: "Could affect the rolling 13-week Cash Now path" },
    { label: "Two invoices have no expected payment date", action: "Fix invoices", impact: "Shown as uncertain in Expected Path" },
  ],
  sources: [
    { name: "Accounting · Manual entry", status: "confirmed", freshness: "Today", records: 12 },
    { name: "Receivables", status: "confirmed", freshness: "Today", records: 8 },
    { name: "Payables", status: "confirmed", freshness: "Today", records: 5 },
    { name: "Recurring rules", status: "likely", freshness: "3 days ago", records: 4 },
    { name: "Work items", status: "stale", freshness: "21 days ago", records: 3 },
    { name: "Payment processor", status: "missing", freshness: "—", records: 0 },
  ],
};

const STATUS_CONFIG: Record<string, { label: string; cls: string }> = {
  confirmed: { label: "Confirmed", cls: "text-green-700 bg-green-50 border-green-200" },
  likely:    { label: "Likely",    cls: "text-amber-700 bg-amber-50 border-amber-200" },
  stale:     { label: "Stale",     cls: "text-orange-700 bg-orange-50 border-orange-200" },
  missing:   { label: "Missing",   cls: "text-red-600 bg-red-50 border-red-200" },
  uncertain: { label: "Uncertain", cls: "text-gray-600 bg-gray-100 border-gray-300" },
};

const DEFINITIONS = [
  { status: "Confirmed", meaning: "Source is recent and supported by connected or approved evidence." },
  { status: "Likely", meaning: "Reasonable information exists but timing or value is not fully confirmed." },
  { status: "Uncertain", meaning: "Owner-entered assumption or incomplete evidence." },
  { status: "Stale", meaning: "Source has not refreshed within the selected freshness period." },
  { status: "Missing", meaning: "Thirvive needs this information to make a safer forecast." },
];

export default function DataHealth() {
  const [apiOk, setApiOk] = useState(false);
  const [data] = useState(MOCK_HEALTH);

  useEffect(() => {
    api.evidence.list()
      .then(() => setApiOk(true))
      .catch(() => setApiOk(false));
  }, []);

  const overallColor = data.overall === "Usable" ? "text-green-700" : data.overall === "Needs attention" ? "text-amber-700" : "text-red-600";

  return (
    <div className="p-6 space-y-6">
      {!apiOk && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-[12.5px] text-amber-700 flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Showing demo data · Deploy the Supabase edge function from Make settings to enable live health tracking
        </div>
      )}

      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-1">Data Health</div>
          <p className="text-[13.5px] text-[#6b7280] max-w-xl">Impact-first view of whether Cash Path is usable, which facts are current or weak, and which data issues could materially change the calculation. There is no universal percentage health score.</p>
        </div>
        <div className={`text-[28px] font-extrabold tracking-tight ${overallColor}`}>
          {data.overall}
        </div>
      </div>

      <AgentInsight
        agent="Data Health Agent"
        title="Fix the data issue with the highest forecast impact first"
        body="The agent can investigate missing, stale, duplicate and conflicting data and propose a fix. It cannot silently resolve a material conflict or overwrite owner-confirmed facts."
        findings={["Current source freshness", "Affected Cash Path horizon", "Conflicts and duplicate candidates"]}
        primaryLabel="Investigate top finding"
        secondaryLabel="See impact"
        tone="attention"
      />

      {/* Confirmed */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
          <span className="text-[14px] font-bold text-[#0b0b0f]">Confirmed</span>
        </div>
        <div className="divide-y divide-gray-50">
          {data.confirmed.map((item) => (
            <div key={item.label} className="flex items-center gap-4 px-6 py-4">
              <div className="w-9 h-9 rounded-xl bg-green-50 border border-green-200 flex items-center justify-center flex-shrink-0">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
              </div>
              <div className="flex-1">
                <div className="text-[13.5px] font-semibold text-[#0b0b0f]">{item.label}</div>
                <div className="text-[12px] text-gray-400">{item.detail}</div>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full border text-green-700 bg-green-50 border-green-200">Confirmed</span>
            </div>
          ))}
        </div>
      </div>

      {/* Needs attention */}
      <div className="bg-white rounded-2xl border border-amber-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-amber-100 flex items-center gap-2">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <span className="text-[14px] font-bold text-[#0b0b0f]">Needs attention</span>
        </div>
        <div className="divide-y divide-amber-50">
          {data.attention.map((item) => (
            <div key={item.label} className="flex items-start gap-4 px-6 py-4">
              <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-amber-600 font-bold text-[14px]">!</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13.5px] font-semibold text-[#0b0b0f] mb-0.5">{item.label}</div>
                <div className="text-[12px] text-[#6b7280]">{item.impact}</div>
              </div>
              <button className="text-[12.5px] font-bold border border-[#4f46e5]/30 text-[#4f46e5] px-3.5 py-2 rounded-lg hover:bg-[#4f46e5]/5 flex-shrink-0">
                {item.action}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Source table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="text-[14px] font-bold text-[#0b0b0f]">Data sources</div>
          <div className="text-[12px] text-gray-400 mt-0.5">Sources contributing to Cash Path, recovery and evidence. A healthy connection does not mean every record is current.</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                {["Source", "Status", "Last refreshed", "Records"].map((h) => (
                  <th key={h} className="text-left px-6 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data.sources.map((s) => {
                const cfg = STATUS_CONFIG[s.status] ?? STATUS_CONFIG.uncertain;
                return (
                  <tr key={s.name} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-[13.5px] font-semibold text-[#0b0b0f]">{s.name}</td>
                    <td className="px-6 py-4">
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${cfg.cls}`}>{cfg.label}</span>
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#6b7280]">{s.freshness}</td>
                    <td className="px-6 py-4 text-[13px] font-semibold text-[#0b0b0f]">{s.records > 0 ? s.records : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Status definitions */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="text-[14px] font-bold text-[#0b0b0f] mb-4">Status definitions</div>
        <div className="space-y-3">
          {DEFINITIONS.map((d) => {
            const cfg = STATUS_CONFIG[d.status.toLowerCase()] ?? STATUS_CONFIG.uncertain;
            return (
              <div key={d.status} className="flex items-start gap-3">
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border flex-shrink-0 mt-0.5 ${cfg.cls}`}>{d.status}</span>
                <p className="text-[13px] text-[#6b7280] leading-relaxed">{d.meaning}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
