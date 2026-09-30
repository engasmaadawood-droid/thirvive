import { useMemo, useState } from "react";
import {
  BUSINESS_OPPORTUNITIES,
  BUSINESS_PROFILES,
  INVESTOR_MANDATES,
  INVESTOR_PROFILES,
  MARKETPLACE_INBOX,
  SAVED_ITEMS,
  type BusinessSubtab,
  type MarketplaceMode,
  type OpportunitySubtab,
  type ViewerContext,
} from "./data";

type View =
  | "discover"
  | "business-profile"
  | "business-opportunity"
  | "investor-profile"
  | "mandate"
  | "proposal"
  | "response"
  | "saved"
  | "inbox"
  | "rooms"
  | "person-profile"
  | "manage-mandates";

interface Props {
  initialContext?: ViewerContext;
  onExit: () => void;
  onOpenBusinessWorkspace?: () => void;
}

const sectors = ["All sectors", "Food & Beverage", "Manufacturing", "Retail", "Construction", "Technology"];
const locations = ["All locations", "Egypt", "Cairo, Egypt", "Alexandria, Egypt", "MENA", "GCC"];

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="flex items-center gap-2">
      <span className="w-7 h-7 rounded-md bg-[#4f46e5] flex items-center justify-center text-white font-bold text-sm">T</span>
      <span className="font-semibold text-[#0b0b0f] text-[15px] tracking-tight">Thirvive</span>
    </button>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="text-[11px] font-semibold bg-gray-50 border border-gray-200 text-[#374151] px-2.5 py-1 rounded-lg">{children}</span>;
}

function VerificationNote() {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[11.5px] text-[#6b7280] leading-relaxed">
      ✓ Organization identity verified. This confirms identity/representation only; it does not indicate accreditation, investment quality, suitability or financial capacity.
    </div>
  );
}

