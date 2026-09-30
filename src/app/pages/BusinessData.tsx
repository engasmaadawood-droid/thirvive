import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { RECEIVABLES, PAYABLES, RECURRING_RULES, WORK_ITEMS, BUSINESS } from "../data";
import AgentInsight from "../components/AgentInsight";

type Tab = "receivables" | "payables" | "recurring" | "work";

const CONF = { confirmed: "text-green-700 bg-green-50 border-green-200", likely: "text-amber-700 bg-amber-50 border-amber-200", uncertain: "text-gray-600 bg-gray-100 border-gray-300" };
const STATUS_COLORS: Record<string, string> = {
  overdue: "text-red-600 bg-red-50 border-red-200", pending: "text-blue-600 bg-blue-50 border-blue-200",
  unbilled: "text-amber-600 bg-amber-50 border-amber-200", paid: "text-green-700 bg-green-50 border-green-200",
  due: "text-red-600 bg-red-50 border-red-200", scheduled: "text-blue-600 bg-blue-50 border-blue-200",
  upcoming: "text-gray-600 bg-gray-100 border-gray-300", invoiced: "text-green-700 bg-green-50 border-green-200",
  completed: "text-amber-600 bg-amber-50 border-amber-200", in_progress: "text-blue-600 bg-blue-50 border-blue-200",
  quoted: "text-gray-600 bg-gray-100 border-gray-300",
};

function Badge({ text }: { text: string }) {
  return <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full border capitalize ${STATUS_COLORS[text] ?? "text-gray-600 bg-gray-100 border-gray-300"}`}>{text.replace("_", " ")}</span>;
}
function ConfBadge({ conf }: { conf: string }) {
  return <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full border ${CONF[conf as keyof typeof CONF] ?? "text-gray-600 bg-gray-100 border-gray-300"}`}>{conf}</span>;
}

