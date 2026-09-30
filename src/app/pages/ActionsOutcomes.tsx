import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { APPROVAL_ACTIONS, OUTCOMES } from "../data";
import AgentInsight from "../components/AgentInsight";

const OUTCOME_LABELS: Record<string, { label: string; color: string }> = {
  paid: { label: "Paid", color: "text-green-700 bg-green-50 border-green-200" },
  accepted: { label: "Accepted", color: "text-green-700 bg-green-50 border-green-200" },
  rejected: { label: "Rejected by customer", color: "text-red-600 bg-red-50 border-red-200" },
  no_response: { label: "No response", color: "text-gray-600 bg-gray-100 border-gray-300" },
  new_date: { label: "New date promised", color: "text-amber-700 bg-amber-50 border-amber-200" },
  partial: { label: "Partial payment", color: "text-blue-600 bg-blue-50 border-blue-200" },
};

export default function ActionsOutcomes() {
  const [actions, setActions] = useState<any[]>(APPROVAL_ACTIONS as any[]);
  const [outcomes, setOutcomes] = useState<any[]>(OUTCOMES as any[]);
  const [apiOk, setApiOk] = useState(false);
  const [loading, setLoading] = useState(true);
  const [recordingFor, setRecordingFor] = useState<string | null>(null);
  const [form, setForm] = useState({ outcomeType: "paid", actualDate: "", actualAmount: "", notes: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([api.actions.list(), api.outcomes.list()])
      .then(([a, o]) => { setActions(a); setOutcomes(o); setApiOk(true); })
      .catch(() => { setActions(APPROVAL_ACTIONS as any[]); setOutcomes(OUTCOMES as any[]); setApiOk(false); })
      .finally(() => setLoading(false));
  }, []);

  const saveOutcome = async (action: any) => {
    setSaving(true);
    try {
      const newOutcomeData = {
        actionId: action.id,
        type: action.type,
        customer: action.customer,
        amount: action.amount,
        expectedDate: "—",
        outcome: form.outcomeType,
        actualDate: form.actualDate || "—",
        actualAmount: parseFloat(form.actualAmount) || 0,
        forecastEffect: "Cash Path refreshed with actual result.",
        notes: form.notes,
        recordedBy: "Owner",
      };
      const outcome = apiOk
        ? await api.outcomes.create(newOutcomeData)
        : { ...newOutcomeData, id: `OUT-local-${Date.now()}` };
      setOutcomes((prev) => [outcome, ...prev]);
      // Update action status in local state
      setActions((prev) => prev.map((a) => a.id === action.id ? { ...a, status: "outcome_recorded" } : a));
      setRecordingFor(null);
      setForm({ outcomeType: "paid", actualDate: "", actualAmount: "", notes: "" });
    } catch (e: any) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="p-6 flex items-center justify-center h-64">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-[#4f46e5] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        <p className="text-[13px] text-gray-400">Loading outcomes…</p>
      </div>
    </div>
  );

  const executedActions = actions.filter((a) => a.status === "executed");
  const recoveredTotal = outcomes.filter((o) => o.outcome === "paid").reduce((s, o) => s + (o.actualAmount ?? 0), 0);

  return (
    <div className="p-6 space-y-6">
      {!apiOk && !loading && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-[12.5px] text-amber-700 flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Showing demo data · Deploy the Supabase edge function from Make settings to persist outcomes
        </div>
      )}
      <div>
        <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-1">Outcomes</div>
        <h1 className="text-[24px] font-extrabold text-[#0b0b0f]">What actually happened?</h1>
        <p className="text-[13.5px] text-[#6b7280] max-w-xl mt-1">Execution and business outcome are separate. Only actual/reconciled outcomes change business truth and feed learning back into Cash Path.</p>
      </div>

      <AgentInsight
        agent="Outcome Learning"
        title="Learn from actual outcomes, not from the fact that an action executed"
        body="Thirvive can compare expected versus actual results and surface patterns for future planning. A sent message or created task is not a successful recovery until the business outcome is confirmed."
        findings={["Executed Action lineage", "Actual payment / response evidence", "Cash Path reconciliation result"]}
        secondaryLabel="Review learning"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Actions executed", value: actions.filter(a => a.status === "executed" || a.status === "outcome_recorded").length, color: "text-[#4f46e5]" },
          { label: "Outcomes recorded", value: outcomes.length, color: "text-green-600" },
          { label: "Cash recovered", value: `$${recoveredTotal.toLocaleString()}`, color: "text-[#0b0b0f]" },
          { label: "Awaiting outcome", value: executedActions.length, color: "text-amber-600" },
        ].map((k) => (
          <div key={k.label} className="bg-white rounded-2xl border border-gray-200 px-5 py-4">
            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">{k.label}</div>
            <div className={`text-[24px] font-extrabold tracking-tight ${k.color}`}>{k.value}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="text-[14px] font-bold text-[#0b0b0f]">Executed · awaiting outcome</div>
          <span className="text-[12px] text-gray-400">Record what happened to update the Cash Path</span>
        </div>

        {executedActions.length === 0 ? (
          <div className="py-12 text-center text-gray-400">
            <p className="text-[14px] font-medium">No executed actions awaiting outcome</p>
            <p className="text-[12.5px] mt-1">Execute an approved Action before recording its business outcome.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {executedActions.map((a) => (
              <div key={a.id}>
                <div className="flex items-center gap-4 px-6 py-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-wide">{a.type}</span>
                    </div>
                    <div className="text-[14px] font-bold text-[#0b0b0f]">{a.customer}</div>
                    <div className="text-[12.5px] text-gray-400 mt-0.5">Expected: ${a.amount?.toLocaleString()} · {a.expectedEffect}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-[18px] font-extrabold text-[#0b0b0f]">${a.amount?.toLocaleString()}</div>
                    <div className="text-[11px] text-gray-400">expected</div>
                  </div>
                  <button onClick={() => setRecordingFor(a.id)}
                    className="text-[13px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-4 py-2.5 rounded-xl transition-colors flex-shrink-0">
                    Record outcome
                  </button>
                </div>

                {recordingFor === a.id && (
                  <div className="px-6 pb-5 border-t border-gray-100 bg-gray-50">
                    <div className="pt-5 grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[12px] font-semibold text-gray-600 block mb-1.5">What happened?</label>
                        <select value={form.outcomeType} onChange={(e) => setForm((f) => ({ ...f, outcomeType: e.target.value }))}
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13.5px] bg-white focus:outline-none focus:border-[#4f46e5]">
                          <option value="paid">Paid in full</option>
                          <option value="partial">Partial payment</option>
                          <option value="new_date">New date promised</option>
                          <option value="no_response">No response</option>
                          <option value="rejected">Rejected by customer</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[12px] font-semibold text-gray-600 block mb-1.5">Actual amount received</label>
                        <input type="number" placeholder="0" value={form.actualAmount} onChange={(e) => setForm((f) => ({ ...f, actualAmount: e.target.value }))}
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13.5px] bg-white focus:outline-none focus:border-[#4f46e5]" />
                      </div>
                      <div>
                        <label className="text-[12px] font-semibold text-gray-600 block mb-1.5">Date received / resolved</label>
                        <input type="date" value={form.actualDate} onChange={(e) => setForm((f) => ({ ...f, actualDate: e.target.value }))}
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13.5px] bg-white focus:outline-none focus:border-[#4f46e5]" />
                      </div>
                      <div>
                        <label className="text-[12px] font-semibold text-gray-600 block mb-1.5">Notes (optional)</label>
                        <input type="text" placeholder="Any context..." value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13.5px] bg-white focus:outline-none focus:border-[#4f46e5]" />
                      </div>
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button onClick={() => saveOutcome(a)} disabled={saving}
                        className="text-[13px] font-bold bg-[#4f46e5] disabled:opacity-50 text-white px-5 py-2.5 rounded-xl hover:bg-[#4338ca] transition-colors">
                        {saving ? "Saving…" : "Save & refresh Cash Path"}
                      </button>
                      <button onClick={() => setRecordingFor(null)}
                        className="text-[13px] font-medium border border-gray-200 text-gray-600 px-4 py-2.5 rounded-xl hover:border-gray-300 transition-colors">Cancel</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="text-[14px] font-bold text-[#0b0b0f]">Recorded outcomes</div>
          <div className="text-[12px] text-gray-400 mt-0.5">Actual results vs expected · used to calibrate future forecasts</div>
        </div>

        {outcomes.length === 0 ? (
          <div className="py-12 text-center text-gray-400">
            <p className="text-[14px] font-medium">No outcomes recorded yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  {["Action", "Customer", "Expected", "Outcome", "Actual amount", "Actual date", "Effect", "Recorded by"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {outcomes.map((o) => {
                  const oc = OUTCOME_LABELS[o.outcome] ?? { label: o.outcome, color: "text-gray-600 bg-gray-100 border-gray-300" };
                  return (
                    <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-[12.5px] font-semibold text-[#374151] whitespace-nowrap">{o.type}</td>
                      <td className="px-4 py-3 text-[13px] font-bold text-[#0b0b0f]">{o.customer}</td>
                      <td className="px-4 py-3 text-[13px] font-semibold text-[#0b0b0f]">${o.amount?.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${oc.color}`}>{oc.label}</span>
                      </td>
                      <td className="px-4 py-3 text-[13px] font-bold text-green-600">{o.actualAmount > 0 ? `$${o.actualAmount.toLocaleString()}` : "—"}</td>
                      <td className="px-4 py-3 text-[12.5px] text-gray-600">{o.actualDate}</td>
                      <td className="px-4 py-3 text-[12px] text-[#6b7280] max-w-xs">{o.forecastEffect}</td>
                      <td className="px-4 py-3 text-[12px] text-gray-500">{o.recordedBy}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bg-[#4f46e5]/5 border border-[#4f46e5]/15 rounded-2xl px-6 py-5">
        <div className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-wide mb-2">Forecast calibration</div>
        <p className="text-[13.5px] text-[#374151] leading-relaxed">
          Every recorded outcome is compared to its expected result. Over time, this measures how accurately Thirvive predicts payment dates and amounts — helping you judge which confidence labels to trust.
        </p>
      </div>
    </div>
  );
}
