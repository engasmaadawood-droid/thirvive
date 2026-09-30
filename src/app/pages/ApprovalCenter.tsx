import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { APPROVAL_ACTIONS } from "../data";
import AgentInsight from "../components/AgentInsight";

type ActionStatus = "draft" | "reviewed" | "approved" | "executed" | "failed" | "rejected" | "outcome_recorded";

const STATUS_CONFIG: Record<ActionStatus, { label: string; bg: string; border: string; text: string }> = {
  draft: { label: "Draft", bg: "bg-gray-100", border: "border-gray-300", text: "text-gray-600" },
  reviewed: { label: "Reviewed", bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-600" },
  approved: { label: "Approved", bg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
  executed: { label: "Executed", bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
  failed: { label: "Failed", bg: "bg-red-50", border: "border-red-200", text: "text-red-600" },
  rejected: { label: "Rejected", bg: "bg-red-50", border: "border-red-200", text: "text-red-600" },
  outcome_recorded: { label: "Outcome recorded", bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
};

const VALID: Record<ActionStatus, ActionStatus[]> = {
  draft: ["reviewed", "rejected"], reviewed: ["approved", "rejected"],
  approved: ["executed", "failed"], executed: ["outcome_recorded"], failed: [], rejected: [], outcome_recorded: [],
};

export default function ApprovalCenter() {
  const [actions, setActions] = useState<any[]>(APPROVAL_ACTIONS);
  const [apiOk, setApiOk] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(APPROVAL_ACTIONS[0]?.id ?? null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.actions.list()
      .then((data) => { setActions(data); setActiveId(data[0]?.id ?? null); setApiOk(true); })
      .catch(() => { setActions(APPROVAL_ACTIONS as any[]); setApiOk(false); });
  }, []);

  const transition = async (id: string, newStatus: ActionStatus) => {
    setSaving(true);
    try {
      if (apiOk) {
        const updated = await api.actions.update(id, { status: newStatus });
        setActions((prev) => prev.map((a) => a.id === id ? { ...a, ...updated } : a));
      } else {
        setActions((prev) => prev.map((a) => a.id === id ? { ...a, status: newStatus } : a));
      }
    } catch (e: any) {
      setActions((prev) => prev.map((a) => a.id === id ? { ...a, status: newStatus } : a));
    } finally { setSaving(false); }
  };

  const saveDraft = async (id: string) => {
    setSaving(true);
    try {
      if (apiOk) {
        const updated = await api.actions.update(id, { draft: editText });
        setActions((prev) => prev.map((a) => a.id === id ? { ...a, ...updated } : a));
      } else {
        setActions((prev) => prev.map((a) => a.id === id ? { ...a, draft: editText } : a));
      }
      setEditingId(null);
    } finally { setSaving(false); }
  };

  const filtered = filterStatus === "all" ? actions : actions.filter((a) => a.status === filterStatus);
  const counts = actions.reduce((acc, a) => { acc[a.status] = (acc[a.status] ?? 0) + 1; return acc; }, {} as Record<string, number>);
  const activeAction = actions.find((a) => a.id === activeId);

  return (
    <div className="p-6">
      {!apiOk && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-[12.5px] text-amber-700 flex items-center gap-2 mb-5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Showing demo data · Approve, edit, or reject — nothing is sent automatically. Deploy edge function to persist.
        </div>
      )}

      <div className="mb-5">
        <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-1">Actions</div>
        <h1 className="text-[24px] font-extrabold text-[#0b0b0f]">Prepare → approve → execute → outcome</h1>
        <p className="text-[13.5px] text-[#6b7280] mt-1 max-w-2xl">Drafting, approval, external execution and business outcome are separate states. Approval authorizes one exact Action revision; it does not send anything by itself.</p>
      </div>

      <AgentInsight
        agent="Action Agent"
        title="I can prepare the exact draft and tool choice, but I cannot approve myself"
        body="The Action Agent can use permitted evidence and approved tools to prepare work. Every consequential execution rechecks the exact revision, current permission, capability authorization and target state."
        findings={["Exact Action revision and recipient", "Permitted evidence used in the draft", "Current execution capability and approval state"]}
        primaryLabel="Review prepared action"
        secondaryLabel="Review evidence"
      />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 my-6">
        {[
          { label: "Awaiting review", value: (counts.draft ?? 0) + (counts.reviewed ?? 0), color: "text-[#4f46e5]" },
          { label: "Approved", value: counts.approved ?? 0, color: "text-green-600" },
          { label: "Executed", value: counts.executed ?? 0, color: "text-purple-600" },
          { label: "Rejected / failed", value: (counts.rejected ?? 0) + (counts.failed ?? 0), color: "text-red-500" },
          { label: "Outcomes recorded", value: counts.outcome_recorded ?? 0, color: "text-[#0b0b0f]" },
        ].map((k) => (
          <div key={k.label} className="bg-white rounded-2xl border border-gray-200 px-5 py-4">
            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">{k.label}</div>
            <div className={`text-[28px] font-extrabold tracking-tight ${k.color}`}>{k.value}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-6">
        <div className="w-80 flex-shrink-0 space-y-3">
          <div className="flex gap-2 flex-wrap">
            {(["all", "draft", "reviewed", "approved", "executed", "rejected"] as const).map((s) => (
              <button key={s} onClick={() => setFilterStatus(s)}
                className={`text-[11.5px] font-semibold px-3 py-1.5 rounded-lg border capitalize transition-colors ${filterStatus === s ? "bg-[#4f46e5] text-white border-[#4f46e5]" : "bg-white text-gray-600 border-gray-200 hover:border-[#4f46e5]/40"}`}>
                {s === "all" ? "All" : STATUS_CONFIG[s]?.label}{s !== "all" && counts[s] ? ` (${counts[s]})` : ""}
              </button>
            ))}
          </div>
          {filtered.map((a) => {
            const st = STATUS_CONFIG[a.status as ActionStatus] ?? STATUS_CONFIG.draft;
            const isActive = a.id === activeId;
            return (
              <button key={a.id} onClick={() => setActiveId(a.id)}
                className={`w-full text-left rounded-2xl border p-4 transition-all ${isActive ? "border-[#4f46e5]/50 shadow-sm bg-[#4f46e5]/5" : "border-gray-200 bg-white hover:border-gray-300"}`}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="text-[12.5px] font-bold text-[#0b0b0f]">{a.type}</div>
                  <span className={`text-[10.5px] font-bold px-2 py-0.5 rounded-full border flex-shrink-0 ${st.bg} ${st.border} ${st.text}`}>{st.label}</span>
                </div>
                <div className="text-[12px] text-[#6b7280]">{a.customer}</div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[11px] text-gray-400">{a.createdAt?.slice?.(0, 10) ?? a.createdAt}</span>
                  <span className="text-[14px] font-extrabold text-[#0b0b0f]">${a.amount?.toLocaleString()}</span>
                </div>
              </button>
            );
          })}
        </div>

        {activeAction ? (
          <div className="flex-1 min-w-0 space-y-5">
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
                <div>
                  <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-1">{activeAction.type} · {activeAction.id}</div>
                  <h2 className="text-[20px] font-bold text-[#0b0b0f]">{activeAction.customer}</h2>
                  <div className="text-[13px] text-gray-400 mt-0.5">{activeAction.recipient}</div>
                </div>
                <div className="text-right">
                  <div className="text-[28px] font-extrabold text-[#0b0b0f]">${activeAction.amount?.toLocaleString()}</div>
                  <div className="text-[12px] text-gray-400">expected recovery</div>
                  <span className={`inline-block mt-1 text-[11px] font-bold px-2.5 py-1 rounded-full border ${STATUS_CONFIG[activeAction.status as ActionStatus]?.bg} ${STATUS_CONFIG[activeAction.status as ActionStatus]?.border} ${STATUS_CONFIG[activeAction.status as ActionStatus]?.text}`}>
                    {STATUS_CONFIG[activeAction.status as ActionStatus]?.label}
                  </span>
                </div>
              </div>
              <div className="bg-[#4f46e5]/5 border border-[#4f46e5]/15 rounded-xl p-4 mb-4">
                <div className="text-[10.5px] font-bold text-[#4f46e5] uppercase tracking-wide mb-1">Expected cash effect</div>
                <p className="text-[13px] font-semibold text-[#0b0b0f]">{activeAction.expectedEffect}</p>
                <p className="text-[12px] text-gray-400 mt-1 italic">{activeAction.uncertainty}</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                <div className="text-[10.5px] font-bold text-gray-400 uppercase tracking-wide mb-2">Evidence IDs</div>
                <div className="flex gap-2 flex-wrap">
                  {activeAction.evidenceIds?.map((id: string) => (
                    <span key={id} className="text-[12px] font-mono font-semibold text-[#4f46e5] bg-[#4f46e5]/10 px-3 py-1 rounded-lg">{id}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Draft message</div>
                {(activeAction.status === "draft" || activeAction.status === "reviewed") && (
                  <button onClick={() => { setEditingId(activeAction.id); setEditText(activeAction.draft); }}
                    className="text-[12.5px] font-semibold text-[#4f46e5] hover:text-[#4338ca] flex items-center gap-1.5">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    Edit
                  </button>
                )}
              </div>
              {editingId === activeAction.id ? (
                <>
                  <textarea value={editText} onChange={(e) => setEditText(e.target.value)}
                    className="w-full min-h-[180px] text-[13.5px] text-[#0b0b0f] leading-relaxed bg-gray-50 border border-gray-200 rounded-xl p-4 font-sans focus:outline-none focus:border-[#4f46e5] resize-none" />
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => saveDraft(activeAction.id)} disabled={saving}
                      className="text-[13px] font-bold bg-[#4f46e5] disabled:opacity-50 text-white px-4 py-2 rounded-lg">{saving ? "Saving…" : "Save version"}</button>
                    <button onClick={() => setEditingId(null)} className="text-[13px] font-medium border border-gray-200 text-gray-600 px-4 py-2 rounded-lg">Cancel</button>
                  </div>
                  <p className="text-[11.5px] text-gray-400 mt-2">Editing creates a new version and requires a new approval.</p>
                </>
              ) : (
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                  <p className="text-[13.5px] text-[#0b0b0f] leading-relaxed whitespace-pre-wrap">{activeAction.draft}</p>
                </div>
              )}
            </div>

            {VALID[activeAction.status as ActionStatus]?.length > 0 && (activeAction.status === "draft" || activeAction.status === "reviewed") && (
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-4">Your decision</div>
                <p className="text-[13px] text-[#6b7280] mb-5">A recommendation is not a command. You remain the decision maker.</p>
                <div className="flex gap-3 flex-wrap">
                  <button onClick={() => transition(activeAction.id, activeAction.status === "draft" ? "reviewed" : "approved")} disabled={saving}
                    className="text-[13.5px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] disabled:opacity-50 text-white px-6 py-3 rounded-xl transition-colors flex items-center gap-2">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
                    {activeAction.status === "draft" ? "Mark ready for approval" : "Approve exact action"}
                  </button>
                  <button onClick={() => { setEditingId(activeAction.id); setEditText(activeAction.draft); }}
                    className="text-[13.5px] font-semibold border border-gray-200 text-[#374151] px-5 py-3 rounded-xl hover:border-gray-300">Edit draft</button>
                  <button onClick={() => transition(activeAction.id, "rejected")} disabled={saving}
                    className="text-[13.5px] font-semibold border border-red-200 text-red-500 px-5 py-3 rounded-xl hover:bg-red-50">Reject</button>
                </div>
              </div>
            )}

            {activeAction.status === "approved" && (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">✓</div>
                <div className="flex-1">
                  <div className="text-[14px] font-bold text-green-800 mb-1">Approved · execution has not happened</div>
                  <p className="text-[13px] text-green-700">Approval is bound to this exact draft/recipient/capability. Revalidate immediately before the external side effect.</p>
                  <div className="flex gap-2 mt-3"><button onClick={() => transition(activeAction.id, "executed")} disabled={saving} className="text-[13px] font-bold bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg">Execute approved action</button><button onClick={() => transition(activeAction.id, "failed")} disabled={saving} className="text-[13px] font-semibold border border-red-200 text-red-600 px-4 py-2 rounded-lg">Simulate failure</button></div>
                </div>
              </div>
            )}

            {activeAction.status === "executed" && (
              <div className="bg-purple-50 border border-purple-200 rounded-2xl p-5">
                <div className="text-[14px] font-bold text-purple-800 mb-1">Executed · business outcome still unknown</div>
                <p className="text-[13px] text-purple-700">The external action completed. This does not mean the customer paid or the business issue was resolved.</p>
                <button onClick={() => transition(activeAction.id, "outcome_recorded")} disabled={saving} className="mt-3 text-[13px] font-bold bg-[#4f46e5] text-white px-4 py-2 rounded-lg">Record actual outcome</button>
              </div>
            )}

            {activeAction.status === "rejected" && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-5">
                <div className="text-[14px] font-bold text-red-700 mb-1">Rejected</div>
                <p className="text-[13px] text-red-600">This action has been removed from the plan.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-white rounded-2xl border border-gray-200">
            <div className="text-center text-gray-400 py-20">
              <svg className="w-10 h-10 mx-auto mb-4 opacity-30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 12l2 2 4-4"/><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
              <p className="text-[14px] font-medium">Select an action to review</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
