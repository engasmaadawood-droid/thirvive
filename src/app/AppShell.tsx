import { useState } from "react";
import { BUSINESS } from "./data";
import CashPath from "./pages/CashPath";
import LeakageFinder from "./pages/LeakageFinder";
import ApprovalCenter from "./pages/ApprovalCenter";
import BusinessData from "./pages/BusinessData";
import DataHealth from "./pages/DataHealth";
import AIConnection from "./pages/AIConnection";
import ActionsOutcomes from "./pages/ActionsOutcomes";
import DebtFreePlan from "./pages/DebtFreePlan";
import ScenarioComparison from "./pages/ScenarioComparison";
import BusinessOpportunities from "./pages/BusinessOpportunities";

export type AppPage = "cash-path" | "leakage" | "approvals" | "data" | "health" | "ai" | "outcomes" | "plan" | "scenarios" | "opportunities";

type NavItem = { id: AppPage; label: string; icon: string; badge?: number };
const NAV_GROUPS: { label: string; items: NavItem[] }[] = [
  { label: "Operate", items: [{ id: "cash-path", label: "Cash Path", icon: "chart" }] },
  { label: "Recover", items: [
    { id: "leakage", label: "Where is my money?", icon: "search", badge: 5 },
    { id: "plan", label: "Recovery / Protection Plan", icon: "shield" },
    { id: "scenarios", label: "Scenarios", icon: "layers" },
    { id: "approvals", label: "Actions", icon: "check", badge: 2 },
    { id: "outcomes", label: "Outcomes", icon: "activity" },
  ] },
  { label: "Prove", items: [
    { id: "health", label: "Data Health", icon: "pulse" },
    { id: "data", label: "Business Profile", icon: "database" },
  ] },
  { label: "Grow", items: [{ id: "opportunities", label: "Business Opportunities", icon: "spark" }] },
  { label: "Manage", items: [{ id: "ai", label: "Connections & Privacy", icon: "link" }] },
];

function Icon({ name }: { name: string }) {
  const icons: Record<string, JSX.Element> = {
    chart: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 3v18h18"/><path d="M7 16l4-4 4 4 4-8"/></svg>,
    search: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>,
    check: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 12l2 2 4-4"/><rect x="3" y="3" width="18" height="18" rx="2"/></svg>,
    activity: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    database: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>,
    pulse: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
    link: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>,
    shield: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    layers: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
    spark: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/></svg>,
    menu: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>,
    x: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>,
    bell: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
    chevron: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>,
    bot: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="6" width="16" height="13" rx="3"/><path d="M9 10h.01M15 10h.01M9 15h6M12 2v4"/></svg>,
  };
  return icons[name] ?? null;
}
export { Icon };

