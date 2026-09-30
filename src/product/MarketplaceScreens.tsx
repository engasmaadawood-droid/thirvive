import { useMemo, useState, type ReactNode } from "react";
import type { ActingContext, FocusFlow, ProductView } from "./types";
import { Badge, Button, Card, Icon, PageTitle } from "./ui";
import {
  BUSINESS,
  BUSINESS_OPPS,
  INBOX,
  INVESTOR_ORG,
  INVESTOR_ORGS,
  MANDATES,
  MARKET_BUSINESSES,
  MESSAGES,
  USER,
} from "./demoData";

type Props = {
  view: ProductView;
  setView: (v: ProductView) => void;
  setFocus: (f: FocusFlow) => void;
  actingContext: ActingContext;
  setActingContext: (c: ActingContext) => void;
};

type Mode = "businesses" | "opportunities";
type BusinessTab = "profiles" | "needs";
type OpportunityTab = "investors" | "mandates";

const SECTORS = ["All sectors", "Food & Beverage", "Food Manufacturing", "Manufacturing", "Retail", "Logistics"];
const LOCATIONS = ["All locations", "Egypt", "Cairo, Egypt", "Alexandria, Egypt", "Giza, Egypt", "UAE", "GCC", "MENA"];

function MarketplacePage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`min-h-[calc(100vh-56px)] bg-gray-50 ${className}`}>{children}</div>;
}

function Back({ onClick, label = "Back to Marketplace" }: { onClick: () => void; label?: string }) {
  return (
    <button onClick={onClick} className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#6b7280] hover:text-[#0b0b0f] mb-6 transition-colors">
      <Icon name="back" size={14} />
      {label}
    </button>
  );
}

function VerifiedMark({ label = "Organization identity verified" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-full">
      <Icon name="check" size={10} />
      {label}
    </span>
  );
}

function SaveWatch({ compact = false }: { compact?: boolean }) {
  const [saved, setSaved] = useState(false);
  const [watching, setWatching] = useState(false);
  return (
    <div className="flex gap-2 flex-wrap">
      <Button variant="secondary" className={compact ? "px-3 py-2" : ""} onClick={() => setSaved((v) => !v)}>
        <Icon name="save" size={14} /> {saved ? "Saved" : "Save"}
      </Button>
      <Button variant="secondary" className={compact ? "px-3 py-2" : ""} onClick={() => setWatching((v) => !v)}>
        <Icon name="watch" size={14} /> {watching ? "Watching" : "Watch"}
      </Button>
    </div>
  );
}

function SearchField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="relative mb-6">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><Icon name="search" size={18} /></span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search businesses, sectors, opportunities, investors or mandates…"
        className="w-full pl-11 pr-5 py-3.5 border border-gray-200 rounded-2xl text-[14px] text-[#0b0b0f] placeholder-gray-400 bg-white focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/10 transition-all shadow-sm"
      />
    </div>
  );
}

