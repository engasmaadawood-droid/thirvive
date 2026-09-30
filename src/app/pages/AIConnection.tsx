import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { AI_CONNECTIONS } from "../data";

const ALL_SCOPES = [
  { key: "cash:read", desc: "Safety Path, Expected Path, low points, source ledger" },
  { key: "leakage:read", desc: "Revenue leakage opportunities with evidence IDs" },
  { key: "evidence:read", desc: "Source documents and excerpts behind any forecast line" },
  { key: "plans:read", desc: "Debt-free action scenarios and scenario comparisons" },
  { key: "drafts:create", desc: "Create draft actions — never sends automatically" },
];
const NEVER_SCOPES = ["payments:write", "loans:create", "funds:transfer", "investments:approve", "auto:send"];

export default function AIConnection() {
  const [connections, setConnections] = useState<any[]>(AI_CONNECTIONS);
  const [apiOk, setApiOk] = useState(false);
  const [showConnect, setShowConnect] = useState(false);
  const [connectStep, setConnectStep] = useState(0);
  const [selectedScopes, setSelectedScopes] = useState<string[]>(["cash:read", "leakage:read"]);
  const [revokeId, setRevokeId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [newName, setNewName] = useState("Claude");

  useEffect(() => {
    api.aiConnections.list()
      .then((d) => { setConnections(d); setApiOk(true); })
      .catch(() => { setConnections(AI_CONNECTIONS); setApiOk(false); });
  }, []);

  const handleConnect = async () => {
    if (connectStep < 3) { setConnectStep((s) => s + 1); return; }
    setSaving(true);
    try {
      const conn = apiOk
        ? await api.aiConnections.create({ name: newName, provider: "Custom", scopes: selectedScopes })
        : { id: `AI-local-${Date.now()}`, name: newName, provider: "Custom", connectedAt: new Date().toISOString(), scopes: selectedScopes, status: "active", lastUsed: "Just now" };
      setConnections((prev) => [...prev, conn]);
      setShowConnect(false); setConnectStep(0); setNewName("Claude");
    } finally { setSaving(false); }
  };

  const handleRevoke = async (id: string) => {
    if (apiOk) await api.aiConnections.remove(id).catch(() => {});
    setConnections((prev) => prev.filter((c) => c.id !== id));
    setRevokeId(null);
  };

  const steps = [
    { title: "Open Custom Connectors in your AI", body: "In Claude, ChatGPT, or any MCP-compatible AI: open Settings → Connectors → Add custom connector." },
    { title: "Add the Thirvive MCP address", body: "Copy the endpoint below and paste it into your AI's connector URL field." },
    { title: "Sign in to Thirvive", body: "An OAuth 2.1 window opens. Sign in with your Thirvive account. Short-lived tokens — no passwords shared." },
    { title: "Choose allowed scopes", body: "Select exactly what your AI can read or draft. You can change or revoke at any time." },
  ];

  return (
    <div className="p-6 space-y-6">
      {!apiOk && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-[12.5px] text-amber-700 flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Showing demo data · Deploy the Supabase edge function from Make settings to persist connections
        </div>
      )}

      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-1">Manage</div>
          <h1 className="text-[24px] font-extrabold text-[#0b0b0f]">Connections & Privacy</h1>
          <p className="text-[13.5px] text-[#6b7280] max-w-2xl mt-1">Keep structured calculation access, Ask Thirvive retrieval, sharing and external AI access separate. Connected never means shared or AI-readable by default.</p>
        </div>
        <button onClick={() => setShowConnect(true)}
          className="text-[13px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-5 py-2.5 rounded-xl flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
          Connect external AI
        </button>
      </div>


      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          ["Data access", "Structured calculation use", "Read-only sources and canonical normalization"],
          ["AI evidence access", "Selected retrieval scope", "Exact sources/documents/pages only"],
          ["Sync & imports", "Freshness and provenance", "Review current source and import status"],
          ["Developer / AI Access", "Future / candidate UI", "MCP architecture approved; admin UX not canonical yet"],
        ].map(([title,status,body]) => <div key={title} className="bg-white border border-gray-200 rounded-2xl p-4"><div className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">{title}</div><div className="text-[13px] font-extrabold text-[#0b0b0f] mt-1">{status}</div><div className="text-[11.5px] text-[#6b7280] mt-1 leading-relaxed">{body}</div></div>)}
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-[11.5px] text-amber-800">
        <strong>Prototype candidate:</strong> the detailed MCP administration controls below are intentionally shown as future Developer / AI Access exploration. The governed MCP Server/Client architecture is approved, but these administration screens are not part of the canonical product inventory yet.
      </div>
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-3">MCP Endpoint</div>
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-5 py-3 font-mono text-[14px] text-[#0b0b0f] select-all">https://mcp.thirvive.com/mcp</div>
          <button onClick={() => navigator.clipboard?.writeText("https://mcp.thirvive.com/mcp")}
            className="text-[13px] font-bold border border-gray-200 text-[#374151] px-4 py-3 rounded-xl hover:border-[#4f46e5]/40 flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
            Copy
          </button>
        </div>
        <p className="text-[12px] text-gray-400 mt-3">OAuth 2.1 with PKCE · Short-lived access tokens · Narrow scopes · No credentials shared with AI</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="text-[14px] font-bold text-[#0b0b0f]">Connected AI clients</div>
          <div className="text-[12px] text-gray-400">{connections.length} connection{connections.length !== 1 ? "s" : ""}</div>
        </div>
        {connections.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <svg className="w-10 h-10 mx-auto mb-4 opacity-30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>
            <p className="text-[14px] font-medium">No AI clients connected yet</p>
            <button onClick={() => setShowConnect(true)} className="mt-4 text-[13px] font-bold text-[#4f46e5] hover:underline">Connect your first AI →</button>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {connections.map((conn) => (
              <div key={conn.id} className="px-6 py-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#4f46e5]/10 border border-[#4f46e5]/20 flex items-center justify-center text-[14px] font-bold text-[#4f46e5] flex-shrink-0">{conn.name?.slice(0, 2).toUpperCase()}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-[14px] font-bold text-[#0b0b0f]">{conn.name}</span>
                    <span className="text-[10.5px] font-bold text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">● Active</span>
                  </div>
                  <div className="text-[12px] text-gray-400 mb-3">Connected {conn.connectedAt?.slice?.(0, 10) ?? conn.connectedAt} · Last used {conn.lastUsed}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {(conn.scopes ?? []).map((s: string) => (
                      <span key={s} className="text-[11.5px] font-mono font-semibold text-[#4f46e5] bg-[#4f46e5]/8 px-2.5 py-1 rounded-lg">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button className="text-[12.5px] font-semibold border border-gray-200 text-[#374151] px-3.5 py-2 rounded-lg hover:border-gray-300">Edit scopes</button>
                  <button onClick={() => setRevokeId(conn.id)} className="text-[12.5px] font-semibold border border-red-200 text-red-500 px-3.5 py-2 rounded-lg hover:bg-red-50">Revoke</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="text-[14px] font-bold text-[#0b0b0f] mb-4">Available scopes</div>
        <div className="space-y-3 mb-6">
          {ALL_SCOPES.map((s) => (
            <div key={s.key} className="flex items-start gap-3">
              <span className="text-green-500 mt-0.5 flex-shrink-0"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg></span>
              <div><code className="text-[12.5px] font-mono font-bold text-[#4f46e5]">{s.key}</code><span className="text-[13px] text-[#374151] ml-2">— {s.desc}</span></div>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 pt-5">
          <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-3">Never in scope</div>
          <div className="flex flex-wrap gap-2">
            {NEVER_SCOPES.map((s) => (
              <span key={s} className="text-[12px] font-mono font-semibold text-red-500 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5 line-through">{s}</span>
            ))}
          </div>
          <p className="text-[12.5px] text-gray-400 mt-3">No tool can move money or send a message without explicit owner approval.</p>
        </div>
      </div>

      {showConnect && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-6" onClick={() => { setShowConnect(false); setConnectStep(0); }}>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl w-full max-w-lg p-7" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <div><h3 className="text-[18px] font-bold text-[#0b0b0f]">Connect a new AI</h3><p className="text-[12.5px] text-gray-400 mt-0.5">Step {connectStep + 1} of 4</p></div>
              <button onClick={() => { setShowConnect(false); setConnectStep(0); }} className="text-gray-400 hover:text-gray-600"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
            </div>
            <div className="flex items-center gap-2 mb-7">
              {steps.map((_, i) => <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= connectStep ? "bg-[#4f46e5]" : "bg-gray-200"}`} />)}
            </div>
            <div className="mb-7">
              <h4 className="text-[16px] font-bold text-[#0b0b0f] mb-2">{steps[connectStep].title}</h4>
              <p className="text-[13.5px] text-[#6b7280] leading-relaxed">{steps[connectStep].body}</p>
              {connectStep === 0 && (
                <div className="mt-4"><label className="text-[12px] font-semibold text-gray-600 block mb-1.5">AI client name</label>
                  <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13.5px] focus:outline-none focus:border-[#4f46e5]" /></div>
              )}
              {connectStep === 1 && (
                <div className="mt-4 flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                  <code className="text-[13px] font-mono text-[#0b0b0f] flex-1 select-all">https://mcp.thirvive.com/mcp</code>
                  <button onClick={() => navigator.clipboard?.writeText("https://mcp.thirvive.com/mcp")} className="text-[12px] font-bold text-[#4f46e5]">Copy</button>
                </div>
              )}
              {connectStep === 3 && (
                <div className="mt-4 space-y-3">
                  {ALL_SCOPES.map((s) => (
                    <label key={s.key} className="flex items-start gap-3 cursor-pointer group">
                      <div onClick={() => setSelectedScopes((prev) => prev.includes(s.key) ? prev.filter((x) => x !== s.key) : [...prev, s.key])}
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${selectedScopes.includes(s.key) ? "bg-[#4f46e5] border-[#4f46e5]" : "border-gray-300 group-hover:border-[#4f46e5]/50"}`}>
                        {selectedScopes.includes(s.key) && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5"><path d="M20 6L9 17l-5-5"/></svg>}
                      </div>
                      <div><code className="text-[12.5px] font-mono font-bold text-[#4f46e5]">{s.key}</code><p className="text-[12px] text-gray-500 mt-0.5">{s.desc}</p></div>
                    </label>
                  ))}
                </div>
              )}
            </div>
            <button onClick={handleConnect} disabled={saving}
              className="w-full text-[14px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] disabled:opacity-50 text-white py-3.5 rounded-xl">
              {saving ? "Connecting…" : connectStep < 3 ? "Continue →" : "Connect with selected scopes"}
            </button>
          </div>
        </div>
      )}

      {revokeId && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-6" onClick={() => setRevokeId(null)}>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl w-full max-w-sm p-7" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[17px] font-bold text-[#0b0b0f] mb-2">Revoke this connection?</h3>
            <p className="text-[13.5px] text-[#6b7280] leading-relaxed mb-6">The access token is invalidated immediately. Associated session data is deleted within 24 hours.</p>
            <div className="flex gap-3">
              <button onClick={() => handleRevoke(revokeId)} className="flex-1 text-[13.5px] font-bold bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl">Yes, revoke</button>
              <button onClick={() => setRevokeId(null)} className="flex-1 text-[13.5px] font-semibold border border-gray-200 text-gray-600 py-2.5 rounded-xl hover:border-gray-300">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
