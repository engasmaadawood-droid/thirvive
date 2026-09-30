import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { EVIDENCE_HISTORY } from "../data";

const EVENT_CONFIG: Record<string, { icon: string; color: string; bg: string }> = {
  forecast_run: { icon: "📊", color: "text-[#4f46e5]", bg: "bg-[#4f46e5]/10" },
  action_created: { icon: "✏", color: "text-blue-600", bg: "bg-blue-50" },
  action_reviewed: { icon: "👁", color: "text-amber-600", bg: "bg-amber-50" },
  action_approved: { icon: "✓", color: "text-green-700", bg: "bg-green-50" },
  action_rejected: { icon: "✗", color: "text-red-600", bg: "bg-red-50" },
  outcome_recorded: { icon: "📝", color: "text-purple-700", bg: "bg-purple-50" },
  data_uploaded: { icon: "↑", color: "text-gray-700", bg: "bg-gray-100" },
  data_added: { icon: "+", color: "text-gray-700", bg: "bg-gray-100" },
  ai_connected: { icon: "🔗", color: "text-[#4f46e5]", bg: "bg-[#4f46e5]/10" },
  ai_revoked: { icon: "✕", color: "text-red-600", bg: "bg-red-50" },
};

const CONF_COLORS: Record<string, string> = {
  confirmed: "text-green-700 bg-green-50 border-green-200",
  likely: "text-amber-700 bg-amber-50 border-amber-200",
  uncertain: "text-gray-600 bg-gray-100 border-gray-300",
};

const FILTER_TYPES = [
  { key: "all", label: "All" }, { key: "forecast_run", label: "Forecasts" },
  { key: "action", label: "Actions" }, { key: "outcome_recorded", label: "Outcomes" },
  { key: "data", label: "Data" }, { key: "ai", label: "AI" },
];

export default function EvidenceHistory() {
  const [events, setEvents] = useState<any[]>(EVIDENCE_HISTORY);
  const [apiOk, setApiOk] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    api.evidence.list()
      .then((d) => { setEvents(d); setApiOk(true); })
      .catch(() => { setEvents(EVIDENCE_HISTORY); setApiOk(false); });
  }, []);

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(events, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "thirvive-evidence.json"; a.click();
  };
  const exportCSV = () => {
    const rows = events.map((e) => `"${e.id}","${e.type}","${e.description?.replace(/"/g, '""')}","${e.actor}","${e.timestamp}"`);
    const blob = new Blob(["id,type,description,actor,timestamp\n" + rows.join("\n")], { type: "text/csv" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "thirvive-evidence.csv"; a.click();
  };

  const filtered = filter === "all" ? events : events.filter((e) => {
    if (filter === "action") return e.type?.startsWith("action");
    if (filter === "data") return e.type?.startsWith("data");
    if (filter === "ai") return e.type?.startsWith("ai");
    return e.type === filter;
  });

  return (
    <div className="p-6 space-y-6">
      {!apiOk && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-[12.5px] text-amber-700 flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Showing demo data · Deploy the Supabase edge function from Make settings to enable live audit trail
        </div>
      )}

      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-1">Evidence History</div>
          <p className="text-[13.5px] text-[#6b7280] max-w-xl">Immutable audit trail of every forecast run, action decision, and data event. No entry can be deleted.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportCSV} className="text-[12.5px] font-semibold border border-gray-200 bg-white text-[#374151] px-4 py-2 rounded-xl hover:border-gray-300 flex items-center gap-2">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export CSV
          </button>
          <button onClick={exportJSON} className="text-[12.5px] font-semibold border border-gray-200 bg-white text-[#374151] px-4 py-2 rounded-xl hover:border-gray-300 flex items-center gap-2">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export JSON
          </button>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {FILTER_TYPES.map((f) => (
          <button key={f.key} onClick={() => setFilter(f.key)}
            className={`text-[12.5px] font-semibold px-3.5 py-1.5 rounded-lg border transition-colors ${filter === f.key ? "bg-[#4f46e5] text-white border-[#4f46e5]" : "bg-white text-gray-600 border-gray-200 hover:border-[#4f46e5]/40"}`}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="text-[14px] font-bold text-[#0b0b0f]">Event log</div>
          <div className="text-[12px] text-gray-400">{filtered.length} events · Append-only</div>
        </div>
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-gray-400"><p className="text-[14px] font-medium">No events match this filter</p></div>
        ) : (
          <div className="divide-y divide-gray-50">
            {filtered.map((event) => {
              const cfg = EVENT_CONFIG[event.type] ?? { icon: "•", color: "text-gray-500", bg: "bg-gray-100" };
              const isOpen = expandedId === event.id;
              return (
                <div key={event.id}>
                  <button onClick={() => setExpandedId(isOpen ? null : event.id)}
                    className="w-full flex items-center gap-4 px-6 py-4 text-left hover:bg-gray-50 transition-colors">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-[15px] ${cfg.bg}`}>{cfg.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-0.5">
                        <span className={`text-[11px] font-bold uppercase tracking-wide ${cfg.color}`}>{event.type?.replace(/_/g, " ")}</span>
                        {event.confidence && <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${CONF_COLORS[event.confidence] ?? ""}`}>{event.confidence}</span>}
                      </div>
                      <div className="text-[13.5px] font-semibold text-[#0b0b0f]">{event.description}</div>
                      <div className="text-[12px] text-gray-400 mt-0.5">{event.actor} · {event.timestamp}</div>
                    </div>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                      className={`flex-shrink-0 text-gray-300 transition-transform ${isOpen ? "rotate-90" : ""}`}><path d="M9 18l6-6-6-6"/></svg>
                  </button>
                  {isOpen && (
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                      <div className="grid md:grid-cols-3 gap-4 text-[12.5px]">
                        <div><div className="text-[10.5px] font-bold text-gray-400 uppercase tracking-wide mb-1.5">Event ID</div><code className="font-mono text-[#4f46e5]">{event.id}</code></div>
                        <div><div className="text-[10.5px] font-bold text-gray-400 uppercase tracking-wide mb-1.5">Actor</div><span className="text-[#374151] font-semibold">{event.actor}</span></div>
                        <div><div className="text-[10.5px] font-bold text-gray-400 uppercase tracking-wide mb-1.5">Record type</div><span className="text-[#374151] font-semibold capitalize">{event.recordType}</span></div>
                        <div className="md:col-span-3"><div className="text-[10.5px] font-bold text-gray-400 uppercase tracking-wide mb-1.5">Detail</div><p className="text-[13px] text-[#374151] leading-relaxed">{event.detail}</p></div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-gray-200 text-[11.5px] text-gray-400 flex items-center gap-1.5">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                        This record is append-only and cannot be modified or deleted.
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="bg-[#4f46e5]/5 border border-[#4f46e5]/15 rounded-2xl px-6 py-5">
        <div className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-wide mb-2">Audit integrity</div>
        <p className="text-[13.5px] text-[#374151] leading-relaxed">Every entry in this log is created by the system at the time of the event. No human or AI client can edit or delete these records.</p>
      </div>
    </div>
  );
}