export default function BusinessData() {
  const [tab, setTab] = useState<Tab>("receivables");
  const [showAdd, setShowAdd] = useState(false);
  const [apiOk, setApiOk] = useState(false);
  const [receivables, setReceivables] = useState<any[]>(RECEIVABLES);
  const [payables, setPayables] = useState<any[]>(PAYABLES);
  const [recurring, setRecurring] = useState<any[]>(RECURRING_RULES);
  const [workItems, setWorkItems] = useState<any[]>(WORK_ITEMS);
  const [addForm, setAddForm] = useState({ type: "receivable", customer: "", amount: "", dueDate: "", confidence: "confirmed", required: false });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([api.receivables.list(), api.payables.list(), api.recurring.list(), api.workItems.list()])
      .then(([r, p, ru, w]) => { setReceivables(r); setPayables(p); setRecurring(ru); setWorkItems(w); setApiOk(true); })
      .catch(() => { setApiOk(false); });
  }, []);

  const addEntry = async () => {
    setSaving(true);
    try {
      if (addForm.type === "receivable") {
        const item = apiOk
          ? await api.receivables.create({ customer: addForm.customer, amount: parseFloat(addForm.amount) || 0, dueDate: addForm.dueDate, confidence: addForm.confidence, status: "pending", invoiceNo: null, sourceId: `manual-${Date.now()}` })
          : { id: `REC-local-${Date.now()}`, customer: addForm.customer, amount: parseFloat(addForm.amount) || 0, dueDate: addForm.dueDate, confidence: addForm.confidence, status: "pending", invoiceNo: null };
        setReceivables((p) => [item, ...p]);
      } else {
        const item = apiOk
          ? await api.payables.create({ supplier: addForm.customer, amount: parseFloat(addForm.amount) || 0, dueDate: addForm.dueDate, status: "upcoming", required: addForm.required })
          : { id: `PAY-local-${Date.now()}`, supplier: addForm.customer, amount: parseFloat(addForm.amount) || 0, dueDate: addForm.dueDate, status: "upcoming", required: addForm.required };
        setPayables((p) => [item, ...p]);
      }
      setShowAdd(false);
      setAddForm({ type: "receivable", customer: "", amount: "", dueDate: "", confidence: "confirmed", required: false });
    } catch (e: any) {
      alert(`Error: ${e.message}`);
    } finally { setSaving(false); }
  };

  const removeReceivable = async (id: string) => {
    if (apiOk) await api.receivables.remove(id).catch(() => {});
    setReceivables((p) => p.filter((r) => r.id !== id));
  };
  const removePayable = async (id: string) => {
    if (apiOk) await api.payables.remove(id).catch(() => {});
    setPayables((p) => p.filter((r) => r.id !== id));
  };

  const tabs = [
    { id: "receivables" as Tab, label: "Receivables", count: receivables.length },
    { id: "payables" as Tab, label: "Payables", count: payables.length },
    { id: "recurring" as Tab, label: "Recurring rules", count: recurring.length },
    { id: "work" as Tab, label: "Work items", count: workItems.length },
  ];

  return (
    <div className="p-6 space-y-6">
      {!apiOk && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-[12.5px] text-amber-700 flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Showing demo data · Deploy the Supabase edge function from Make settings to persist changes
        </div>
      )}

      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-1">Prove · Private Business Profile</div>
          <h1 className="text-[24px] font-extrabold text-[#0b0b0f]">{BUSINESS.name}</h1>
          <p className="text-[13.5px] text-[#6b7280] mt-1">Private operating identity and business records. Connected does not mean shared; private data never becomes discoverable unless you explicitly create and publish an allowed profile/snapshot.</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-[13px] font-semibold border border-gray-200 bg-white text-[#374151] px-4 py-2 rounded-xl hover:border-gray-300 cursor-pointer flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Upload CSV <input type="file" className="hidden" accept=".csv,.xlsx" />
          </label>
          <button onClick={() => setShowAdd(true)} className="text-[13px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-4 py-2 rounded-xl flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
            Add entry
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-[1.2fr_.8fr] gap-4">
        <div className="bg-white border border-gray-200 rounded-2xl p-5">
          <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Private business profile</div>
          <div className="grid sm:grid-cols-3 gap-4 mt-4">
            <div><div className="text-[10.5px] text-gray-400 uppercase tracking-wide font-semibold">Business</div><div className="text-[13.5px] font-bold text-[#0b0b0f]">{BUSINESS.name}</div></div>
            <div><div className="text-[10.5px] text-gray-400 uppercase tracking-wide font-semibold">Sector</div><div className="text-[13.5px] font-bold text-[#0b0b0f]">{BUSINESS.industry}</div></div>
            <div><div className="text-[10.5px] text-gray-400 uppercase tracking-wide font-semibold">Reporting currency</div><div className="text-[13.5px] font-bold text-[#0b0b0f]">{BUSINESS.currency}</div></div>
          </div>
          <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-gray-100"><button className="text-[12px] font-semibold border border-gray-200 px-3.5 py-2 rounded-xl">Create Business Snapshot</button><button className="text-[12px] font-semibold border border-gray-200 px-3.5 py-2 rounded-xl">Review published profile</button><span className="text-[11px] text-gray-400 self-center">Publication remains a separate explicit review.</span></div>
        </div>
        <AgentInsight agent="Evidence Agent" title="Evidence can support an object without silently becoming canonical truth" body="I can locate permitted documents, notes and source records, propose candidate facts and show provenance. Confirmation/reconciliation remains explicit before cash-affecting truth changes." findings={["Object-linked source records", "Permitted selected evidence", "Freshness and provenance"]} primaryLabel="Review evidence" />
      </div>

      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`text-[13px] font-semibold px-4 py-2 rounded-lg transition-colors ${tab === t.id ? "bg-white text-[#4f46e5] shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
            {t.label}
            <span className={`ml-1.5 text-[11px] font-bold px-1.5 py-0.5 rounded-full ${tab === t.id ? "bg-[#4f46e5]/10 text-[#4f46e5]" : "bg-gray-200 text-gray-500"}`}>{t.count}</span>
          </button>
        ))}
      </div>

      {tab === "receivables" && (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="text-[14px] font-bold text-[#0b0b0f]">Invoices, deposits & expected payments</div>
            <div className="text-[12.5px] text-gray-400">Total: <strong className="text-[#0b0b0f]">${receivables.reduce((s, r) => s + r.amount, 0).toLocaleString()}</strong></div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full"><thead><tr className="bg-gray-50">
              {["ID", "Customer", "Invoice", "Amount", "Due date", "Confidence", "Status", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr></thead><tbody className="divide-y divide-gray-50">
              {receivables.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-[12px] font-mono text-gray-400">{r.id}</td>
                  <td className="px-4 py-3 text-[13px] font-semibold text-[#0b0b0f]">{r.customer}</td>
                  <td className="px-4 py-3 text-[12.5px] font-mono text-[#4f46e5]">{r.invoiceNo ?? "—"}</td>
                  <td className="px-4 py-3 text-[14px] font-bold text-[#0b0b0f]">${r.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-[12.5px] text-gray-600">{r.dueDate}</td>
                  <td className="px-4 py-3"><ConfBadge conf={r.confidence} /></td>
                  <td className="px-4 py-3"><Badge text={r.status} /></td>
                  <td className="px-4 py-3"><div className="flex gap-2">
                    <button className="text-[11.5px] font-semibold text-[#4f46e5] hover:underline">Edit</button>
                    <button onClick={() => removeReceivable(r.id)} className="text-[11.5px] font-semibold text-gray-400 hover:text-red-500">Remove</button>
                  </div></td>
                </tr>
              ))}
            </tbody></table>
          </div>
        </div>
      )}

      {tab === "payables" && (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="text-[14px] font-bold text-[#0b0b0f]">Bills, tax, payroll & expenses</div>
            <div className="text-[12.5px] text-gray-400">Total: <strong className="text-[#0b0b0f]">${payables.reduce((s, r) => s + r.amount, 0).toLocaleString()}</strong></div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full"><thead><tr className="bg-gray-50">
              {["ID", "Supplier", "Amount", "Due date", "Required", "Status", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr></thead><tbody className="divide-y divide-gray-50">
              {payables.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-[12px] font-mono text-gray-400">{p.id}</td>
                  <td className="px-4 py-3 text-[13px] font-semibold text-[#0b0b0f]">{p.supplier}</td>
                  <td className="px-4 py-3 text-[14px] font-bold text-red-600">-${p.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-[12.5px] text-gray-600">{p.dueDate}</td>
                  <td className="px-4 py-3">{p.required ? <span className="text-[11px] font-bold text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full">Required</span> : <span className="text-[11px] text-gray-400">Optional</span>}</td>
                  <td className="px-4 py-3"><Badge text={p.status} /></td>
                  <td className="px-4 py-3"><div className="flex gap-2">
                    <button className="text-[11.5px] font-semibold text-[#4f46e5] hover:underline">Edit</button>
                    <button onClick={() => removePayable(p.id)} className="text-[11.5px] font-semibold text-gray-400 hover:text-red-500">Exclude</button>
                  </div></td>
                </tr>
              ))}
            </tbody></table>
          </div>
        </div>
      )}

      {tab === "recurring" && (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100"><div className="text-[14px] font-bold text-[#0b0b0f]">Predictable recurring costs and income</div></div>
          <div className="divide-y divide-gray-50">
            {recurring.map((r) => (
              <div key={r.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-[13px] ${r.type === "payable" ? "bg-red-50 text-red-500" : "bg-green-50 text-green-600"}`}>{r.type === "payable" ? "↓" : "↑"}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-semibold text-[#0b0b0f]">{r.label}</div>
                  <div className="text-[12px] text-gray-400">{r.cadence} · Next: {r.nextDate}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className={`text-[16px] font-bold ${r.type === "payable" ? "text-red-600" : "text-green-600"}`}>{r.type === "payable" ? "-" : "+"}${r.amount.toLocaleString()}</div>
                  {r.required && <div className="text-[11px] text-red-500 font-semibold">Required</div>}
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button className="text-[11.5px] font-semibold text-[#4f46e5] hover:underline">Edit</button>
                  <button className="text-[11.5px] font-semibold text-gray-400 hover:text-red-500">Remove</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "work" && (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100"><div className="text-[14px] font-bold text-[#0b0b0f]">Quotes, bookings, projects & completed work</div></div>
          <div className="overflow-x-auto">
            <table className="w-full"><thead><tr className="bg-gray-50">
              {["ID", "Customer", "Stage", "Value", "Completed", "Invoice", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr></thead><tbody className="divide-y divide-gray-50">
              {workItems.map((w) => (
                <tr key={w.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-[12px] font-mono text-gray-400">{w.id}</td>
                  <td className="px-4 py-3 text-[13px] font-semibold text-[#0b0b0f]">{w.customer}</td>
                  <td className="px-4 py-3"><Badge text={w.stage} /></td>
                  <td className="px-4 py-3 text-[14px] font-bold text-[#0b0b0f]">${w.value.toLocaleString()}</td>
                  <td className="px-4 py-3 text-[12.5px] text-gray-600">{w.completedDate ?? "—"}</td>
                  <td className="px-4 py-3 text-[12.5px] font-mono text-[#4f46e5]">{w.linkedInvoice ?? <span className="text-amber-600 font-semibold not-italic">Missing</span>}</td>
                  <td className="px-4 py-3"><button className="text-[11.5px] font-semibold text-[#4f46e5] hover:underline">Edit</button></td>
                </tr>
              ))}
            </tbody></table>
          </div>
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-6" onClick={() => setShowAdd(false)}>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[17px] font-bold text-[#0b0b0f]">Add entry manually</h3>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-gray-600"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-[12px] font-semibold text-gray-600 block mb-1.5">Type</label>
                <select value={addForm.type} onChange={(e) => setAddForm((f) => ({ ...f, type: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13.5px] text-[#0b0b0f] focus:outline-none focus:border-[#4f46e5]">
                  <option value="receivable">Receivable (invoice / deposit / order)</option>
                  <option value="payable">Payable (bill / tax / payroll / rent)</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12px] font-semibold text-gray-600 block mb-1.5">Amount</label>
                  <input type="number" placeholder="0.00" value={addForm.amount} onChange={(e) => setAddForm((f) => ({ ...f, amount: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13.5px] focus:outline-none focus:border-[#4f46e5]" />
                </div>
                <div>
                  <label className="text-[12px] font-semibold text-gray-600 block mb-1.5">Due date</label>
                  <input type="date" value={addForm.dueDate} onChange={(e) => setAddForm((f) => ({ ...f, dueDate: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13.5px] focus:outline-none focus:border-[#4f46e5]" />
                </div>
              </div>
              <div>
                <label className="text-[12px] font-semibold text-gray-600 block mb-1.5">Customer / supplier</label>
                <input type="text" placeholder="Name or company" value={addForm.customer} onChange={(e) => setAddForm((f) => ({ ...f, customer: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13.5px] focus:outline-none focus:border-[#4f46e5]" />
              </div>
              {addForm.type === "receivable" && (
                <div>
                  <label className="text-[12px] font-semibold text-gray-600 block mb-1.5">Confidence</label>
                  <select value={addForm.confidence} onChange={(e) => setAddForm((f) => ({ ...f, confidence: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13.5px] text-[#0b0b0f] focus:outline-none focus:border-[#4f46e5]">
                    <option value="confirmed">Confirmed — direct record or payment received</option>
                    <option value="likely">Likely — supporting evidence, not guaranteed</option>
                    <option value="uncertain">Uncertain — verbal or unconfirmed</option>
                  </select>
                </div>
              )}
              <button onClick={addEntry} disabled={saving}
                className="w-full text-[14px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] disabled:opacity-50 text-white py-3 rounded-xl mt-2">
                {saving ? "Saving…" : "Add to Cash Path"}
              </button>
              <p className="text-[11.5px] text-gray-400 text-center">Nothing enters the forecast without your confirmation</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