function MarketplaceHeader({
  context,
  onContext,
  onNavigate,
  onExit,
  onOpenBusinessWorkspace,
}: {
  context: ViewerContext;
  onContext: (c: ViewerContext) => void;
  onNavigate: (view: View) => void;
  onExit: () => void;
  onOpenBusinessWorkspace?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const contextLabel = context === "personal" ? "Personal · Individual investor" : context === "abc-capital" ? "ABC Capital" : "Nile Bakehouse";
  const initials = context === "abc-capital" ? "AC" : context === "nile-bakehouse" ? "NB" : "AD";

  const choose = (next: ViewerContext) => {
    onContext(next);
    setOpen(false);
  };

  return (
    <header className="h-14 bg-white/[0.82] [backdrop-filter:saturate(180%)_blur(16px)] border-b border-transparent flex items-center px-5 md:px-7 sticky top-0 z-40">
      <Logo onClick={() => onNavigate("discover")} />
      <div className="ml-5 hidden sm:flex items-center gap-2 text-[11.5px] text-gray-400">
        <span>/</span><span className="font-semibold text-[#6b7280]">Marketplace</span><span className="text-gray-300">·</span><span>{contextLabel}</span>
      </div>
      <div className="ml-auto flex items-center gap-2.5">
        <button className="relative p-2 text-gray-400 hover:text-[#0b0b0f]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#4f46e5]" />
        </button>
        <div className="relative">
          <button onClick={() => setOpen((v) => !v)} className="flex items-center gap-2 border border-gray-200 rounded-xl px-2.5 py-1.5 hover:border-gray-300 bg-white">
            <span className="w-6 h-6 rounded-full bg-[#4f46e5]/10 text-[#4f46e5] flex items-center justify-center text-[9.5px] font-extrabold">{initials}</span>
            <span className="text-[12.5px] font-semibold text-[#374151] hidden sm:block">Asmaa Dawood</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-gray-400"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          {open && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
              <div className="absolute right-0 top-full mt-2 w-72 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden">
                <div className="px-4 py-3.5 border-b border-gray-100">
                  <div className="text-[13px] font-extrabold text-[#0b0b0f]">Asmaa Dawood</div>
                  <div className="text-[11.5px] text-gray-400">asmaa@email.com</div>
                  <div className="mt-2 text-[11px] font-semibold text-[#4f46e5]">Current context · {contextLabel}</div>
                </div>
                <div className="px-2 py-2 border-b border-gray-100">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 py-1">My Marketplace</div>
                  {[{label:"Saved & Watching", view:"saved" as View},{label:"Inbox", view:"inbox" as View},{label:"Rooms", view:"rooms" as View}].map((item) => (
                    <button key={item.label} onClick={() => { onNavigate(item.view); setOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg text-[12.5px] font-medium text-[#374151] hover:bg-gray-50">{item.label}</button>
                  ))}
                  {context === "abc-capital" && (
                    <button onClick={() => { onNavigate("manage-mandates"); setOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg text-[12.5px] font-medium text-[#374151] hover:bg-gray-50">Investor Mandates</button>
                  )}
                </div>
                <div className="px-2 py-2 border-b border-gray-100">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 py-1">Switch context</div>
                  <button onClick={() => choose("personal")} className={`w-full text-left px-3 py-2 rounded-lg text-[12.5px] ${context === "personal" ? "bg-[#4f46e5]/8 text-[#4f46e5] font-bold" : "text-[#374151] hover:bg-gray-50"}`}>Personal · Individual investor {context === "personal" ? "✓" : ""}</button>
                  <button onClick={() => choose("abc-capital")} className={`w-full text-left px-3 py-2 rounded-lg text-[12.5px] ${context === "abc-capital" ? "bg-[#4f46e5]/8 text-[#4f46e5] font-bold" : "text-[#374151] hover:bg-gray-50"}`}>ABC Capital {context === "abc-capital" ? "✓" : ""}</button>
                  <button onClick={() => choose("nile-bakehouse")} className={`w-full text-left px-3 py-2 rounded-lg text-[12.5px] ${context === "nile-bakehouse" ? "bg-[#4f46e5]/8 text-[#4f46e5] font-bold" : "text-[#374151] hover:bg-gray-50"}`}>Nile Bakehouse {context === "nile-bakehouse" ? "✓" : ""}</button>
                </div>
                <div className="px-2 py-2">
                  <button onClick={() => { onNavigate("person-profile"); setOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg text-[12.5px] text-[#374151] hover:bg-gray-50">View my marketplace identity</button>
                  {onOpenBusinessWorkspace && (
                    <button onClick={() => { setOpen(false); onOpenBusinessWorkspace(); }} className="w-full text-left px-3 py-2 rounded-lg text-[12.5px] text-[#374151] hover:bg-gray-50">Open business workspace</button>
                  )}
                  <button onClick={onExit} className="w-full text-left px-3 py-2 rounded-lg text-[12.5px] text-red-500 hover:bg-red-50">Sign out</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function Discovery({
  onOpen,
  initialMode = "businesses",
}: {
  onOpen: (view: View, id?: string) => void;
  initialMode?: MarketplaceMode;
}) {
  const [mode, setMode] = useState<MarketplaceMode>(initialMode);
  const [businessSubtab, setBusinessSubtab] = useState<BusinessSubtab>("profiles");
  const [opportunitySubtab, setOpportunitySubtab] = useState<OpportunitySubtab>("investors");
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("All sectors");
  const [location, setLocation] = useState("All locations");

  const q = search.trim().toLowerCase();
  const matchText = (...values: (string | string[])[]) => !q || values.flat().join(" ").toLowerCase().includes(q);
  const matchSector = (value: string | string[]) => sector === "All sectors" || (Array.isArray(value) ? value.includes(sector) : value === sector);
  const matchLocation = (value: string | string[]) => location === "All locations" || (Array.isArray(value) ? value.some((v) => v.includes(location) || location.includes(v)) : value.includes(location) || location.includes(value));

  const businesses = BUSINESS_PROFILES.filter((b) => matchText(b.name, b.sector, b.description) && matchSector(b.sector) && matchLocation(b.location));
  const businessNeeds = BUSINESS_OPPORTUNITIES.filter((o) => matchText(o.businessName, o.title, o.relationshipType, o.need) && matchSector(o.sector) && matchLocation(o.geography));
  const investors = INVESTOR_PROFILES.filter((i) => matchText(i.name, i.description, i.sectors, i.interests) && matchSector(i.sectors) && matchLocation(i.geographies));
  const mandates = INVESTOR_MANDATES.filter((m) => matchText(m.investorName, m.title, m.criteria, m.sectors) && matchSector(m.sectors) && matchLocation(m.geography));

  const count = mode === "businesses" ? (businessSubtab === "profiles" ? businesses.length : businessNeeds.length) : (opportunitySubtab === "investors" ? investors.length : mandates.length);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-7 md:py-9">
      <div className="mb-6">
        <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-2">Marketplace</div>
        <h1 className="text-[28px] md:text-[34px] font-extrabold tracking-tight text-[#0b0b0f]">Discover businesses and opportunities</h1>
        <p className="text-[14px] text-[#6b7280] mt-2">Search only currently published Marketplace information. Private workspace data never appears here.</p>
      </div>

      <div className="relative mb-4">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search businesses, sectors, investors or opportunity types…" className="w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-[14px] focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10" />
      </div>

      <div className="flex flex-wrap gap-2 items-center mb-5">
        <button onClick={() => setMode("businesses")} className={`text-[12.5px] font-semibold px-4 py-2.5 rounded-xl border ${mode === "businesses" ? "bg-[#4f46e5] text-white border-[#4f46e5]" : "bg-white border-gray-200 text-[#6b7280]"}`}>Explore Businesses</button>
        <button onClick={() => setMode("opportunities")} className={`text-[12.5px] font-semibold px-4 py-2.5 rounded-xl border ${mode === "opportunities" ? "bg-[#4f46e5] text-white border-[#4f46e5]" : "bg-white border-gray-200 text-[#6b7280]"}`}>Explore Opportunities</button>
        <select value={sector} onChange={(e) => setSector(e.target.value)} className="bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-[12.5px] text-[#374151] focus:outline-none focus:border-[#4f46e5]">{sectors.map((s) => <option key={s}>{s}</option>)}</select>
        <select value={location} onChange={(e) => setLocation(e.target.value)} className="bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-[12.5px] text-[#374151] focus:outline-none focus:border-[#4f46e5]">{locations.map((s) => <option key={s}>{s}</option>)}</select>
      </div>

      <div className="flex items-center border-b border-gray-200 mb-6">
        <div className="flex gap-5">
          {mode === "businesses" ? (
            <>
              <button onClick={() => setBusinessSubtab("profiles")} className={`pb-3 text-[13px] font-bold border-b-2 ${businessSubtab === "profiles" ? "border-[#4f46e5] text-[#4f46e5]" : "border-transparent text-[#6b7280]"}`}>Business Profiles</button>
              <button onClick={() => setBusinessSubtab("needs")} className={`pb-3 text-[13px] font-bold border-b-2 ${businessSubtab === "needs" ? "border-[#4f46e5] text-[#4f46e5]" : "border-transparent text-[#6b7280]"}`}>What businesses need</button>
            </>
          ) : (
            <>
              <button onClick={() => setOpportunitySubtab("investors")} className={`pb-3 text-[13px] font-bold border-b-2 ${opportunitySubtab === "investors" ? "border-[#4f46e5] text-[#4f46e5]" : "border-transparent text-[#6b7280]"}`}>Investors & Partners</button>
              <button onClick={() => setOpportunitySubtab("mandates")} className={`pb-3 text-[13px] font-bold border-b-2 ${opportunitySubtab === "mandates" ? "border-[#4f46e5] text-[#4f46e5]" : "border-transparent text-[#6b7280]"}`}>What they're looking for</button>
            </>
          )}
        </div>
        <div className="ml-auto pb-3 text-[12px] text-gray-400">{count} result{count === 1 ? "" : "s"}</div>
      </div>

      {mode === "businesses" && businessSubtab === "profiles" && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {businesses.map((b) => (
            <div key={b.id} className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-[#4f46e5]/35 hover:shadow-sm transition-all">
              <button onClick={() => onOpen("business-profile", b.id)} className="w-full text-left">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div><div className="text-[16px] font-extrabold text-[#0b0b0f]">{b.name} {b.verified ? <span className="text-[#4f46e5]">✓</span> : null}</div><div className="text-[11px] font-semibold uppercase tracking-wide text-[#6b7280]">{b.sector} · {b.location}</div></div>
                  <span className="text-[10.5px] font-semibold text-[#6b7280] bg-gray-50 border border-gray-200 rounded-lg px-2 py-1">As of {b.asOf}</span>
                </div>
                <p className="text-[13px] text-[#6b7280] leading-relaxed min-h-14">{b.description}</p>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div><div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Revenue range</div><div className="text-[12.5px] font-bold text-[#0b0b0f]">{b.revenueRange}</div></div>
                  <div><div className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Growth</div><div className="text-[12.5px] font-bold text-[#0b0b0f]">{b.growth}</div></div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-4">{b.facts.slice(0,3).map((f) => <Pill key={f}>{f}</Pill>)}</div>
              </button>
              {b.opportunityIds.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                  <div><div className="text-[10px] uppercase tracking-wider font-bold text-[#4f46e5]">Open Opportunity</div><div className="text-[12px] font-semibold text-[#374151]">{BUSINESS_OPPORTUNITIES.find((o) => o.id === b.opportunityIds[0])?.title}</div></div>
                  <button onClick={() => onOpen("business-opportunity", b.opportunityIds[0])} className="text-[12px] font-bold text-[#4f46e5]">View →</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {mode === "businesses" && businessSubtab === "needs" && (
        <div className="space-y-4">
          {businessNeeds.map((o) => (
            <button key={o.id} onClick={() => onOpen("business-opportunity", o.id)} className="w-full text-left bg-white border border-gray-200 rounded-2xl p-5 hover:border-[#4f46e5]/35 hover:shadow-sm transition-all">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div><div className="text-[11px] uppercase tracking-widest font-bold text-[#4f46e5]">{o.relationshipType}</div><div className="text-[17px] font-extrabold text-[#0b0b0f] mt-1">{o.title}</div><div className="text-[12.5px] text-[#6b7280] mt-1">{o.businessName} · {o.sector} · {o.geography}</div></div>
                <div className="text-[11px] font-semibold bg-green-50 border border-green-200 text-green-700 px-2.5 py-1 rounded-full">{o.status}</div>
              </div>
              <p className="text-[13px] text-[#6b7280] mt-3 max-w-3xl">{o.need}</p>
            </button>
          ))}
        </div>
      )}

      {mode === "opportunities" && opportunitySubtab === "investors" && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {investors.map((i) => (
            <div key={i.id} className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-[#4f46e5]/35 hover:shadow-sm transition-all">
              <button onClick={() => onOpen("investor-profile", i.id)} className="w-full text-left">
                <div className="flex items-start justify-between gap-3"><div><div className="text-[16px] font-extrabold text-[#0b0b0f]">{i.name} <span className="text-[#4f46e5]">✓</span></div><div className="text-[11px] uppercase tracking-wide font-semibold text-[#6b7280]">{i.type} · {i.location}</div></div><span className="text-[10.5px] font-semibold text-[#6b7280] bg-gray-50 border border-gray-200 rounded-lg px-2 py-1">Updated {i.updated}</span></div>
                <p className="text-[13px] text-[#6b7280] leading-relaxed mt-3 min-h-14">{i.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">{i.interests.slice(0,3).map((x) => <Pill key={x}>{x}</Pill>)}</div>
              </button>
              {i.mandateIds.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between"><div><div className="text-[10px] font-bold text-[#4f46e5] uppercase tracking-wider">Open Mandate</div><div className="text-[12px] font-semibold text-[#374151]">{INVESTOR_MANDATES.find((m) => m.id === i.mandateIds[0])?.title}</div></div><button onClick={() => onOpen("mandate", i.mandateIds[0])} className="text-[12px] font-bold text-[#4f46e5]">View →</button></div>
              )}
            </div>
          ))}
        </div>
      )}

      {mode === "opportunities" && opportunitySubtab === "mandates" && (
        <div className="space-y-4">
          {mandates.map((m) => (
            <button key={m.id} onClick={() => onOpen("mandate", m.id)} className="w-full text-left bg-white border border-gray-200 rounded-2xl p-5 hover:border-[#4f46e5]/35 hover:shadow-sm transition-all">
              <div className="flex justify-between gap-4 flex-wrap"><div><div className="text-[11px] uppercase tracking-widest font-bold text-[#4f46e5]">{m.relationshipType}</div><div className="text-[17px] font-extrabold text-[#0b0b0f] mt-1">{m.title}</div><div className="text-[12.5px] text-[#6b7280] mt-1">{m.investorName} · {m.sectors.join(" / ")} · {m.geography}</div></div><span className="text-[11px] font-semibold bg-green-50 border border-green-200 text-green-700 px-2.5 py-1 rounded-full h-fit">{m.status}</span></div>
              <p className="text-[13px] text-[#6b7280] mt-3 max-w-3xl">{m.criteria}</p>
            </button>
          ))}
        </div>
      )}

      {count === 0 && <div className="py-20 text-center text-[#6b7280]"><div className="text-[15px] font-bold text-[#374151]">No published results match these filters</div><button onClick={() => { setSearch(""); setSector("All sectors"); setLocation("All locations"); }} className="text-[13px] font-semibold text-[#4f46e5] mt-2">Clear filters</button></div>}
    </div>
  );
}

function BusinessProfile({ id, onBack, onOpenOpportunity }: { id: string; onBack: () => void; onOpenOpportunity: (id: string) => void }) {
  const b = BUSINESS_PROFILES.find((x) => x.id === id) ?? BUSINESS_PROFILES[0];
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-7 md:py-9">
      <button onClick={onBack} className="text-[12.5px] font-semibold text-[#6b7280] hover:text-[#0b0b0f] mb-6">← Back to Business Profiles</button>
      <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
        <div className="flex items-start justify-between gap-5 flex-wrap">
          <div><div className="text-[26px] font-extrabold text-[#0b0b0f]">{b.name} {b.verified ? <span className="text-[#4f46e5]">✓</span> : null}</div><div className="text-[12px] uppercase tracking-wider text-[#6b7280] font-semibold mt-1">{b.sector} · {b.location}</div></div>
          <div className="text-[11.5px] font-semibold border border-gray-200 bg-gray-50 rounded-xl px-3 py-2">As of {b.asOf}</div>
        </div>
        <p className="text-[14px] text-[#6b7280] leading-relaxed mt-5 max-w-3xl">{b.description}</p>
        <div className="flex items-center gap-2 mt-5 flex-wrap"><button className="text-[12.5px] font-bold border border-gray-200 px-4 py-2.5 rounded-xl hover:border-[#4f46e5]/40">Save</button><button className="text-[12.5px] font-bold border border-gray-200 px-4 py-2.5 rounded-xl hover:border-[#4f46e5]/40">Watch</button><button className="text-[12.5px] font-semibold text-[#4f46e5] ml-auto">{b.website} ↗</button></div>
        <div className="grid sm:grid-cols-2 gap-5 mt-7 pt-7 border-t border-gray-100">
          <div><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Published revenue range</div><div className="text-[18px] font-extrabold text-[#0b0b0f] mt-1">{b.revenueRange}</div><div className="text-[11.5px] text-[#6b7280]">Point-in-time owner-published information</div></div>
          <div><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Published growth</div><div className="text-[18px] font-extrabold text-[#0b0b0f] mt-1">{b.growth}</div><div className="text-[11.5px] text-[#6b7280]">No live private workspace access</div></div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">{b.facts.map((f) => <Pill key={f}>{f}</Pill>)}</div>
        {b.opportunityIds.length > 0 && (
          <div className="mt-8 pt-7 border-t border-gray-100">
            <div className="flex items-center justify-between mb-3"><div className="text-[12px] font-bold text-[#0b0b0f]">Open Opportunities</div><span className="text-[11px] text-gray-400">{b.opportunityIds.length} open</span></div>
            {b.opportunityIds.map((oid) => { const o = BUSINESS_OPPORTUNITIES.find((x) => x.id === oid)!; return <button key={oid} onClick={() => onOpenOpportunity(oid)} className="w-full text-left border border-gray-200 rounded-xl p-4 hover:border-[#4f46e5]/35"><div className="text-[14px] font-extrabold text-[#0b0b0f]">{o.title}</div><div className="text-[12px] text-[#6b7280] mt-1">{o.relationshipType} · {o.geography} · {o.status}</div></button>; })}
          </div>
        )}
      </div>
      <div className="mt-4 text-[11.5px] text-[#6b7280] bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">Published profile only. Save/Watch are private. This page has no direct Send Proposal action; proposals begin from an eligible Business Opportunity.</div>
    </div>
  );
}

function BusinessOpportunity({ id, onBack, onProfile, onProposal, context }: { id: string; onBack: () => void; onProfile: (id: string) => void; onProposal: () => void; context: ViewerContext }) {
  const o = BUSINESS_OPPORTUNITIES.find((x) => x.id === id) ?? BUSINESS_OPPORTUNITIES[0];
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-7 md:py-9">
      <button onClick={onBack} className="text-[12.5px] font-semibold text-[#6b7280] mb-6">← Back to What businesses need</button>
      <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 flex-wrap"><div><div className="text-[11px] uppercase tracking-widest font-bold text-[#4f46e5]">Business Opportunity · {o.status}</div><h1 className="text-[26px] font-extrabold text-[#0b0b0f] mt-1">{o.title}</h1><button onClick={() => onProfile(o.businessId)} className="text-[13px] font-semibold text-[#4f46e5] mt-1">{o.businessName} →</button></div><div className="text-[11.5px] text-[#6b7280] bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">{o.version} · Updated {o.updated}</div></div>
        <div className="flex flex-wrap gap-2 mt-5"><Pill>{o.relationshipType}</Pill><Pill>{o.sector}</Pill><Pill>{o.geography}</Pill><Pill>Closes {o.closingDate}</Pill></div>
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <section><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">What the business needs</div><p className="text-[14px] text-[#374151] leading-relaxed mt-2">{o.need}</p></section>
          <section><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">What it wants to explore</div><p className="text-[14px] text-[#374151] leading-relaxed mt-2">{o.explore}</p></section>
        </div>
        <section className="mt-7 bg-gray-50 border border-gray-200 rounded-xl p-4"><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Indicative context</div><div className="text-[13px] font-semibold text-[#374151] mt-1">{o.indicative}</div><div className="text-[11.5px] text-[#6b7280] mt-1">Discovery context only; not an offer, valuation, financing approval or commitment.</div></section>
        <div className="mt-7"><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Published business context</div><div className="flex flex-wrap gap-2">{o.publishedFacts.map((f) => <Pill key={f}>{f}</Pill>)}</div></div>
        <div className="flex flex-wrap items-center gap-2 mt-8 pt-6 border-t border-gray-100"><button className="text-[12.5px] font-bold border border-gray-200 px-4 py-2.5 rounded-xl">Save</button><button className="text-[12.5px] font-bold border border-gray-200 px-4 py-2.5 rounded-xl">Watch</button><button onClick={() => onProfile(o.businessId)} className="text-[12.5px] font-semibold border border-gray-200 px-4 py-2.5 rounded-xl">View business profile</button>{context !== "nile-bakehouse" && <button onClick={onProposal} className="ml-auto text-[13px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-5 py-2.5 rounded-xl">Send Proposal</button>}</div>
      </div>
    </div>
  );
}

function InvestorProfile({ id, onBack, onMandate }: { id: string; onBack: () => void; onMandate: (id: string) => void }) {
  const i = INVESTOR_PROFILES.find((x) => x.id === id) ?? INVESTOR_PROFILES[0];
  const mandates = i.mandateIds.map((id) => INVESTOR_MANDATES.find((m) => m.id === id)).filter(Boolean) as typeof INVESTOR_MANDATES;
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-7 md:py-9">
      <button onClick={onBack} className="text-[12.5px] font-semibold text-[#6b7280] mb-6">← Back to Investors & Partners</button>
      <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
        <div className="flex items-start justify-between gap-5 flex-wrap"><div><h1 className="text-[27px] font-extrabold text-[#0b0b0f]">{i.name} <span className="text-[#4f46e5]">✓</span></h1><div className="text-[12px] uppercase tracking-wider text-[#6b7280] font-semibold mt-1">{i.type} · {i.location}</div></div><span className="text-[11.5px] font-semibold border border-gray-200 bg-gray-50 rounded-xl px-3 py-2">Updated {i.updated}</span></div>
        <p className="text-[14px] text-[#6b7280] leading-relaxed mt-5 max-w-3xl">{i.description}</p>
        <div className="flex items-center gap-2 mt-5 flex-wrap"><button className="text-[12.5px] font-bold border border-gray-200 px-4 py-2.5 rounded-xl">Save</button><button className="text-[12.5px] font-bold border border-gray-200 px-4 py-2.5 rounded-xl">Watch</button><button className="text-[12.5px] font-semibold text-[#4f46e5] ml-auto">{i.website} ↗</button></div>
        <div className="mt-8"><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Relationship interests</div><div className="flex flex-wrap gap-2">{i.interests.map((x) => <Pill key={x}>{x}</Pill>)}</div></div>
        <div className="grid sm:grid-cols-2 gap-6 mt-7"><div><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Sectors of interest</div><div className="space-y-1.5">{i.sectors.map((s) => <div key={s} className="text-[13px] font-semibold text-[#374151]">{s}</div>)}</div></div><div><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Geographies</div><div className="space-y-1.5">{i.geographies.map((s) => <div key={s} className="text-[13px] font-semibold text-[#374151]">{s}</div>)}</div></div></div>
        {mandates.length > 0 && (
          <div className="mt-8 pt-7 border-t border-gray-100"><div className="flex items-center justify-between mb-3"><div className="text-[12px] font-bold text-[#0b0b0f]">What they're looking for</div><span className="text-[11px] text-gray-400">{mandates.length} open mandate{mandates.length === 1 ? "" : "s"}</span></div><div className="space-y-2.5">{mandates.slice(0,3).map((m) => <button key={m.id} onClick={() => onMandate(m.id)} className="w-full text-left border border-gray-200 rounded-xl p-4 hover:border-[#4f46e5]/35"><div className="flex justify-between gap-3"><div><div className="text-[14px] font-extrabold text-[#0b0b0f]">{m.title}</div><div className="text-[12px] text-[#6b7280] mt-1">{m.sectors.join(" / ")} · {m.geography} · {m.status}</div></div><span className="text-[12px] font-bold text-[#4f46e5]">View →</span></div></button>)}</div></div>
        )}
        <div className="mt-8 pt-7 border-t border-gray-100"><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Factual marketplace activity</div>{i.conversations > 0 ? <div className="flex flex-wrap gap-5 text-[13px] text-[#374151]"><span><strong>{i.conversations}</strong> completed marketplace conversations</span>{i.responseBehavior && <span>{i.responseBehavior}</span>}<span>Member since {i.memberSince}</span></div> : <div className="text-[13px] text-[#6b7280]">Not enough history for response-behavior signals · Member since {i.memberSince}</div>}</div>
        <div className="mt-5"><VerificationNote /></div>
      </div>
    </div>
  );
}

function Mandate({ id, onBack, onProfile, onRespond, context }: { id: string; onBack: () => void; onProfile: (id: string) => void; onRespond: () => void; context: ViewerContext }) {
  const m = INVESTOR_MANDATES.find((x) => x.id === id) ?? INVESTOR_MANDATES[0];
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-7 md:py-9">
      <button onClick={onBack} className="text-[12.5px] font-semibold text-[#6b7280] mb-6">← Back to What they're looking for</button>
      <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 flex-wrap"><div><div className="text-[11px] uppercase tracking-widest font-bold text-[#4f46e5]">Investor Mandate · {m.status}</div><h1 className="text-[26px] font-extrabold text-[#0b0b0f] mt-1">{m.title}</h1><button onClick={() => onProfile(m.investorId)} className="text-[13px] font-semibold text-[#4f46e5] mt-1">{m.investorName} →</button></div><div className="text-[11.5px] text-[#6b7280] bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">{m.version} · Updated {m.updated}</div></div>
        <div className="flex flex-wrap gap-2 mt-5"><Pill>{m.relationshipType}</Pill>{m.sectors.map((s) => <Pill key={s}>{s}</Pill>)}<Pill>{m.geography}</Pill><Pill>Closes {m.closingDate}</Pill></div>
        <div className="grid md:grid-cols-2 gap-6 mt-8"><section><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">What they're looking for</div><p className="text-[14px] text-[#374151] leading-relaxed mt-2">{m.criteria}</p><div className="text-[12px] text-[#6b7280] mt-3">Business stage · {m.businessStage}</div></section><section><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">What the organization can provide</div><div className="mt-2 space-y-2">{m.provides.map((p) => <div key={p} className="text-[13px] text-[#374151] flex gap-2"><span className="text-[#4f46e5]">✓</span>{p}</div>)}</div></section></div>
        {m.indicativeRange && <div className="mt-7 bg-gray-50 border border-gray-200 rounded-xl p-4"><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Indicative preferred range</div><div className="text-[16px] font-extrabold text-[#0b0b0f] mt-1">{m.indicativeRange}</div><div className="text-[11.5px] text-[#6b7280] mt-1">Search/discovery context only. Not committed capital, funding approval or an investment offer.</div></div>}
        <div className="flex items-center gap-2 mt-8 pt-6 border-t border-gray-100 flex-wrap"><button className="text-[12.5px] font-bold border border-gray-200 px-4 py-2.5 rounded-xl">Save</button><button className="text-[12.5px] font-bold border border-gray-200 px-4 py-2.5 rounded-xl">Watch</button><button onClick={() => onProfile(m.investorId)} className="text-[12.5px] font-semibold border border-gray-200 px-4 py-2.5 rounded-xl">View investor / partner profile</button>{context === "nile-bakehouse" && <button onClick={onRespond} className="ml-auto text-[13px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-5 py-2.5 rounded-xl">Respond to Mandate</button>}</div>
      </div>
    </div>
  );
}

function ProposalComposer({ opportunityId, context, onBack, onSent }: { opportunityId: string; context: ViewerContext; onBack: () => void; onSent: () => void }) {
  const o = BUSINESS_OPPORTUNITIES.find((x) => x.id === opportunityId) ?? BUSINESS_OPPORTUNITIES[0];
  const [principal, setPrincipal] = useState(context === "abc-capital" ? "ABC Capital" : "Asmaa Dawood — Individual Investor");
  const [fit, setFit] = useState("We have regional distribution and partnership experience that may complement Nile Bakehouse's GCC expansion objective.");
  const [questions, setQuestions] = useState("Which GCC markets and channels are the highest priority for the first phase?");
  const [note, setNote] = useState("");
  const [reviewing, setReviewing] = useState(false);
  const [sent, setSent] = useState(false);

  if (sent) return <div className="max-w-2xl mx-auto px-4 md:px-6 py-12"><div className="bg-white border border-gray-200 rounded-2xl p-8 text-center"><div className="w-14 h-14 rounded-2xl bg-green-50 border border-green-200 text-green-600 flex items-center justify-center mx-auto text-2xl">✓</div><h1 className="text-[23px] font-extrabold text-[#0b0b0f] mt-4">Proposal sent</h1><p className="text-[13.5px] text-[#6b7280] mt-2">{o.businessName} can review your non-binding Proposal in its Marketplace Inbox.</p><div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-[12px] text-[#6b7280] mt-5">No conversation has started yet. An Opportunity Room exists only if the business chooses Start conversation.</div><button onClick={onSent} className="mt-6 text-[13px] font-bold bg-[#4f46e5] text-white px-5 py-3 rounded-xl">Back to Marketplace</button></div></div>;

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-7 md:py-9">
      <button onClick={onBack} className="text-[12.5px] font-semibold text-[#6b7280] mb-6">← Back to Opportunity</button>
      <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
        <div className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-widest">Send Proposal</div><h1 className="text-[24px] font-extrabold text-[#0b0b0f] mt-1">{o.title}</h1><div className="text-[12.5px] text-[#6b7280] mt-1">{o.businessName} · source {o.version}</div>
        <div className="mt-6"><label className="text-[12px] font-bold text-[#374151]">Who are you sending this Proposal as?</label><div className="mt-2 grid gap-2"><label className={`border rounded-xl p-3.5 flex items-center gap-3 cursor-pointer ${principal.startsWith("Asmaa") ? "border-[#4f46e5]/40 bg-[#4f46e5]/5" : "border-gray-200"}`}><input type="radio" checked={principal.startsWith("Asmaa")} onChange={() => setPrincipal("Asmaa Dawood — Individual Investor")} className="accent-[#4f46e5]"/><span className="text-[13px] font-semibold">Asmaa Dawood — Individual Investor</span></label><label className={`border rounded-xl p-3.5 flex items-center gap-3 cursor-pointer ${principal === "ABC Capital" ? "border-[#4f46e5]/40 bg-[#4f46e5]/5" : "border-gray-200"}`}><input type="radio" checked={principal === "ABC Capital"} onChange={() => setPrincipal("ABC Capital")} className="accent-[#4f46e5]"/><span className="text-[13px] font-semibold">ABC Capital — Organization Principal</span></label></div></div>
        <div className="grid gap-4 mt-6"><label className="text-[12px] font-bold text-[#374151]">Why we may be a fit<textarea value={fit} onChange={(e) => setFit(e.target.value)} rows={4} className="mt-1.5 w-full border border-gray-200 rounded-xl p-3 text-[13px] font-normal focus:outline-none focus:border-[#4f46e5]"/></label><label className="text-[12px] font-bold text-[#374151]">Questions for the business<textarea value={questions} onChange={(e) => setQuestions(e.target.value)} rows={3} className="mt-1.5 w-full border border-gray-200 rounded-xl p-3 text-[13px] font-normal focus:outline-none focus:border-[#4f46e5]"/></label><label className="text-[12px] font-bold text-[#374151]">Optional note<textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="mt-1.5 w-full border border-gray-200 rounded-xl p-3 text-[13px] font-normal focus:outline-none focus:border-[#4f46e5]"/></label></div>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mt-5 text-[11.5px] text-[#6b7280]">No investment amount, valuation, shares, payment details, transfer instructions or binding commitment are collected here.</div>
        {reviewing && <div className="mt-5 border border-[#4f46e5]/20 bg-[#4f46e5]/5 rounded-xl p-4"><div className="text-[12px] font-bold text-[#0b0b0f]">Ready to send as {principal}</div><div className="text-[11.5px] text-[#6b7280] mt-1">Send performs final identity/principal/listing/policy/duplicate checks. Continue did not send anything.</div></div>}
        <div className="flex gap-2 mt-6 justify-end"><button onClick={onBack} className="text-[12.5px] font-semibold border border-gray-200 px-4 py-2.5 rounded-xl">Cancel</button>{!reviewing ? <button onClick={() => setReviewing(true)} className="text-[13px] font-bold bg-[#4f46e5] text-white px-5 py-2.5 rounded-xl">Continue</button> : <button onClick={() => setSent(true)} className="text-[13px] font-bold bg-[#4f46e5] text-white px-5 py-2.5 rounded-xl">Send Proposal</button>}</div>
      </div>
    </div>
  );
}

function ResponseComposer({ mandateId, onBack, onSent }: { mandateId: string; onBack: () => void; onSent: () => void }) {
  const m = INVESTOR_MANDATES.find((x) => x.id === mandateId) ?? INVESTOR_MANDATES[0];
  const [reviewing, setReviewing] = useState(false);
  const [sent, setSent] = useState(false);
  if (sent) return <div className="max-w-2xl mx-auto px-4 md:px-6 py-12"><div className="bg-white border border-gray-200 rounded-2xl p-8 text-center"><div className="w-14 h-14 rounded-2xl bg-green-50 border border-green-200 text-green-600 flex items-center justify-center mx-auto text-2xl">✓</div><h1 className="text-[23px] font-extrabold text-[#0b0b0f] mt-4">Response sent</h1><p className="text-[13.5px] text-[#6b7280] mt-2">{m.investorName} can review Nile Bakehouse's Response in the shared Marketplace Inbox.</p><div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-[12px] text-[#6b7280] mt-5">No Room or private Snapshot was created automatically.</div><button onClick={onSent} className="mt-6 text-[13px] font-bold bg-[#4f46e5] text-white px-5 py-3 rounded-xl">Back to Marketplace</button></div></div>;
  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-7 md:py-9"><button onClick={onBack} className="text-[12.5px] font-semibold text-[#6b7280] mb-6">← Back to Mandate</button><div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8"><div className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-widest">Respond to Mandate</div><h1 className="text-[24px] font-extrabold text-[#0b0b0f] mt-1">{m.title}</h1><div className="text-[12.5px] text-[#6b7280] mt-1">Responding as Nile Bakehouse · source {m.version}</div><div className="grid gap-4 mt-6"><label className="text-[12px] font-bold text-[#374151]">Why we may be a fit<textarea defaultValue="Nile Bakehouse is an established food business with wholesale traction and an active regional distribution plan." rows={4} className="mt-1.5 w-full border border-gray-200 rounded-xl p-3 text-[13px] font-normal focus:outline-none focus:border-[#4f46e5]"/></label><label className="text-[12px] font-bold text-[#374151]">Questions<textarea defaultValue="Which operating milestones and geographies are most important in the first phase?" rows={3} className="mt-1.5 w-full border border-gray-200 rounded-xl p-3 text-[13px] font-normal focus:outline-none focus:border-[#4f46e5]"/></label><label className="flex items-start gap-3 border border-gray-200 rounded-xl p-4"><input type="checkbox" className="accent-[#4f46e5] mt-1"/><div><div className="text-[12.5px] font-bold text-[#374151]">Include selected already-published Business Profile facts</div><div className="text-[11.5px] text-[#6b7280]">No private Cash Path, Snapshot or workspace evidence is included automatically.</div></div></label></div>{reviewing && <div className="mt-5 border border-[#4f46e5]/20 bg-[#4f46e5]/5 rounded-xl p-4 text-[11.5px] text-[#6b7280]">Continue only performs prechecks and opens this final review. Send Response is the commit action.</div>}<div className="flex gap-2 mt-6 justify-end"><button onClick={onBack} className="text-[12.5px] font-semibold border border-gray-200 px-4 py-2.5 rounded-xl">Cancel</button>{!reviewing ? <button onClick={() => setReviewing(true)} className="text-[13px] font-bold bg-[#4f46e5] text-white px-5 py-2.5 rounded-xl">Continue</button> : <button onClick={() => setSent(true)} className="text-[13px] font-bold bg-[#4f46e5] text-white px-5 py-2.5 rounded-xl">Send Response</button>}</div></div></div>
  );
}

function PersonProfile({ context, onViewOrganization }: { context: ViewerContext; onViewOrganization: () => void }) {
  const org = context === "abc-capital";
  return <div className="max-w-3xl mx-auto px-4 md:px-6 py-8"><div className="bg-white border border-gray-200 rounded-2xl p-7"><div className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-widest">Marketplace Person Identity</div><h1 className="text-[25px] font-extrabold text-[#0b0b0f] mt-1">Asmaa Dawood</h1><div className="text-[12.5px] text-[#6b7280] mt-1">Identity verified ✓ · Member since 2026</div>{org ? <><div className="mt-7"><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Role / context</div><div className="text-[14px] font-bold text-[#374151] mt-1">Investment Director</div></div><div className="mt-5 bg-gray-50 border border-gray-200 rounded-xl p-4"><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Representing</div><div className="text-[16px] font-extrabold text-[#0b0b0f] mt-1">ABC Capital ✓</div><div className="text-[11.5px] text-[#6b7280]">Association verified</div><button onClick={onViewOrganization} className="text-[12.5px] font-bold text-[#4f46e5] mt-3">View ABC Capital →</button></div></> : <><div className="mt-7 bg-gray-50 border border-gray-200 rounded-xl p-4"><div className="text-[13px] font-extrabold text-[#0b0b0f]">Individual investor</div><div className="text-[11.5px] text-[#6b7280] mt-1">Person-owned participation context. No organization or workplace is implied.</div></div><div className="mt-6"><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Professional interests</div><div className="flex flex-wrap gap-2 mt-2"><Pill>Food & Beverage</Pill><Pill>Manufacturing</Pill><Pill>Growth opportunities</Pill></div></div></>}<div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4 text-[11.5px] text-amber-800">Email and phone are not displayed automatically. Individual investor does not mean accredited, qualified, suitable or proof of funds. There is no generic Connect, Follow or Message action; messaging begins only inside an active Opportunity Room.</div></div></div>;
}

function SavedWatching({ onOpen }: { onOpen: (item: typeof SAVED_ITEMS[number]) => void }) {
  const [tab, setTab] = useState<"saved" | "watching">("saved");
  const rows = SAVED_ITEMS.filter((x) => tab === "saved" || x.watched);
  return <div className="max-w-5xl mx-auto px-4 md:px-6 py-8"><div className="flex items-center justify-between mb-5"><div><div className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-widest">My Marketplace</div><h1 className="text-[26px] font-extrabold text-[#0b0b0f] mt-1">Saved & Watching</h1></div></div><div className="flex gap-2 mb-5"><button onClick={() => setTab("saved")} className={`text-[12.5px] font-bold px-4 py-2 rounded-xl ${tab === "saved" ? "bg-[#4f46e5] text-white" : "bg-white border border-gray-200"}`}>Saved</button><button onClick={() => setTab("watching")} className={`text-[12.5px] font-bold px-4 py-2 rounded-xl ${tab === "watching" ? "bg-[#4f46e5] text-white" : "bg-white border border-gray-200"}`}>Watching</button></div><div className="bg-white border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100">{rows.map((r) => <div key={r.id} className="p-5 flex items-center gap-4"><div className="flex-1"><div className="text-[11px] uppercase tracking-wide font-bold text-gray-400">{r.type}</div><div className="text-[14px] font-extrabold text-[#0b0b0f] mt-0.5">{r.label}</div><div className="text-[11.5px] text-[#6b7280] mt-0.5">{r.updated}</div></div><button onClick={() => onOpen(r)} className="text-[12px] font-bold text-[#4f46e5]">Open →</button><button className="text-[12px] font-semibold text-[#6b7280]">{r.watched ? "Unwatch" : "Watch"}</button><button className="text-[12px] font-semibold text-red-500">Remove</button></div>)}</div><div className="text-[11.5px] text-[#6b7280] mt-4">Save/Watch are private. Publishers are not notified and cannot see watcher/saver identities or counts.</div></div>;
}

function Inbox({ onStartRoom }: { onStartRoom: () => void }) {
  const [selected, setSelected] = useState(MARKETPLACE_INBOX[0]);
  const [declined, setDeclined] = useState<string[]>([]);
  return <div className="max-w-6xl mx-auto px-4 md:px-6 py-8"><div className="mb-5"><div className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-widest">My Marketplace</div><h1 className="text-[26px] font-extrabold text-[#0b0b0f] mt-1">Inbox</h1><p className="text-[13px] text-[#6b7280] mt-1">One Inbox for Proposals and Mandate Responses. No pre-conversation chat.</p></div><div className="grid md:grid-cols-[360px_1fr] gap-5"><div className="bg-white border border-gray-200 rounded-2xl overflow-hidden divide-y divide-gray-100">{MARKETPLACE_INBOX.map((row) => <button key={row.id} onClick={() => setSelected(row)} className={`w-full text-left p-4 ${selected.id === row.id ? "bg-[#4f46e5]/5" : "hover:bg-gray-50"}`}><div className="flex justify-between gap-2"><span className="text-[10.5px] font-bold uppercase tracking-wider text-[#4f46e5]">{row.type}</span><span className="text-[10.5px] text-gray-400">{row.received}</span></div><div className="text-[13.5px] font-extrabold text-[#0b0b0f] mt-1">{row.from}</div><div className="text-[11.5px] text-[#6b7280] mt-1 line-clamp-2">{row.source}</div></button>)}</div><div className="bg-white border border-gray-200 rounded-2xl p-6"><div className="flex items-start justify-between gap-3 flex-wrap"><div><div className="text-[11px] font-bold uppercase tracking-widest text-[#4f46e5]">{selected.type} · {declined.includes(selected.id) ? "Declined" : selected.status}</div><h2 className="text-[20px] font-extrabold text-[#0b0b0f] mt-1">{selected.from}</h2><div className="text-[12px] text-[#6b7280] mt-1">{selected.actor} · {selected.actorRole}</div></div><div className="text-[11px] text-[#6b7280] bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5">Source {selected.sourceVersion}</div></div><div className="mt-5"><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Source</div><div className="text-[13.5px] font-bold text-[#374151] mt-1">{selected.source}</div></div><div className="mt-5"><div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Submission</div><p className="text-[13.5px] text-[#374151] leading-relaxed mt-1">{selected.summary}</p></div><div className="mt-5 flex gap-2 flex-wrap"><button className="text-[12px] font-semibold border border-gray-200 px-3.5 py-2.5 rounded-xl">View source</button><button className="text-[12px] font-semibold border border-gray-200 px-3.5 py-2.5 rounded-xl">View person / organization</button></div>{!declined.includes(selected.id) && <div className="mt-7 pt-6 border-t border-gray-100 flex items-center gap-2 flex-wrap"><button onClick={onStartRoom} className="text-[13px] font-bold bg-[#4f46e5] text-white px-5 py-2.5 rounded-xl">Start conversation</button><button onClick={() => setDeclined((p) => [...p, selected.id])} className="text-[12.5px] font-semibold border border-gray-200 px-4 py-2.5 rounded-xl">Decline</button><button className="text-[12.5px] font-semibold text-red-500 px-4 py-2.5">Block / report</button></div>}</div></div></div>;
}

function Room() {
  const [messages, setMessages] = useState(["Thanks for reviewing our Proposal. Happy to clarify our GCC distribution experience.", "Thanks. We would like to understand your first-market recommendation and operating role."]);
  const [value, setValue] = useState("");
  const [closed, setClosed] = useState(false);
  return <div className="max-w-5xl mx-auto px-4 md:px-6 py-8"><div className="bg-white border border-gray-200 rounded-2xl overflow-hidden"><div className="p-5 border-b border-gray-100 flex items-start justify-between gap-4"><div><div className="text-[11px] font-bold uppercase tracking-widest text-[#4f46e5]">Opportunity Room · {closed ? "Closed" : "Active"}</div><h1 className="text-[20px] font-extrabold text-[#0b0b0f] mt-1">Nile Bakehouse × ABC Capital</h1><div className="text-[11.5px] text-[#6b7280] mt-1">Source: exact Proposal · Strategic distribution partnership v3</div></div><div className="flex gap-2"><button className="text-[12px] font-semibold border border-gray-200 px-3 py-2 rounded-lg">View source</button><button className="text-[12px] font-semibold border border-gray-200 px-3 py-2 rounded-lg">Room details</button></div></div><div className="p-6 space-y-4 bg-gray-50 min-h-72">{messages.map((m,i) => <div key={i} className={`max-w-[75%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${i%2===0 ? "bg-white border border-gray-200" : "bg-[#4f46e5] text-white ml-auto"}`}>{m}</div>)}</div>{!closed && <div className="p-4 border-t border-gray-100"><div className="flex gap-2"><input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Write a professional message…" className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-[13px] focus:outline-none focus:border-[#4f46e5]"/><button onClick={() => { if(value.trim()){setMessages((m)=>[...m,value.trim()]);setValue("");}}} className="bg-[#4f46e5] text-white text-[12.5px] font-bold px-4 rounded-xl">Send</button></div><div className="flex flex-wrap gap-3 mt-3"><button className="text-[12px] font-semibold text-[#4f46e5]">Schedule video</button><button className="text-[12px] font-semibold text-[#4f46e5]">Start video</button><button className="text-[12px] font-semibold text-[#4f46e5]">Share Business Snapshot</button><button onClick={() => setClosed(true)} className="ml-auto text-[12px] font-semibold text-[#6b7280]">Close room</button><button className="text-[12px] font-semibold text-red-500">Block / report</button></div></div>}</div><div className="mt-4 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[11.5px] text-[#6b7280]">Contact details are not shared automatically. Messages do not create committed funding, accepted valuation, payment state or transaction state.</div></div>;
}

function ManageMandates({ onOpenMandate }: { onOpenMandate: (id: string) => void }) {
  const [status, setStatus] = useState<Record<string,string>>({"mandate-food-growth":"Open","mandate-expansion":"Open"});
  return <div className="max-w-5xl mx-auto px-4 md:px-6 py-8"><div className="flex items-start justify-between gap-4 mb-6"><div><div className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-widest">ABC Capital</div><h1 className="text-[26px] font-extrabold text-[#0b0b0f] mt-1">Investor Mandates</h1><p className="text-[13px] text-[#6b7280] mt-1">Organization-owned Marketplace listings. Individual Investor context cannot publish a Mandate.</p></div><button className="text-[13px] font-bold bg-[#4f46e5] text-white px-5 py-2.5 rounded-xl">Create Mandate</button></div><div className="space-y-3">{INVESTOR_MANDATES.filter((m)=>m.investorId==="abc-capital").map((m) => <div key={m.id} className="bg-white border border-gray-200 rounded-2xl p-5"><div className="flex items-start justify-between gap-4 flex-wrap"><div><div className="text-[16px] font-extrabold text-[#0b0b0f]">{m.title}</div><div className="text-[12px] text-[#6b7280] mt-1">{m.relationshipType} · {m.geography} · {m.version}</div></div><span className={`text-[10.5px] font-bold px-2.5 py-1 rounded-full border ${status[m.id]==="Open"?"bg-green-50 text-green-700 border-green-200":"bg-gray-50 text-gray-600 border-gray-200"}`}>{status[m.id]}</span></div><div className="flex flex-wrap gap-2 mt-4"><button onClick={()=>onOpenMandate(m.id)} className="text-[12px] font-semibold border border-gray-200 px-3.5 py-2 rounded-xl">View published</button><button className="text-[12px] font-semibold border border-gray-200 px-3.5 py-2 rounded-xl">Manage</button>{status[m.id]==="Open"?<button onClick={()=>setStatus((s)=>({...s,[m.id]:"Paused"}))} className="text-[12px] font-semibold border border-gray-200 px-3.5 py-2 rounded-xl">Pause</button>:<button onClick={()=>setStatus((s)=>({...s,[m.id]:"Open"}))} className="text-[12px] font-semibold border border-gray-200 px-3.5 py-2 rounded-xl">Resume</button>}<button onClick={()=>setStatus((s)=>({...s,[m.id]:"Closed"}))} className="text-[12px] font-semibold text-red-500 px-3.5 py-2">Close</button></div></div>)}</div></div>;
}

export default function MarketplaceApp({ initialContext = "personal", onExit, onOpenBusinessWorkspace }: Props) {
  const [context, setContext] = useState<ViewerContext>(initialContext);
  const [view, setView] = useState<View>("discover");
  const [selectedBusiness, setSelectedBusiness] = useState("nile-bakehouse");
  const [selectedOpportunity, setSelectedOpportunity] = useState("opp-distribution");
  const [selectedInvestor, setSelectedInvestor] = useState("abc-capital");
  const [selectedMandate, setSelectedMandate] = useState("mandate-food-growth");
  const [history, setHistory] = useState<View[]>([]);

  const navigate = (next: View) => {
    setHistory((h) => [...h.slice(-8), view]);
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const back = (fallback: View = "discover") => {
    const copy = [...history];
    const prev = copy.pop();
    setHistory(copy);
    setView(prev ?? fallback);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const open = (next: View, id?: string) => {
    if (next === "business-profile" && id) setSelectedBusiness(id);
    if (next === "business-opportunity" && id) setSelectedOpportunity(id);
    if (next === "investor-profile" && id) setSelectedInvestor(id);
    if (next === "mandate" && id) setSelectedMandate(id);
    navigate(next);
  };

  const content = useMemo(() => {
    switch (view) {
      case "business-profile": return <BusinessProfile id={selectedBusiness} onBack={() => back()} onOpenOpportunity={(id) => open("business-opportunity", id)} />;
      case "business-opportunity": return <BusinessOpportunity id={selectedOpportunity} context={context} onBack={() => back()} onProfile={(id) => open("business-profile", id)} onProposal={() => navigate("proposal")} />;
      case "investor-profile": return <InvestorProfile id={selectedInvestor} onBack={() => back()} onMandate={(id) => open("mandate", id)} />;
      case "mandate": return <Mandate id={selectedMandate} context={context} onBack={() => back()} onProfile={(id) => open("investor-profile", id)} onRespond={() => navigate("response")} />;
      case "proposal": return <ProposalComposer opportunityId={selectedOpportunity} context={context} onBack={() => back()} onSent={() => setView("discover")} />;
      case "response": return <ResponseComposer mandateId={selectedMandate} onBack={() => back()} onSent={() => setView("discover")} />;
      case "saved": return <SavedWatching onOpen={(item) => { if(item.type === "Business") open("business-profile", "nile-bakehouse"); else if(item.type === "Investor & Partner") open("investor-profile", "abc-capital"); else open("mandate", "mandate-food-growth"); }} />;
      case "inbox": return <Inbox onStartRoom={() => navigate("rooms")} />;
      case "rooms": return <Room />;
      case "person-profile": return <PersonProfile context={context} onViewOrganization={() => open("investor-profile", "abc-capital")} />;
      case "manage-mandates": return <ManageMandates onOpenMandate={(id) => open("mandate", id)} />;
      default: return <Discovery onOpen={open} initialMode={context === "nile-bakehouse" ? "opportunities" : "businesses"} />;
    }
  }, [view, context, selectedBusiness, selectedOpportunity, selectedInvestor, selectedMandate, history]);

  return (
    <div className="min-h-screen bg-gray-50">
      <MarketplaceHeader context={context} onContext={setContext} onNavigate={navigate} onExit={onExit} onOpenBusinessWorkspace={onOpenBusinessWorkspace} />
      {content}
    </div>
  );
}
