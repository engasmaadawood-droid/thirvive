import { useState } from "react";

const INITIAL = [
  {
    id: "opp-1",
    title: "Strategic distribution partnership",
    type: "Strategic partnership",
    geography: "Egypt / GCC",
    status: "Open",
    version: "v3",
    updated: "24 Sep 2026",
    proposals: 3,
  },
  {
    id: "opp-2",
    title: "Wholesale channel technology partner",
    type: "Commercial partnership",
    geography: "Egypt",
    status: "Draft",
    version: "Draft",
    updated: "Today",
    proposals: 0,
  },
];

export default function BusinessOpportunities({ onOpenMarketplace }: { onOpenMarketplace: () => void }) {
  const [rows, setRows] = useState(INITIAL);
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Strategic partnership");
  const [geography, setGeography] = useState("Egypt / GCC");

  const createDraft = () => {
    if (!title.trim()) return;
    setRows((r) => [{ id: `opp-${Date.now()}`, title: title.trim(), type, geography, status: "Draft", version: "Draft", updated: "Now", proposals: 0 }, ...r]);
    setShowCreate(false);
    setTitle("");
  };

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-1">Grow</div>
          <h1 className="text-[24px] font-extrabold text-[#0b0b0f]">Business Opportunities</h1>
          <p className="text-[13.5px] text-[#6b7280] mt-1 max-w-xl">Publish a specific business need to Marketplace. Profiles stay informational; Send Proposal starts only from an eligible published Opportunity.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={onOpenMarketplace} className="text-[12.5px] font-semibold border border-gray-200 bg-white text-[#374151] px-4 py-2.5 rounded-xl hover:border-[#4f46e5]/40">Open Marketplace</button>
          <button onClick={() => setShowCreate(true)} className="text-[13px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-4 py-2.5 rounded-xl">Create Opportunity</button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="text-[13.5px] font-bold text-[#0b0b0f]">Your Opportunity listings</div>
          <div className="text-[11.5px] text-gray-400">Published edits create a new immutable version</div>
        </div>
        <div className="divide-y divide-gray-100">
          {rows.map((row) => (
            <div key={row.id} className="p-5 flex items-center gap-4 flex-wrap">
              <div className="flex-1 min-w-[260px]">
                <div className="flex items-center gap-2 flex-wrap"><span className="text-[14px] font-extrabold text-[#0b0b0f]">{row.title}</span><span className={`text-[10.5px] font-bold px-2 py-0.5 rounded-full border ${row.status === "Open" ? "bg-green-50 border-green-200 text-green-700" : row.status === "Draft" ? "bg-gray-50 border-gray-200 text-gray-600" : "bg-amber-50 border-amber-200 text-amber-700"}`}>{row.status}</span></div>
                <div className="text-[12px] text-[#6b7280] mt-1">{row.type} · {row.geography} · {row.version} · updated {row.updated}</div>
              </div>
              {row.status === "Open" && <div className="text-[11.5px] text-[#6b7280]"><strong className="text-[#0b0b0f]">{row.proposals}</strong> Proposals received</div>}
              <div className="flex gap-2">
                <button className="text-[12px] font-semibold border border-gray-200 px-3 py-2 rounded-lg">Manage</button>
                {row.status === "Open" ? <button onClick={() => setRows((r) => r.map((x) => x.id === row.id ? { ...x, status: "Paused" } : x))} className="text-[12px] font-semibold border border-gray-200 px-3 py-2 rounded-lg">Pause</button> : row.status === "Paused" ? <button onClick={() => setRows((r) => r.map((x) => x.id === row.id ? { ...x, status: "Open" } : x))} className="text-[12px] font-semibold border border-gray-200 px-3 py-2 rounded-lg">Resume</button> : null}
                {row.status === "Open" && <button onClick={onOpenMarketplace} className="text-[12px] font-bold text-[#4f46e5] px-3 py-2">View published</button>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[11.5px] text-[#6b7280]">Opportunity publication is non-binding. No private Cash Path, Business Snapshot or workspace evidence is shared automatically. Publishing, pausing and closing recheck current authority and Marketplace policy.</div>

      {showCreate && (
        <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center p-4" onClick={() => setShowCreate(false)}>
          <div className="bg-white w-full max-w-lg rounded-2xl border border-gray-200 shadow-xl p-6" onClick={(e) => e.stopPropagation()}>
            <div className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-widest">Create / edit Opportunity</div>
            <h2 className="text-[20px] font-extrabold text-[#0b0b0f] mt-1">Start as a private draft</h2>
            <div className="space-y-4 mt-5">
              <label className="text-[12px] font-bold text-[#374151]">Opportunity title<input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1.5 w-full border border-gray-200 rounded-xl px-3.5 py-3 text-[13px] font-normal focus:outline-none focus:border-[#4f46e5]" placeholder="e.g. Strategic distribution partnership" /></label>
              <label className="text-[12px] font-bold text-[#374151]">Relationship type<select value={type} onChange={(e) => setType(e.target.value)} className="mt-1.5 w-full border border-gray-200 rounded-xl px-3.5 py-3 text-[13px] font-normal bg-white"><option>Strategic partnership</option><option>Commercial partnership</option><option>Investment opportunity</option><option>Other business opportunity</option></select></label>
              <label className="text-[12px] font-bold text-[#374151]">Geography<input value={geography} onChange={(e) => setGeography(e.target.value)} className="mt-1.5 w-full border border-gray-200 rounded-xl px-3.5 py-3 text-[13px] font-normal" /></label>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 text-[11.5px] text-[#6b7280] mt-5">Save draft performs no publication. Preview and final Publish remain separate governed actions.</div>
            <div className="flex justify-end gap-2 mt-6"><button onClick={() => setShowCreate(false)} className="text-[12.5px] font-semibold border border-gray-200 px-4 py-2.5 rounded-xl">Cancel</button><button onClick={createDraft} className="text-[13px] font-bold bg-[#4f46e5] text-white px-5 py-2.5 rounded-xl">Save draft</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