function SelectControl({ value, onChange, options }: { value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-[13px] font-medium text-[#374151] focus:outline-none focus:border-[#4f46e5] transition-colors"
    >
      {options.map((option) => <option key={option}>{option}</option>)}
    </select>
  );
}

function MarketplaceTrustBar() {
  const items = [
    { icon: "file", label: "Published-only discovery", sub: "Only owner-approved marketplace information appears" },
    { icon: "profile", label: "Private data stays private", sub: "Cash Path, connectors and private evidence never enter search" },
    { icon: "watch", label: "Save & Watch are private", sub: "Publishers are not told who saved or watched them" },
  ];
  return (
    <div className="mt-10 md:mt-14 bg-white border border-gray-200 rounded-2xl px-5 md:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 flex-wrap justify-center">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-3 min-w-[220px]">
          <div className="w-10 h-10 rounded-xl bg-[#4f46e5]/8 text-[#4f46e5] flex items-center justify-center flex-shrink-0"><Icon name={item.icon} size={18} /></div>
          <div>
            <div className="text-[13px] font-bold text-[#0b0b0f]">{item.label}</div>
            <div className="text-[12px] text-[#6b7280] leading-relaxed">{item.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
}


function InvestorHomeStat({ icon, label, value, note, tone = "indigo", onClick }: { icon: string; label: string; value: string; note: string; tone?: "indigo" | "green" | "blue" | "pink"; onClick?: () => void }) {
  const toneClass = {
    indigo: "bg-[#4f46e5]/10 text-[#4f46e5]",
    green: "bg-emerald-50 text-emerald-600",
    blue: "bg-sky-50 text-sky-600",
    pink: "bg-fuchsia-50 text-fuchsia-600",
  }[tone];
  const content = <>
    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${toneClass}`}><Icon name={icon} size={16} /></div>
    <div className="text-[10.5px] font-semibold uppercase tracking-wide text-gray-400 mt-4">{label}</div>
    <div className="text-[22px] font-extrabold text-[#0b0b0f] mt-0.5">{value}</div>
    <div className="text-[11px] text-gray-400 mt-0.5">{note}</div>
  </>;
  return onClick
    ? <button onClick={onClick} className="bg-white border border-gray-200 rounded-2xl p-4 text-left hover:border-[#4f46e5]/30 hover:shadow-sm transition-all">{content}</button>
    : <div className="bg-white border border-gray-200 rounded-2xl p-4 text-left">{content}</div>;
}

export function InvestorHome({ setView, setFocus, actingContext }: { setView: (v: ProductView) => void; setFocus: (f: FocusFlow) => void; actingContext: ActingContext }) {
  const organization = actingContext === "abc";
  const recentOpps = BUSINESS_OPPS.slice(0, 6);
  const abcMandates = MANDATES.filter((m) => m.org === "ABC Capital");

  if (organization) {
    return <MarketplacePage>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10 w-full">
        <div className="flex items-start justify-between gap-5 flex-wrap mb-6">
          <div>
            <div className="text-[10.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-2">My Marketplace · Organization</div>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="w-12 h-12 rounded-2xl bg-[#0f3440] text-white flex items-center justify-center text-[14px] font-extrabold">AC</div>
              <div><div className="flex items-center gap-2"><h1 className="text-[25px] md:text-[30px] font-extrabold tracking-tight text-[#0b0b0f]">ABC Capital</h1><Badge tone="green"><Icon name="check" size={10}/>Verified</Badge></div><div className="text-[12px] text-[#6b7280] mt-1">Investor / Opportunity Partner · Cairo, Egypt</div></div>
            </div>
            <p className="text-[13.5px] text-[#6b7280] max-w-2xl leading-relaxed mt-4">Manage your organization's Marketplace presence, Mandates, responses and active conversations. Marketplace activity remains separate from investment execution.</p>
          </div>
          <Button variant="secondary" onClick={() => setView("market-investor-profile")}>View organization profile</Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <InvestorHomeStat icon="opportunity" label="Mandates" value="3" note="2 open · 1 draft" tone="green" onClick={() => setView("manage-mandates")} />
          <InvestorHomeStat icon="file" label="Responses" value="6" note="3 new" tone="indigo" onClick={() => setView("market-inbox")} />
          <InvestorHomeStat icon="send" label="Inbox" value="2" note="Unread" tone="blue" onClick={() => setView("market-inbox")} />
          <InvestorHomeStat icon="users" label="Rooms" value="4" note="Active" tone="pink" onClick={() => setView("market-room")} />
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-5 items-start">
          <div className="space-y-5">
            <Card className="p-5 md:p-6">
              <div className="flex items-center justify-between gap-3 mb-4"><div><div className="text-[10.5px] font-semibold uppercase tracking-widest text-gray-400">Recent activity</div><h2 className="text-[17px] font-extrabold mt-1">What needs attention</h2></div><button onClick={() => setView("market-inbox")} className="text-[11.5px] font-semibold text-[#4f46e5]">View all</button></div>
              <div className="divide-y divide-gray-100">
                {[{icon:"file",title:"3 new responses to your Mandates",meta:"2 hours ago",go:"market-inbox" as ProductView},{icon:"send",title:"New message from Nile Bakehouse",meta:"5 hours ago",go:"market-room" as ProductView},{icon:"watch",title:"Red Sea Solar published an update",meta:"1 day ago",go:"market-saved" as ProductView}].map((a) => <button key={a.title} onClick={() => setView(a.go)} className="w-full flex items-center gap-3 py-3.5 text-left hover:bg-gray-50/70 rounded-lg px-1 transition-colors"><div className="w-9 h-9 rounded-xl bg-[#4f46e5]/8 text-[#4f46e5] flex items-center justify-center"><Icon name={a.icon} size={15}/></div><div className="flex-1"><div className="text-[12.5px] font-semibold text-[#111827]">{a.title}</div><div className="text-[10.5px] text-gray-400 mt-0.5">{a.meta}</div></div><Icon name="external" size={13}/></button>)}
              </div>
            </Card>

            <Card className="p-5 md:p-6">
              <div className="flex items-center justify-between gap-3 mb-4"><div><div className="text-[10.5px] font-semibold uppercase tracking-widest text-gray-400">Published Mandates</div><h2 className="text-[17px] font-extrabold mt-1">What ABC Capital is looking for</h2></div><button onClick={() => setView("manage-mandates")} className="text-[11.5px] font-semibold text-[#4f46e5]">Manage</button></div>
              <div className="grid md:grid-cols-2 gap-3">{abcMandates.map((m) => <button key={m.id} onClick={() => setView("market-investor-mandate")} className="text-left border border-gray-200 rounded-xl p-4 hover:border-[#4f46e5]/30 transition-colors"><div className="flex justify-between gap-3"><div><div className="text-[13px] font-extrabold">{m.title}</div><div className="text-[11px] text-gray-400 mt-1">{m.sector} · {m.geo}</div></div><Badge tone="green">{m.status}</Badge></div><div className="text-[11px] text-gray-500 mt-3 leading-relaxed">{m.description}</div></button>)}</div>
            </Card>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-20">
            <Card className="p-5"><div className="text-[10.5px] font-semibold uppercase tracking-widest text-gray-400 mb-3">Quick actions</div><div className="space-y-2"><Button className="w-full" onClick={() => setFocus("create-mandate")}><Icon name="plus" size={14}/>Create mandate</Button><Button variant="secondary" className="w-full" onClick={() => setView("marketplace")}><Icon name="market" size={14}/>Explore businesses</Button><Button variant="secondary" className="w-full" onClick={() => setView("manage-mandates")}>Manage mandates</Button><Button variant="secondary" className="w-full" onClick={() => setView("market-saved")}>View saved items</Button></div></Card>
            <Card className="p-5"><VerifiedMark/><p className="text-[11px] text-gray-500 leading-relaxed mt-3">Organization verification is an identity / representation signal only. It does not indicate accreditation, financial capacity, investment quality or recommendation.</p></Card>
          </aside>
        </div>
      </div>
    </MarketplacePage>;
  }

  return <MarketplacePage>
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10 w-full">
      <div className="flex items-start justify-between gap-5 flex-wrap mb-6"><div><div className="text-[10.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-2">My Marketplace · Individual investor</div><h1 className="text-[26px] md:text-[32px] font-extrabold tracking-tight text-[#0b0b0f]">Welcome back, {USER.name.split(" ")[0]}</h1><p className="text-[13.5px] text-[#6b7280] mt-2 max-w-2xl leading-relaxed">Your private Marketplace activity, watched updates and recent opportunities in one place. Your Individual Investor context is not a public people-search profile.</p></div><Button onClick={() => setView("marketplace")}><Icon name="search" size={14}/>Explore Marketplace</Button></div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
        <InvestorHomeStat icon="save" label="Saved & Watching" value="8" note="Items" tone="indigo" onClick={() => setView("market-saved")} />
        <InvestorHomeStat icon="send" label="Inbox" value="3" note="New messages" tone="pink" onClick={() => setView("market-inbox")} />
        <InvestorHomeStat icon="users" label="Rooms" value="2" note="Active" tone="green" onClick={() => setView("market-room")} />
        <InvestorHomeStat icon="watch" label="Watched updates" value="5" note="New updates" tone="blue" onClick={() => setView("market-saved")} />
      </div>

      <div className="flex items-center justify-between gap-3 mb-4"><div><div className="text-[10.5px] font-semibold uppercase tracking-widest text-gray-400">Recent opportunities</div><h2 className="text-[18px] font-extrabold mt-1">For you</h2></div><button onClick={() => setView("marketplace")} className="text-[11.5px] font-semibold text-[#4f46e5]">View all</button></div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recentOpps.map((op, index) => <button key={op.id} onClick={() => setView("market-business-opportunity")} className="bg-white border border-gray-200 rounded-2xl p-5 text-left hover:border-[#4f46e5]/30 hover:shadow-sm transition-all"><div className="flex items-center justify-between gap-3 mb-3"><Badge tone="green">{op.status}</Badge><Badge tone="green">{index % 2 === 0 ? "Updated Sep 2026" : "As of Aug 2026"}</Badge></div><div className="text-[15px] font-extrabold text-[#0b0b0f]">{op.title}</div><div className="text-[11.5px] text-gray-400 mt-1">{op.business} · {op.geo}</div><p className="text-[12px] text-gray-500 leading-relaxed mt-3">{op.description}</p><div className="flex items-center justify-between gap-3 mt-4 pt-4 border-t border-gray-100"><span className="text-[10.5px] text-gray-400">{op.relationship}</span><span className="text-[11.5px] font-semibold text-[#4f46e5]">View →</span></div></button>)}
      </div>
    </div>
  </MarketplacePage>;
}

export function MarketplaceHome({ setView }: { setView: (v: ProductView) => void }) {
  const [mode, setMode] = useState<Mode>("businesses");
  const [businessTab, setBusinessTab] = useState<BusinessTab>("profiles");
  const [oppTab, setOppTab] = useState<OpportunityTab>("investors");
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("All sectors");
  const [location, setLocation] = useState("All locations");

  const q = query.toLowerCase().trim();
  const locationMatch = (value: string) => location === "All locations" || value.toLowerCase().includes(location.toLowerCase());
  const sectorMatch = (value: string) => sector === "All sectors" || value.toLowerCase().includes(sector.toLowerCase());

  const businessResults = useMemo(
    () => MARKET_BUSINESSES.filter((x) => sectorMatch(x.sector) && locationMatch(x.location) && (!q || `${x.name} ${x.sector} ${x.location} ${x.description} ${x.opportunity}`.toLowerCase().includes(q))),
    [q, sector, location],
  );
  const opportunityResults = useMemo(
    () => BUSINESS_OPPS.filter((x) => sectorMatch(x.sector) && locationMatch(x.geo) && (!q || `${x.title} ${x.business} ${x.relationship} ${x.sector} ${x.geo} ${x.description}`.toLowerCase().includes(q))),
    [q, sector, location],
  );
  const investorResults = useMemo(
    () => INVESTOR_ORGS.filter((x) => (sector === "All sectors" || x.sectors.some((s) => sectorMatch(s))) && locationMatch(x.location) && (!q || `${x.name} ${x.location} ${x.sectors.join(" ")} ${x.interests.join(" ")} ${x.description}`.toLowerCase().includes(q))),
    [q, sector, location],
  );
  const mandateResults = useMemo(
    () => MANDATES.filter((x) => sectorMatch(x.sector) && locationMatch(x.geo) && (!q || `${x.title} ${x.org} ${x.relationship} ${x.sector} ${x.geo} ${x.description}`.toLowerCase().includes(q))),
    [q, sector, location],
  );

  const activeCount = mode === "businesses"
    ? businessTab === "profiles" ? businessResults.length : opportunityResults.length
    : oppTab === "investors" ? investorResults.length : mandateResults.length;

  const clearFilters = () => {
    setQuery("");
    setSector("All sectors");
    setLocation("All locations");
  };

  return (
    <MarketplacePage>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10 w-full">
        <div className="mb-7">
          <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-3">Marketplace</div>
          <h1 className="text-[26px] sm:text-[32px] md:text-[36px] font-extrabold tracking-tight text-[#0b0b0f] mb-3 leading-tight">
            Discover businesses and<br className="hidden sm:block" /> real opportunities
          </h1>
          <p className="text-[16px] text-[#6b7280] max-w-2xl leading-relaxed">
            Explore owner-published Business Profiles and Opportunities, or discover Investor & Partner organizations and their published Mandates. Private workspace data never enters Marketplace discovery.
          </p>
        </div>

        <SearchField value={query} onChange={setQuery} />

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <div className="flex bg-white border border-gray-200 rounded-xl p-1 gap-1">
            <button onClick={() => setMode("businesses")} className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-all ${mode === "businesses" ? "bg-[#4f46e5] text-white shadow-sm" : "text-[#6b7280] hover:text-[#0b0b0f]"}`}>Explore Businesses</button>
            <button onClick={() => setMode("opportunities")} className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-all ${mode === "opportunities" ? "bg-[#4f46e5] text-white shadow-sm" : "text-[#6b7280] hover:text-[#0b0b0f]"}`}>Explore Opportunities</button>
          </div>
          <SelectControl value={sector} onChange={setSector} options={SECTORS} />
          <SelectControl value={location} onChange={setLocation} options={LOCATIONS} />
        </div>

        <div className="flex items-center justify-between gap-4 border-b border-gray-200 mb-6 overflow-x-auto">
          <div className="flex gap-5 whitespace-nowrap">
            {mode === "businesses" ? (
              <>
                <button onClick={() => setBusinessTab("profiles")} className={`pb-3 text-[12.5px] font-bold border-b-2 transition-colors ${businessTab === "profiles" ? "border-[#4f46e5] text-[#4f46e5]" : "border-transparent text-[#6b7280] hover:text-[#0b0b0f]"}`}>Business Profiles</button>
                <button onClick={() => setBusinessTab("needs")} className={`pb-3 text-[12.5px] font-bold border-b-2 transition-colors ${businessTab === "needs" ? "border-[#4f46e5] text-[#4f46e5]" : "border-transparent text-[#6b7280] hover:text-[#0b0b0f]"}`}>What businesses need</button>
              </>
            ) : (
              <>
                <button onClick={() => setOppTab("investors")} className={`pb-3 text-[12.5px] font-bold border-b-2 transition-colors ${oppTab === "investors" ? "border-[#4f46e5] text-[#4f46e5]" : "border-transparent text-[#6b7280] hover:text-[#0b0b0f]"}`}>Investors & Partners</button>
                <button onClick={() => setOppTab("mandates")} className={`pb-3 text-[12.5px] font-bold border-b-2 transition-colors ${oppTab === "mandates" ? "border-[#4f46e5] text-[#4f46e5]" : "border-transparent text-[#6b7280] hover:text-[#0b0b0f]"}`}>What they're looking for</button>
              </>
            )}
          </div>
          <span className="pb-3 text-[12px] text-[#6b7280] whitespace-nowrap">{activeCount} result{activeCount === 1 ? "" : "s"}</span>
        </div>

        {mode === "businesses" && businessTab === "profiles" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {businessResults.map((biz) => (
              <div key={biz.name} className="bg-white border border-gray-200 rounded-2xl p-6 text-left hover:border-[#4f46e5]/40 hover:shadow-md transition-all group">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[16px] font-extrabold text-[#0b0b0f] leading-tight">{biz.name}</span>
                      {biz.verified && <span title="Organization identity verified" className="w-5 h-5 rounded-full bg-[#4f46e5] flex items-center justify-center flex-shrink-0 text-white"><Icon name="check" size={10} /></span>}
                    </div>
                    <div className="text-[11px] font-semibold text-[#6b7280] uppercase tracking-wide">{biz.sector} · {biz.location}</div>
                  </div>
                  <span className="text-[10.5px] font-semibold text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-lg whitespace-nowrap">As of {biz.asOf}</span>
                </div>

                <p className="text-[13px] text-[#6b7280] leading-relaxed mb-4 min-h-[58px]">{biz.description}</p>

                {(biz.revenue || biz.growth) && (
                  <div className="flex items-center gap-4 mb-4">
                    {biz.revenue && <div><div className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wide">Revenue range</div><div className="text-[13px] font-bold text-[#0b0b0f]">{biz.revenue}</div></div>}
                    {biz.revenue && biz.growth && <div className="w-px h-8 bg-gray-100" />}
                    {biz.growth && <div><div className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wide">Growth</div><div className="text-[13px] font-bold text-green-600">{biz.growth}</div></div>}
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 mb-4">
                  <span className="text-[11px] font-medium bg-gray-50 border border-gray-200 text-[#374151] px-2.5 py-1 rounded-lg">Owner-published</span>
                  <span className="text-[11px] font-medium bg-gray-50 border border-gray-200 text-[#374151] px-2.5 py-1 rounded-lg">Point-in-time</span>
                  {biz.verified && <span className="text-[11px] font-medium bg-gray-50 border border-gray-200 text-[#374151] px-2.5 py-1 rounded-lg">Identity verified</span>}
                </div>

                {biz.opportunity && (
                  <div className="border-t border-gray-100 pt-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[10.5px] font-semibold text-[#4f46e5] uppercase tracking-wide mb-0.5">Open opportunity</div>
                      <div className="text-[12.5px] font-bold text-[#0b0b0f]">{biz.opportunity}</div>
                    </div>
                    <button onClick={() => setView("market-business-opportunity")} className="w-8 h-8 rounded-xl bg-[#4f46e5]/8 flex items-center justify-center text-[#4f46e5] hover:bg-[#4f46e5] hover:text-white transition-all" aria-label={`Open ${biz.opportunity}`}><span className="text-[18px] leading-none">›</span></button>
                  </div>
                )}

                <button onClick={() => setView("market-business-profile")} className="mt-4 text-[12.5px] font-semibold text-[#4f46e5] hover:text-[#4338ca] inline-flex items-center gap-1.5">Open business profile <span>→</span></button>
              </div>
            ))}
          </div>
        )}

        {mode === "businesses" && businessTab === "needs" && (
          <div className="space-y-4">
            {opportunityResults.map((opp) => (
              <div key={opp.id} className="w-full bg-white border border-gray-200 rounded-2xl p-5 md:p-6 text-left hover:border-[#4f46e5]/40 hover:shadow-md transition-all group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-widest">{opp.relationship}</span>
                    <Badge tone="green">{opp.status}</Badge>
                  </div>
                  <div className="text-[16px] md:text-[17px] font-extrabold text-[#0b0b0f] mb-1">{opp.title}</div>
                  <div className="text-[12px] font-semibold text-[#6b7280] mb-2">{opp.business}</div>
                  <p className="text-[13px] md:text-[13.5px] text-[#6b7280] leading-relaxed mb-3">{opp.description}</p>
                  <div className="flex items-center gap-3 flex-wrap text-[12px] text-[#6b7280]"><span>{opp.sector}</span><span>·</span><span>{opp.geo}</span><span>·</span><span>Closes {opp.closing}</span></div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end gap-3 flex-shrink-0">
                  <button onClick={() => setView("market-business-opportunity")} className="text-[13px] font-bold bg-[#4f46e5] text-white px-5 py-2.5 rounded-xl hover:bg-[#4338ca] transition-colors flex items-center gap-2 whitespace-nowrap">View details <span>›</span></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {mode === "opportunities" && oppTab === "investors" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {investorResults.map((org) => (
              <div key={org.name} className="bg-white border border-gray-200 rounded-2xl p-6 text-left hover:border-[#4f46e5]/40 hover:shadow-md transition-all group">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[16px] font-extrabold text-[#0b0b0f] leading-tight">{org.name}</span>
                      {org.verified && <span title="Organization identity verified" className="w-5 h-5 rounded-full bg-[#4f46e5] flex items-center justify-center flex-shrink-0 text-white"><Icon name="check" size={10} /></span>}
                    </div>
                    <div className="text-[11px] font-semibold text-[#6b7280] uppercase tracking-wide">Investor / Opportunity Partner · {org.location}</div>
                  </div>
                  <span className="text-[10.5px] font-semibold text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-lg whitespace-nowrap">Updated {org.updated}</span>
                </div>

                <p className="text-[13px] text-[#6b7280] leading-relaxed mb-4 min-h-[58px]">{org.description}</p>

                <div className="mb-4">
                  <div className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Interests</div>
                  <div className="flex flex-wrap gap-1.5">{org.interests.slice(0, 3).map((interest) => <span key={interest} className="text-[11px] font-medium bg-gray-50 border border-gray-200 text-[#374151] px-2.5 py-1 rounded-lg">{interest}</span>)}</div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">{org.sectors.slice(0, 3).map((s) => <span key={s} className="text-[11px] font-medium bg-[#4f46e5]/5 border border-[#4f46e5]/15 text-[#4f46e5] px-2.5 py-1 rounded-lg">{s}</span>)}</div>

                {org.mandates > 0 && (
                  <div className="border-t border-gray-100 pt-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[10.5px] font-semibold text-[#4f46e5] uppercase tracking-wide mb-0.5">What they're looking for</div>
                      <div className="text-[12.5px] font-bold text-[#0b0b0f]">{org.mandates} open mandate{org.mandates > 1 ? "s" : ""}</div>
                    </div>
                    <button onClick={() => setView("market-investor-mandate")} className="w-8 h-8 rounded-xl bg-[#4f46e5]/8 flex items-center justify-center text-[#4f46e5] hover:bg-[#4f46e5] hover:text-white transition-all" aria-label="Open mandate"><span className="text-[18px] leading-none">›</span></button>
                  </div>
                )}

                <button onClick={() => setView("market-investor-profile")} className="mt-4 text-[12.5px] font-semibold text-[#4f46e5] hover:text-[#4338ca] inline-flex items-center gap-1.5">Open organization profile <span>→</span></button>
              </div>
            ))}
          </div>
        )}

        {mode === "opportunities" && oppTab === "mandates" && (
          <div className="space-y-4">
            {mandateResults.map((mandate) => (
              <div key={mandate.id} className="w-full bg-white border border-gray-200 rounded-2xl p-5 md:p-6 text-left hover:border-[#4f46e5]/40 hover:shadow-md transition-all group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-2"><span className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-widest">{mandate.relationship}</span><Badge tone="green">{mandate.status}</Badge></div>
                  <div className="text-[16px] md:text-[17px] font-extrabold text-[#0b0b0f] mb-1">{mandate.title}</div>
                  <div className="text-[12px] font-semibold text-[#6b7280] mb-2">{mandate.org}</div>
                  <p className="text-[13px] md:text-[13.5px] text-[#6b7280] leading-relaxed mb-3">{mandate.description}</p>
                  <div className="flex items-center gap-3 flex-wrap text-[12px] text-[#6b7280]"><span>{mandate.sector}</span><span>·</span><span>{mandate.geo}</span><span>·</span><span>Closes {mandate.closing}</span>{mandate.range && <><span>·</span><span>{mandate.range} indicative</span></>}</div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end gap-3 flex-shrink-0">
                  <button onClick={() => setView("market-investor-mandate")} className="text-[13px] font-bold bg-[#4f46e5] text-white px-5 py-2.5 rounded-xl hover:bg-[#4338ca] transition-colors flex items-center gap-2 whitespace-nowrap">View mandate <span>›</span></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeCount === 0 && (
          <div className="py-20 text-center text-gray-400 bg-white border border-gray-200 rounded-2xl">
            <div className="mx-auto mb-4 opacity-40 w-10 h-10 flex items-center justify-center"><Icon name="search" size={40} /></div>
            <p className="text-[15px] font-semibold text-gray-500">No results found</p>
            <p className="text-[13px] mt-1 mb-4">Try adjusting your search or filters.</p>
            <button onClick={clearFilters} className="text-[13px] font-semibold text-[#4f46e5]">Clear filters</button>
          </div>
        )}

        <MarketplaceTrustBar />
      </div>
    </MarketplacePage>
  );
}

export function PublishedBusinessProfile({ setView }: { setView: (v: ProductView) => void }) {
  return (
    <MarketplacePage>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <Back onClick={() => setView("marketplace")} label="Back to Business Profiles" />
        <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
          <div className="space-y-5">
            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-[24px] md:text-[30px] font-extrabold tracking-tight text-[#0b0b0f]">{BUSINESS.name}</h1>
                    <span className="w-6 h-6 rounded-full bg-[#4f46e5] flex items-center justify-center text-white"><Icon name="check" size={12} /></span>
                  </div>
                  <div className="text-[11px] font-semibold text-[#6b7280] uppercase tracking-wide mt-1">{BUSINESS.sector} · {BUSINESS.location}</div>
                </div>
                <span className="text-[11px] font-semibold text-gray-500 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg">Business information current as of Aug 2026</span>
              </div>
              <p className="text-[15px] text-[#6b7280] leading-relaxed mt-5 max-w-2xl">{BUSINESS.description}</p>
              <div className="mt-5"><SaveWatch /></div>
            </section>

            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-5">Published business context</div>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  ["Revenue range", "EGP 4M–5M / yr", "Owner-published"],
                  ["Growth", "+11% YoY", "Published calculation"],
                  ["Operating geography", "Egypt · GCC", "Owner-published"],
                ].map(([label, value, note]) => (
                  <div key={label} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4">
                    <div className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wide">{label}</div>
                    <div className="text-[16px] font-extrabold text-[#0b0b0f] mt-1">{value}</div>
                    <div className="text-[10.5px] text-gray-400 mt-1">{note}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
                <div>
                  <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest">Open business opportunity</div>
                  <h2 className="text-[19px] font-extrabold text-[#0b0b0f] mt-1">Strategic distribution partnership</h2>
                </div>
                <Badge tone="green">Open</Badge>
              </div>
              <p className="text-[13px] text-[#6b7280] leading-relaxed">Commercial partnership · Egypt / GCC. Open the specific Business Opportunity to review its published scope and, when eligible, send a Proposal.</p>
              <button onClick={() => setView("market-business-opportunity")} className="mt-4 text-[13px] font-semibold text-[#4f46e5] hover:text-[#4338ca] inline-flex items-center gap-1.5">View opportunity <span>→</span></button>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-20">
            <div className="bg-white border border-[#4f46e5]/30 rounded-2xl p-6 shadow-sm">
              <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-2">Interested?</div>
              <h2 className="text-[18px] font-extrabold text-[#0b0b0f] mb-3">Start from a specific opportunity</h2>
              <p className="text-[13px] text-[#6b7280] leading-relaxed mb-5">Thirvive does not use generic cold messaging from a Business Profile. Open an eligible Business Opportunity first.</p>
              <Button className="w-full" onClick={() => setView("market-business-opportunity")}>View business opportunities</Button>
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-3">Published-only boundary</div>
              <p className="text-[12.5px] text-[#6b7280] leading-relaxed">Live Cash Path, Data Health, connectors, private evidence, private RAG access and the private Business Workspace are not exposed here.</p>
            </div>
          </aside>
        </div>
      </div>
    </MarketplacePage>
  );
}

export function BusinessOpportunityDetail({ setView, setFocus, actingContext }: { setView: (v: ProductView) => void; setFocus: (f: FocusFlow) => void; actingContext: ActingContext }) {
  const opp = BUSINESS_OPPS[0];
  return (
    <MarketplacePage>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <Back onClick={() => setView("marketplace")} label="Back to What businesses need" />
        <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
          <div className="space-y-5">
            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="flex items-center gap-2 flex-wrap mb-3"><span className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-widest">{opp.relationship}</span><Badge tone="green">{opp.status}</Badge><Badge tone="gray">Published version v3</Badge></div>
              <h1 className="text-[24px] md:text-[30px] font-extrabold tracking-tight text-[#0b0b0f] mb-1">{opp.title}</h1>
              <button onClick={() => setView("market-business-profile")} className="text-[13px] font-semibold text-[#4f46e5] hover:text-[#4338ca]">{opp.business} →</button>
              <p className="text-[15px] text-[#6b7280] leading-relaxed mt-5">{opp.description}</p>
              <div className="grid sm:grid-cols-3 gap-3 mt-6">
                {[['Sector', opp.sector], ['Geography', opp.geo], ['Closing date', opp.closing]].map(([label, value]) => <div key={label} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5"><div className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wide">{label}</div><div className="text-[13.5px] font-extrabold text-[#0b0b0f] mt-1">{value}</div></div>)}
              </div>
              <div className="mt-5"><SaveWatch /></div>
            </section>

            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4">What the business needs</div>
              <p className="text-[14px] text-[#374151] leading-relaxed">A regional distribution partner with food-retail access and operating capability across GCC markets, with a focus on market entry, logistics coordination and channel development.</p>
              <div className="mt-5 bg-[#4f46e5]/5 border border-[#4f46e5]/15 rounded-xl px-5 py-4">
                <div className="text-[10.5px] font-bold text-[#4f46e5] uppercase tracking-wide">Indicative context</div>
                <div className="text-[13px] font-semibold text-[#374151] mt-1">Commercial scope discussed after mutual conversation.</div>
                <div className="text-[11.5px] text-[#6b7280] mt-1">Discovery context only; not an offer, valuation, financing approval or commitment.</div>
              </div>
            </section>

            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-5">Published business evidence</div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[['Revenue range', 'EGP 4M–5M / yr'], ['Growth', '+11% YoY'], ['Business information', 'Current as of Aug 2026'], ['Source scope', 'Owner-published facts only']].map(([label, value]) => <div key={label} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5"><div className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wide">{label}</div><div className="text-[14px] font-extrabold text-[#0b0b0f] mt-1">{value}</div></div>)}
              </div>
            </section>

            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-5">How the relationship starts</div>
              <div className="space-y-4">
                {[
                  ["1", "Send a Proposal", "Choose the exact acting Principal when required, review the Proposal, then explicitly send it."],
                  ["2", "Business reviews it in Marketplace Inbox", "No conversation starts automatically and no private contact information is revealed."],
                  ["3", "Business starts the conversation", "Start conversation creates or reuses one governed Opportunity Room after current eligibility checks."],
                  ["4", "Share deeper evidence only when chosen", "A Business Snapshot can be shared later through a separate controlled ShareGrant."],
                ].map(([step, title, body]) => <div key={step} className="flex items-start gap-4"><div className="w-7 h-7 rounded-full bg-[#4f46e5]/10 border border-[#4f46e5]/20 flex items-center justify-center text-[12px] font-bold text-[#4f46e5] flex-shrink-0">{step}</div><div><div className="text-[13.5px] font-bold text-[#0b0b0f]">{title}</div><div className="text-[12.5px] text-[#6b7280] leading-relaxed">{body}</div></div></div>)}
              </div>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-20">
            <div className="bg-white border border-[#4f46e5]/30 rounded-2xl p-6 shadow-sm">
              <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-2">Interested?</div>
              <h2 className="text-[18px] font-extrabold text-[#0b0b0f] mb-3">Send a Proposal</h2>
              <p className="text-[13px] text-[#6b7280] leading-relaxed mb-5">Acting as <b>{actingContext === "personal" ? `${USER.name} · Individual Investor` : actingContext === "abc" ? "ABC Capital" : actingContext === "nile" ? "Nile Bakehouse" : "Advisor context"}</b>. The exact acting context is rechecked before Send.</p>
              <Button className="w-full" onClick={() => setFocus("send-proposal")}><Icon name="send" size={14} />Send proposal</Button>
              <button onClick={() => setView("market-business-profile")} className="w-full text-[13px] font-semibold border border-gray-200 text-[#6b7280] hover:text-[#0b0b0f] hover:border-gray-300 py-3 rounded-xl transition-colors mt-3">View business profile</button>
              <div className="mt-4 pt-4 border-t border-gray-100 space-y-2 text-[12px] text-[#6b7280]"><div className="flex gap-2"><span className="text-[#4f46e5]">✓</span>No investment/payment transaction is executed here</div><div className="flex gap-2"><span className="text-[#4f46e5]">✓</span>Proposal sent ≠ conversation started</div><div className="flex gap-2"><span className="text-[#4f46e5]">✓</span>Private workspace data stays private</div></div>
            </div>
          </aside>
        </div>
      </div>
    </MarketplacePage>
  );
}

export function InvestorOrganizationProfile({ setView }: { setView: (v: ProductView) => void }) {
  return (
    <MarketplacePage>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <Back onClick={() => setView("marketplace")} label="Back to Investors & Partners" />
        <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
          <div className="space-y-5">
            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 flex-wrap"><h1 className="text-[24px] md:text-[30px] font-extrabold tracking-tight text-[#0b0b0f]">{INVESTOR_ORG.name}</h1><span className="w-6 h-6 rounded-full bg-[#4f46e5] flex items-center justify-center text-white"><Icon name="check" size={12} /></span></div>
                  <div className="text-[11px] font-semibold text-[#6b7280] uppercase tracking-wide mt-1">Investor / Opportunity Partner · {INVESTOR_ORG.location}</div>
                </div>
                <span className="text-[11px] font-semibold text-gray-500 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg">Updated {INVESTOR_ORG.updated}</span>
              </div>
              <p className="text-[15px] text-[#6b7280] leading-relaxed mt-5">{INVESTOR_ORG.description}</p>
              <div className="flex items-center justify-between gap-3 flex-wrap mt-5"><SaveWatch /><a href={`https://${INVESTOR_ORG.website}`} target="_blank" rel="noreferrer" className="text-[12.5px] font-semibold text-[#4f46e5] inline-flex items-center gap-1.5">{INVESTOR_ORG.website}<Icon name="external" size={13} /></a></div>
            </section>

            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4">Relationship interests</div>
              <div className="flex flex-wrap gap-2">{["Investment opportunities", "Strategic partnerships", "Commercial partnerships"].map((x) => <span key={x} className="text-[12px] font-medium bg-[#4f46e5]/5 border border-[#4f46e5]/15 text-[#4f46e5] px-3 py-1.5 rounded-lg">{x}</span>)}</div>
              <div className="grid sm:grid-cols-2 gap-8 mt-7 pt-6 border-t border-gray-100"><div><div className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Sectors of interest</div><div className="text-[13.5px] text-[#374151] leading-7">Food & Beverage<br />Manufacturing<br />Retail</div></div><div><div className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Geographies</div><div className="text-[13.5px] text-[#374151] leading-7">Egypt<br />MENA<br />GCC</div></div></div>
            </section>

            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="flex items-center justify-between gap-3 mb-4"><div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest">What they're looking for</div><span className="text-[12px] text-[#6b7280]">2 open mandates</span></div>
              <div className="space-y-3">{MANDATES.map((m) => <button key={m.id} onClick={() => setView("market-investor-mandate")} className="w-full text-left border border-gray-200 rounded-xl p-4 hover:border-[#4f46e5]/35 hover:bg-[#4f46e5]/[0.02] transition-colors"><div className="flex justify-between gap-4"><div><div className="text-[14px] font-extrabold text-[#0b0b0f]">{m.title}</div><div className="text-[12px] text-[#6b7280] mt-1">{m.sector} · {m.geo} · {m.status}</div></div><span className="text-[12px] font-bold text-[#4f46e5] whitespace-nowrap">View →</span></div></button>)}</div>
            </section>

            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-5">Factual marketplace activity</div>
              <div className="grid sm:grid-cols-3 gap-4"><div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4"><div className="text-[13px] font-extrabold">Organization verified</div><div className="text-[11px] text-gray-400 mt-1">Identity / representation</div></div><div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4"><div className="text-[13px] font-extrabold">11 conversations</div><div className="text-[11px] text-gray-400 mt-1">Completed marketplace conversations</div></div><div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-4"><div className="text-[13px] font-extrabold">Usually responds within 3 days</div><div className="text-[11px] text-gray-400 mt-1">Qualified history</div></div></div>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-20">
            <div className="bg-white border border-gray-200 rounded-2xl p-5"><VerifiedMark /><p className="text-[12px] text-[#6b7280] leading-relaxed mt-3">Verification confirms organization identity / representation only. It does not indicate accreditation, investment quality, financial capacity or Thirvive endorsement.</p></div>
            <div className="bg-white border border-[#4f46e5]/30 rounded-2xl p-6 shadow-sm"><div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-2">Want to engage?</div><h2 className="text-[18px] font-extrabold text-[#0b0b0f] mb-3">Open a specific Mandate</h2><p className="text-[13px] text-[#6b7280] leading-relaxed mb-5">There is no generic Respond or Message action on an organization profile. Responses begin from a specific published Mandate.</p><Button className="w-full" onClick={() => setView("market-investor-mandate")}>View a mandate</Button></div>
          </aside>
        </div>
      </div>
    </MarketplacePage>
  );
}

export function InvestorMandateDetail({ setView, setFocus, actingContext }: { setView: (v: ProductView) => void; setFocus: (f: FocusFlow) => void; actingContext: ActingContext }) {
  const mandate = MANDATES[0];
  return (
    <MarketplacePage>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <Back onClick={() => setView("marketplace")} label="Back to What they're looking for" />
        <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
          <div className="space-y-5">
            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="flex items-center gap-2 flex-wrap mb-3"><span className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-widest">{mandate.relationship}</span><Badge tone="green">{mandate.status}</Badge><Badge tone="gray">Published version v2</Badge></div>
              <h1 className="text-[24px] md:text-[30px] font-extrabold tracking-tight text-[#0b0b0f] mb-1">{mandate.title}</h1>
              <button onClick={() => setView("market-investor-profile")} className="text-[13px] font-semibold text-[#4f46e5] hover:text-[#4338ca]">{mandate.org} →</button>
              <p className="text-[15px] text-[#6b7280] leading-relaxed mt-5">{mandate.description}</p>
              <div className="grid sm:grid-cols-4 gap-3 mt-6">{[['Sector', mandate.sector], ['Geography', mandate.geo], ['Business stage', mandate.stage], ['Closing date', mandate.closing]].map(([label, value]) => <div key={label} className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5"><div className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wide">{label}</div><div className="text-[13px] font-extrabold text-[#0b0b0f] mt-1">{value}</div></div>)}</div>
              <div className="mt-5"><SaveWatch /></div>
            </section>

            <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7">
              <div className="grid md:grid-cols-2 gap-7"><div><div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-3">What they're looking for</div><p className="text-[14px] text-[#374151] leading-relaxed">{mandate.description}</p></div><div><div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-3">What the organization can provide</div><div className="space-y-2">{mandate.provide.split(" · ").map((p) => <div key={p} className="flex items-start gap-2 text-[13px] text-[#374151]"><span className="text-[#4f46e5]">✓</span>{p}</div>)}</div></div></div>
              <div className="mt-6 bg-[#4f46e5]/5 border border-[#4f46e5]/15 rounded-xl px-5 py-4"><div className="text-[10.5px] font-bold text-[#4f46e5] uppercase tracking-wide">Indicative preferred range</div><div className="text-[18px] font-extrabold text-[#0b0b0f] mt-1">{mandate.range}</div><div className="text-[11.5px] text-[#6b7280] mt-1">Search/discovery context only. Not committed capital, funding approval or an investment offer.</div></div>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-20">
            <div className="bg-white border border-[#4f46e5]/30 rounded-2xl p-6 shadow-sm">
              <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-2">Business fit?</div>
              <h2 className="text-[18px] font-extrabold text-[#0b0b0f] mb-3">Respond to this Mandate</h2>
              <p className="text-[13px] text-[#6b7280] leading-relaxed mb-5">Acting as <b>{actingContext === "nile" ? "Nile Bakehouse" : actingContext === "abc" ? "ABC Capital" : actingContext === "personal" ? `${USER.name} · Personal` : "Advisor context"}</b>. Organization-owned response authority is rechecked before Send.</p>
              <Button className="w-full" onClick={() => setFocus("respond-mandate")}><Icon name="send" size={14} />Respond to mandate</Button>
              <button onClick={() => setView("market-investor-profile")} className="w-full text-[13px] font-semibold border border-gray-200 text-[#6b7280] hover:text-[#0b0b0f] hover:border-gray-300 py-3 rounded-xl transition-colors mt-3">View investor / partner profile</button>
              <div className="mt-4 pt-4 border-t border-gray-100 text-[12px] text-[#6b7280] leading-relaxed">A response does not automatically include a private Business Snapshot, private Cash Path or private workspace evidence.</div>
            </div>
          </aside>
        </div>
      </div>
    </MarketplacePage>
  );
}

export function PersonProfile({ setView, actingContext }: { setView: (v: ProductView) => void; actingContext: ActingContext }) {
  const orgBacked = actingContext === "abc";
  return (
    <MarketplacePage>
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <Back onClick={() => setView("marketplace")} label="Back" />
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#4f46e5]/10 text-[#4f46e5] flex items-center justify-center font-extrabold">AD</div>
            <div className="flex-1"><h1 className="text-[24px] font-extrabold text-[#0b0b0f]">{USER.name}</h1><div className="mt-2"><VerifiedMark label="Identity verified" /></div></div>
          </div>
          {orgBacked ? (
            <div className="mt-7 grid sm:grid-cols-2 gap-4"><div className="bg-gray-50 border border-gray-200 rounded-xl p-4"><div className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wide">Role / context</div><div className="text-[14px] font-extrabold mt-1">Investment Director</div></div><div className="bg-gray-50 border border-gray-200 rounded-xl p-4"><div className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-wide">Representing</div><div className="text-[14px] font-extrabold mt-1">ABC Capital</div><div className="text-[11px] text-green-700 mt-1">Association verified</div></div></div>
          ) : (
            <div className="mt-7"><div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-3">Individual investor</div><p className="text-[14px] text-[#374151] leading-relaxed">Professional interests: Food & Beverage · Manufacturing · Growth opportunities.</p></div>
          )}
          <div className="mt-6 bg-gray-50 border border-gray-200 rounded-xl p-4 text-[12px] text-[#6b7280] leading-relaxed">Email and phone are not exposed automatically. Individual Investor is a participation context, not accreditation, suitability or proof of financial capacity. There are no generic Connect, Follow or Message actions.</div>
          {orgBacked && <Button variant="secondary" className="mt-5" onClick={() => setView("market-investor-profile")}>View organization</Button>}
        </section>
      </div>
    </MarketplacePage>
  );
}

export function SavedWatching({ setView }: { setView: (v: ProductView) => void }) {
  const [tab, setTab] = useState("Saved");
  const rows = [
    { name: "Nile Bakehouse", type: "Business Profile", time: "As of Aug 2026", view: "market-business-profile" as ProductView },
    { name: "ABC Capital", type: "Investor / Partner", time: "Updated Sep 2026", view: "market-investor-profile" as ProductView },
    { name: "Food Manufacturing Growth", type: "Mandate", time: "Open", view: "market-investor-mandate" as ProductView },
  ];
  return (
    <MarketplacePage>
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <Back onClick={() => setView("marketplace")} />
        <PageTitle eyebrow="My Marketplace" title="Saved & Watching" description="Private bookmarks and published-change subscriptions. Publishers are not told who saved or watched them." />
        <div className="flex bg-white border border-gray-200 rounded-xl p-1 gap-1 w-fit mb-6">{["Saved", "Watching"].map((x) => <button key={x} onClick={() => setTab(x)} className={`px-4 py-2 rounded-lg text-[12.5px] font-semibold ${tab === x ? "bg-[#4f46e5] text-white shadow-sm" : "text-gray-500"}`}>{x}</button>)}</div>
        <div className="space-y-3">{rows.map((x) => <div key={x.name} className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"><div><div className="text-[14px] font-extrabold text-[#0b0b0f]">{x.name}</div><div className="text-[11.5px] text-gray-400 mt-1">{x.type} · {x.time}</div></div><div className="flex gap-2"><Button variant="secondary" onClick={() => setView(x.view)}>Open</Button><Button variant="ghost" onClick={() => window.alert(tab === "Saved" ? "Removed from Saved." : "Watch subscription removed.")}>{tab === "Saved" ? "Remove" : "Unwatch"}</Button></div></div>)}</div>
      </div>
    </MarketplacePage>
  );
}

export function MarketplaceInbox({ setView }: { setView: (v: ProductView) => void }) {
  const [selected, setSelected] = useState(INBOX[0]);
  const [status, setStatus] = useState<Record<string, string>>({});
  return (
    <MarketplacePage>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <Back onClick={() => setView("marketplace")} />
        <PageTitle eyebrow="My Marketplace" title="Inbox" description="One governed Inbox for Proposals and Mandate Responses. There is no pre-conversation chat." />
        <div className="grid md:grid-cols-[340px_1fr] gap-5">
          <Card className="overflow-hidden shadow-sm">{INBOX.map((item) => <button key={item.id} onClick={() => setSelected(item)} className={`w-full text-left p-4 border-b border-gray-100 ${selected.id === item.id ? "bg-[#4f46e5]/5" : "hover:bg-gray-50"}`}><div className="flex justify-between"><Badge tone={item.type === "Proposal" ? "blue" : "purple"}>{item.type}</Badge><span className="text-[10px] text-gray-400">{status[item.id] || item.status}</span></div><b className="text-[12.5px] block mt-2">{item.from}</b><div className="text-[10.5px] text-gray-400 mt-1 truncate">{item.source}</div></button>)}</Card>
          <Card className="p-6 shadow-sm"><div className="flex justify-between gap-4 flex-wrap"><div><Badge tone={selected.type === "Proposal" ? "blue" : "purple"}>{selected.type}</Badge><h2 className="text-[20px] font-extrabold mt-2">{selected.from}</h2><div className="text-[11px] text-gray-400">{selected.person} · {selected.context}</div></div><Badge tone="gray">{selected.version}</Badge></div><div className="bg-gray-50 rounded-xl p-4 mt-5"><div className="text-[10px] font-bold uppercase text-gray-400">Source</div><div className="text-[12px] mt-1">{selected.source}</div></div><p className="text-[12.5px] text-gray-600 leading-relaxed mt-5">We may be a strong fit based on sector experience and regional network. We would like to understand the operating plan, milestones and evidence available for review.</p><div className="flex flex-wrap gap-2 mt-6"><Button variant="secondary" onClick={() => setView(selected.type === "Proposal" ? "market-business-opportunity" : "market-investor-mandate")}>View source</Button><Button variant="secondary" onClick={() => setView("market-person-profile")}>View person</Button><Button onClick={() => setView("market-room")}>Start conversation</Button><Button variant="ghost" onClick={() => setStatus((s) => ({ ...s, [selected.id]: "Declined" }))}>Decline</Button><Button variant="danger" onClick={() => window.alert("Block / report review opened. No negative marketplace score is created automatically.")}>Block / report</Button></div><div className="text-[10.5px] text-gray-400 mt-5">Start conversation creates/reuses one Opportunity Room after current authority checks. It does not disclose email, phone or private workspace data.</div></Card>
        </div>
      </div>
    </MarketplacePage>
  );
}

export function OpportunityRoom({ setView, setFocus }: { setView: (v: ProductView) => void; setFocus: (f: FocusFlow) => void }) {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState(MESSAGES);
  const send = () => {
    if (!text.trim()) return;
    setMessages([...messages, { id: Date.now(), author: USER.name, principal: "Nile Bakehouse", text: text.trim(), time: "Now" }]);
    setText("");
  };
  return (
    <MarketplacePage>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-10">
        <Back onClick={() => setView("market-inbox")} label="Back to Inbox" />
        <PageTitle eyebrow="Opportunity Room" title="Nile Bakehouse × ABC Capital" description="Active governed conversation · exact source lineage preserved" actions={<><Button variant="secondary" onClick={() => window.alert("Video scheduling opened. Calls remain inside Thirvive and are not recorded or AI-summarized in this version.")}><Icon name="calendar" />Schedule video</Button><Button variant="secondary" onClick={() => window.alert("Secure in-Thirvive video call started for this Room.")}><Icon name="video" />Start video</Button></>} />
        <div className="grid md:grid-cols-[1fr_280px] gap-5"><Card className="p-5 shadow-sm"><div className="space-y-4 min-h-[320px]">{messages.map((m) => <div key={m.id} className={`max-w-[82%] ${m.author === USER.name ? "ml-auto" : ""}`}><div className={`rounded-2xl p-4 text-[12px] leading-relaxed ${m.author === USER.name ? "bg-[#4f46e5] text-white" : "bg-gray-50 text-gray-700"}`}>{m.text}</div><div className="text-[9.5px] text-gray-400 mt-1">{m.author} · {m.principal} · {m.time}</div></div>)}</div><div className="border-t border-gray-100 pt-4 mt-4 flex gap-2"><input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Write a professional message..." className="flex-1 border border-gray-200 rounded-xl px-3.5 py-2.5 text-[12px] focus:outline-none focus:border-[#4f46e5]" /><Button onClick={send}><Icon name="send" />Send</Button></div></Card><div className="space-y-4"><Card className="p-4 shadow-sm"><div className="text-[10px] font-bold text-gray-400 uppercase">Source</div><div className="text-[12px] font-semibold mt-2">Proposal · Opportunity v3</div><Button variant="ghost" className="mt-2 px-0" onClick={() => setView("market-business-opportunity")}>View source →</Button></Card><Card className="p-4 shadow-sm"><div className="text-[10px] font-bold text-gray-400 uppercase">Controlled sharing</div><p className="text-[11px] text-gray-500 mt-2">A Room does not automatically expose private Business data.</p><Button variant="secondary" className="mt-3" onClick={() => setFocus("share-snapshot")}><Icon name="file" />Share Business Snapshot</Button></Card><Card className="p-4 shadow-sm"><Button variant="danger" className="w-full" onClick={() => window.alert("Close Room confirmation: closing is terminal for new Room activity; history is preserved.")}>Close room</Button><Button variant="ghost" className="w-full mt-2" onClick={() => window.alert("Block / report review opened.")}>Block / report</Button></Card></div></div>
      </div>
    </MarketplacePage>
  );
}

export function ManageOpportunities({ setFocus, setView }: { setFocus: (f: FocusFlow) => void; setView: (v: ProductView) => void }) {
  return <div className="p-5 md:p-7 max-w-[1150px] mx-auto"><PageTitle eyebrow="Grow" title="Business Opportunities" description="Publish bounded, non-binding business needs from your Organization. Published edits create immutable versions." actions={<Button onClick={() => setFocus("create-opportunity")}><Icon name="plus" />Create opportunity</Button>} /><div className="space-y-3">{BUSINESS_OPPS.map((x) => <div key={x.id} className="bg-white border border-gray-200 rounded-2xl px-5 py-4 flex flex-col md:flex-row md:items-center gap-3 justify-between"><div><b className="text-[13px]">{x.title}</b><div className="text-[10.5px] text-gray-400">{x.relationship} · {x.sector} · {x.geo}</div></div><div className="flex items-center gap-2"><Badge tone="green">{x.status}</Badge><Button variant="secondary" onClick={() => setView("market-business-opportunity")}>Manage</Button></div></div>)}</div></div>;
}

export function ManageMandates({ setFocus, setView }: { setFocus: (f: FocusFlow) => void; setView: (v: ProductView) => void }) {
  return <div className="p-5 md:p-7 max-w-[1150px] mx-auto"><PageTitle eyebrow="Grow" title="Investor Mandates" description="Organization-owned statements of what your organization wants to explore. They are not investment offers or commitments." actions={<Button onClick={() => setFocus("create-mandate")}><Icon name="plus" />Create mandate</Button>} /><div className="space-y-3">{MANDATES.map((x) => <div key={x.id} className="bg-white border border-gray-200 rounded-2xl px-5 py-4 flex flex-col md:flex-row md:items-center gap-3 justify-between"><div><b className="text-[13px]">{x.title}</b><div className="text-[10.5px] text-gray-400">{x.relationship} · {x.sector} · {x.geo}</div></div><div className="flex items-center gap-2"><Badge tone="green">{x.status}</Badge><Button variant="secondary" onClick={() => setView("market-investor-mandate")}>Manage</Button></div></div>)}</div></div>;
}

export function MarketplaceRouter({ view, setView, setFocus, actingContext }: Props) {
  switch (view) {
    case "investor-home": return <InvestorHome setView={setView} setFocus={setFocus} actingContext={actingContext} />;
    case "marketplace": return <MarketplaceHome setView={setView} />;
    case "market-business-profile": return <PublishedBusinessProfile setView={setView} />;
    case "market-business-opportunity": return <BusinessOpportunityDetail setView={setView} setFocus={setFocus} actingContext={actingContext} />;
    case "market-investor-profile": return <InvestorOrganizationProfile setView={setView} />;
    case "market-investor-mandate": return <InvestorMandateDetail setView={setView} setFocus={setFocus} actingContext={actingContext} />;
    case "market-person-profile": return <PersonProfile setView={setView} actingContext={actingContext} />;
    case "market-saved": return <SavedWatching setView={setView} />;
    case "market-inbox": return <MarketplaceInbox setView={setView} />;
    case "market-room": return <OpportunityRoom setView={setView} setFocus={setFocus} />;
    case "manage-opportunities": return <ManageOpportunities setView={setView} setFocus={setFocus} />;
    case "manage-mandates": return <ManageMandates setView={setView} setFocus={setFocus} />;
    default: return <MarketplaceHome setView={setView} />;
  }
}