function AskThirviveDrawer({ page, onClose, onNavigate }: { page: AppPage; onClose: () => void; onNavigate: (p: AppPage) => void }) {
  const contextCopy: Record<AppPage, { title: string; prompt: string; authority: string; body: string; next?: { label: string; page: AppPage } }> = {
    "cash-path": { title: "Cash Resilience Agent", prompt: "Why is the next low point risky?", authority: "Calculated + permitted evidence", body: "Payroll and rent land before the expected Harper Construction payment. The Cash Engine calculates the pressure; the agent is explaining the drivers, not recreating the forecast.", next: { label: "Review recoverable cash", page: "leakage" } },
    leakage: { title: "Recovery Agent", prompt: "What should I recover first?", authority: "Canonical receivables + evidence", body: "The overdue Harper Construction invoice has the clearest evidence and the highest near-term Cash Path impact. Preparing a recovery step does not mark cash as received.", next: { label: "Open Actions", page: "approvals" } },
    plan: { title: "Recovery / Protection Agent", prompt: "Which plan items matter most?", authority: "Plan version + deterministic impact", body: "Prioritize owner-confirmed recovery before optional protection actions. The agent can propose ordering, but the saved Plan and dependencies remain authoritative." },
    scenarios: { title: "Scenario Agent", prompt: "What if sales fall 20%?", authority: "Scenario-only", body: "I can translate this into private assumptions and preview the impact. No scenario can silently change the operating Cash Path." },
    approvals: { title: "Action Agent", prompt: "Prepare the safest next action", authority: "Action draft", body: "I can draft a payment reminder from permitted evidence. Approval and execution remain separate governed steps." },
    outcomes: { title: "Outcome Learning", prompt: "What did we learn?", authority: "Actual outcomes", body: "I can summarize which approved actions led to actual business outcomes. Execution success is never treated as cash recovery without reconciled evidence." },
    data: { title: "Evidence Agent", prompt: "What evidence supports this record?", authority: "Permitted evidence", body: "I can locate selected invoices, contracts, notes and source records linked to business objects. Candidate facts still require review before canonical impact." },
    health: { title: "Data Health Agent", prompt: "What should I fix first?", authority: "Data Health findings", body: "I can investigate stale, missing and conflicting information and prioritize by forecast impact. I cannot silently choose a winner in a material conflict." },
    opportunities: { title: "Marketplace drafting", prompt: "Help draft this Opportunity", authority: "Draft only", body: "I can help structure published text, but I cannot Publish, Send, Respond or bypass Marketplace participation limits." },
    ai: { title: "Ask Thirvive Evidence", prompt: "What can Ask Thirvive use?", authority: "Permission-scoped", body: "Connected does not mean AI-readable, and AI-readable does not mean shared/public. Evidence retrieval follows the exact approved source/document/page scope." },
  };
  const c = contextCopy[page];
  return <><div className="fixed inset-0 bg-black/10 z-40" onClick={onClose}/><aside className="fixed right-0 top-0 bottom-0 w-full sm:w-[430px] bg-white border-l border-gray-200 shadow-xl z-50 flex flex-col"><div className="h-14 border-b border-gray-100 px-5 flex items-center justify-between"><div className="flex items-center gap-2"><span className="w-8 h-8 rounded-xl bg-[#4f46e5]/10 text-[#4f46e5] flex items-center justify-center"><Icon name="bot"/></span><div><div className="text-[13px] font-extrabold text-[#0b0b0f]">Ask Thirvive</div><div className="text-[10.5px] text-gray-400">{c.title}</div></div></div><button onClick={onClose} className="text-gray-400"><Icon name="x"/></button></div><div className="p-5 flex-1 overflow-y-auto"><div className="text-[10.5px] font-bold text-[#4f46e5] uppercase tracking-widest">Current context</div><div className="text-[12.5px] text-[#6b7280] mt-1">{BUSINESS.name} · {NAV_GROUPS.flatMap((g)=>g.items).find((i)=>i.id===page)?.label}</div><div className="mt-5 bg-gray-50 border border-gray-200 rounded-xl p-4"><div className="text-[10.5px] font-bold text-gray-400 uppercase tracking-widest">Suggested question</div><div className="text-[13px] font-bold text-[#0b0b0f] mt-1">“{c.prompt}”</div></div><div className="mt-5"><span className="text-[10.5px] font-bold bg-[#4f46e5]/8 text-[#4f46e5] border border-[#4f46e5]/15 rounded-full px-2.5 py-1">{c.authority}</span><p className="text-[13.5px] text-[#374151] leading-relaxed mt-4">{c.body}</p></div><div className="mt-6"><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Evidence / authority</div><div className="space-y-2"><div className="border border-gray-200 rounded-xl px-3.5 py-3 text-[12px] text-[#374151]">Canonical business objects and current calculation version</div><div className="border border-gray-200 rounded-xl px-3.5 py-3 text-[12px] text-[#374151]">Only evidence permitted for the current user and workspace</div></div></div>{c.next && <button onClick={() => { onNavigate(c.next!.page); onClose(); }} className="mt-6 w-full text-[13px] font-bold bg-[#4f46e5] text-white py-3 rounded-xl">{c.next.label}</button>}</div><div className="p-4 border-t border-gray-100"><div className="flex gap-2"><input placeholder="Ask a follow-up…" className="flex-1 border border-gray-200 rounded-xl px-3.5 py-3 text-[13px] focus:outline-none focus:border-[#4f46e5]"/><button className="bg-[#4f46e5] text-white rounded-xl px-4 text-[12px] font-bold">Ask</button></div><div className="text-[10.5px] text-gray-400 mt-2">AI never silently approves, executes or rewrites canonical truth.</div></div></aside></>;
}

export default function AppShell({ onBack, onOpenMarketplace }: { onBack: () => void; onOpenMarketplace: () => void }) {
  const [page, setPage] = useState<AppPage>("cash-path");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [contextMenuOpen, setContextMenuOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);

  const allItems = NAV_GROUPS.flatMap((g) => g.items);
  const currentNav = allItems.find((n) => n.id === page)!;
  const pageComponents: Record<AppPage, JSX.Element> = {
    "cash-path": <CashPath />,
    leakage: <LeakageFinder setPage={setPage} />,
    plan: <DebtFreePlan setPage={setPage} />,
    scenarios: <ScenarioComparison />,
    approvals: <ApprovalCenter />,
    outcomes: <ActionsOutcomes />,
    data: <BusinessData />,
    health: <DataHealth />,
    ai: <AIConnection />,
    opportunities: <BusinessOpportunities onOpenMarketplace={onOpenMarketplace} />,
  };

  return (
    <div className="flex h-screen bg-[#f9fafb] overflow-hidden">
      {sidebarOpen && <div className="fixed inset-0 bg-black/20 z-30 md:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={`fixed md:static inset-y-0 left-0 z-40 w-60 flex flex-col bg-white border-r border-gray-200 transition-transform md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="h-14 flex items-center justify-between px-4 border-b border-gray-100 flex-shrink-0"><button onClick={onBack} className="flex items-center gap-2"><span className="w-7 h-7 rounded-md bg-[#4f46e5] flex items-center justify-center text-white font-bold text-sm">T</span><span className="font-semibold text-[#0b0b0f] text-[14px] tracking-tight">Thirvive</span></button><button className="md:hidden text-gray-400" onClick={() => setSidebarOpen(false)}><Icon name="x" /></button></div>
        <div className="px-3 py-3 flex-shrink-0 relative">
          <button onClick={() => setContextMenuOpen((v) => !v)} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"><div className="w-7 h-7 rounded-md bg-[#4f46e5]/10 flex items-center justify-center text-[10px] font-bold text-[#4f46e5]">NB</div><div className="text-left flex-1 min-w-0"><div className="text-[13px] font-semibold text-[#0b0b0f] truncate">{BUSINESS.name}</div><div className="text-[11px] text-gray-400">Business workspace</div></div><Icon name="chevron" /></button>
          {contextMenuOpen && <div className="absolute left-3 right-3 top-full bg-white border border-gray-200 rounded-xl shadow-lg z-50 p-2"><div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold px-2 py-1">Switch context</div><button className="w-full text-left px-3 py-2 rounded-lg bg-[#4f46e5]/8 text-[#4f46e5] text-[12px] font-bold">{BUSINESS.name} ✓</button><button onClick={onOpenMarketplace} className="w-full text-left px-3 py-2 rounded-lg text-[12px] text-[#374151] hover:bg-gray-50">Personal / Investor Marketplace</button><button onClick={onOpenMarketplace} className="w-full text-left px-3 py-2 rounded-lg text-[12px] text-[#374151] hover:bg-gray-50">ABC Capital</button></div>}
        </div>
        <nav className="flex-1 px-3 pb-3 overflow-y-auto space-y-4">
          {NAV_GROUPS.map((group) => <div key={group.label}><div className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-3 mb-1.5">{group.label}</div><div className="space-y-0.5">{group.items.map((item) => { const active=item.id===page; return <button key={item.id} onClick={() => { setPage(item.id); setSidebarOpen(false); }} className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[12.5px] font-medium transition-colors text-left ${active ? "bg-[#4f46e5]/10 text-[#4f46e5]" : "text-[#6b7280] hover:bg-gray-50 hover:text-[#0b0b0f]"}`}><span className={active?"text-[#4f46e5]":"text-gray-400"}><Icon name={item.icon}/></span><span className="flex-1">{item.label}</span>{item.badge && <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active?"bg-[#4f46e5] text-white":"bg-gray-200 text-gray-600"}`}>{item.badge}</span>}</button>; })}</div></div>)}
        </nav>
        <div className="px-3 py-3 border-t border-gray-100 space-y-2"><button onClick={() => setAskOpen(true)} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#4f46e5]/8 text-[#4f46e5] text-[12.5px] font-bold"><Icon name="bot"/>Ask Thirvive</button><button onClick={onOpenMarketplace} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12.5px] text-[#6b7280] hover:bg-gray-50"><Icon name="spark"/>Open Marketplace</button></div>
      </aside>
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-14 bg-white/[0.82] [backdrop-filter:saturate(180%)_blur(16px)] border-b border-transparent flex items-center gap-4 px-5 md:px-6 flex-shrink-0"><button className="md:hidden text-gray-500" onClick={() => setSidebarOpen(true)}><Icon name="menu" /></button><div className="flex-1"><div className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-widest">{BUSINESS.name}</div><div className="text-[15px] font-bold text-[#0b0b0f] leading-tight">{currentNav.label}</div></div><div className="flex items-center gap-2"><button onClick={() => setAskOpen(true)} className="hidden sm:flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 text-[12px] font-semibold text-[#4f46e5] hover:border-[#4f46e5]/30"><Icon name="bot"/>Ask Thirvive</button><button className="relative text-gray-400 hover:text-[#0b0b0f] p-1.5"><Icon name="bell"/><span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-[#4f46e5]"/></button><div className="relative"><button onClick={() => setUserMenuOpen((o)=>!o)} className="flex items-center gap-2 rounded-xl border border-gray-200 px-2.5 py-1.5 hover:border-gray-300"><div className="w-6 h-6 rounded-full bg-[#4f46e5]/10 flex items-center justify-center text-[9.5px] font-bold text-[#4f46e5]">AD</div><span className="text-[12.5px] font-semibold text-[#374151] hidden sm:block">Asmaa Dawood</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-gray-400"><path d="M6 9l6 6 6-6"/></svg></button>{userMenuOpen && <><div className="fixed inset-0 z-40" onClick={()=>setUserMenuOpen(false)}/><div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden"><div className="px-4 py-3 border-b border-gray-100"><div className="text-[13px] font-extrabold text-[#0b0b0f]">Asmaa Dawood</div><div className="text-[11.5px] text-gray-400">Owner · {BUSINESS.name}</div></div><div className="p-2"><div className="text-[10px] uppercase tracking-widest font-bold text-gray-400 px-2 py-1">My Marketplace</div><button onClick={onOpenMarketplace} className="w-full text-left px-3 py-2 rounded-lg text-[12.5px] hover:bg-gray-50">Saved & Watching</button><button onClick={onOpenMarketplace} className="w-full text-left px-3 py-2 rounded-lg text-[12.5px] hover:bg-gray-50">Inbox</button><button onClick={onOpenMarketplace} className="w-full text-left px-3 py-2 rounded-lg text-[12.5px] hover:bg-gray-50">Rooms</button><button onClick={onBack} className="w-full text-left px-3 py-2 rounded-lg text-[12.5px] text-red-500 hover:bg-red-50 mt-1">Sign out</button></div></div></>}</div></div></header>
        <main className="flex-1 overflow-y-auto">{pageComponents[page]}</main>
      </div>
      {askOpen && <AskThirviveDrawer page={page} onClose={() => setAskOpen(false)} onNavigate={setPage} />}
    </div>
  );
}
