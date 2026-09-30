import { useState } from "react";

// ─── Hero ──────────────────────────────────────────────────────────────────
export function Hero({ onNav, onGetStarted }: { onNav: (page: string) => void; onGetStarted?: () => void }) {
  return (
    <section className="pt-20 pb-12 md:pb-20 px-4 md:px-6 text-center bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 border border-gray-200 rounded-full px-3.5 py-1 text-[12.5px] font-medium text-[#4b5563] mb-4">
          <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
          From cash visibility to resilience and opportunity
        </div>

        <h1 className="text-[36px] sm:text-[48px] md:text-[64px] font-extrabold leading-[1.08] tracking-tight text-[#0b0b0f] mb-6">
          Run your business
          <br />
          from your{" "}
          <span className="relative inline-block text-[#4f46e5] font-extrabold">
            cash reality
            <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 8" fill="none">
              <path d="M2 6C50 2 100 1 150 3C200 5 250 4 298 2" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
            </svg>
          </span>
        </h1>

        <p className="text-[17px] text-[#6b7280] leading-relaxed max-w-xl mx-auto mb-3">
          See what is ahead, recover money already owed, prepare governed actions, prove trusted evidence and create opportunity before unnecessary borrowing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4 mt-8 px-4 sm:px-0">
          <button onClick={() => onGetStarted ? onGetStarted() : onNav("role-select")} className="w-full sm:w-auto text-[14.5px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-7 py-3.5 rounded-xl transition-colors shadow-sm">
            Get my free Cash Check
          </button>
          <button onClick={() => onNav("directory")} className="w-full sm:w-auto text-[14.5px] font-medium text-[#4b5563] hover:text-[#0b0b0f] px-5 py-3.5 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors flex items-center justify-center gap-2">
            Explore businesses
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
        <p className="text-[12.5px] text-[#9ca3af]">Built on read-only sources · You approve every action · Private by default · No bank connection required</p>
      </div>

      {/* Product mockup */}
      <div className="mt-10 md:mt-16 max-w-4xl mx-auto overflow-hidden">
        <div className="rounded-2xl border border-gray-200 bg-white shadow-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 bg-gray-50">
            <span className="w-3 h-3 rounded-full bg-red-400"></span>
            <span className="w-3 h-3 rounded-full bg-amber-400"></span>
            <span className="w-3 h-3 rounded-full bg-green-400"></span>
            <div className="ml-4 flex-1 bg-gray-100 rounded-md px-3 py-1 text-[11px] text-gray-400 text-left">app.thirvive.com/cash-now</div>
          </div>
          <div className="flex h-[400px] sm:h-[520px] md:h-[640px]">
            {/* Sidebar — matches AppShell exactly */}
            <div className="w-56 border-r border-gray-200 bg-white flex-shrink-0 hidden sm:flex flex-col">
              {/* Logo */}
              <div className="h-14 flex items-center gap-2 px-4 border-b border-gray-100 flex-shrink-0">
                <span className="w-7 h-7 rounded-md bg-[#4f46e5] flex items-center justify-center text-white font-bold text-sm select-none">T</span>
                <span className="font-semibold text-[#0b0b0f] text-[14px] tracking-tight">Thirvive</span>
              </div>
              {/* Business selector */}
              <div className="px-3 py-3 border-b border-gray-100 flex-shrink-0">
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-gray-50">
                  <div className="w-7 h-7 rounded-md bg-[#4f46e5]/10 flex items-center justify-center text-[11px] font-bold text-[#4f46e5] flex-shrink-0">NB</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-semibold text-[#0b0b0f] truncate">Nile Bakehouse</div>
                    <div className="text-[11px] text-gray-400">Trades</div>
                  </div>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-gray-400"><path d="M9 18l6-6-6-6"/></svg>
                </div>
              </div>
              {/* Nav */}
              <nav className="flex-1 px-3 py-3 space-y-0.5 text-left">
                <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-3 mb-2">Workspace</div>
                {[
                  { label: "Cash Now", active: true, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 3v18h18"/><path d="M7 16l4-4 4 4 4-8"/></svg> },
                  { label: "Revenue Leakage", active: false, badge: 5, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg> },
                  { label: "Recovery Plan", active: false, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
                  { label: "Scenarios", active: false, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/></svg> },
                  { label: "Actions", active: false, badge: 2, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 12l2 2 4-4"/><rect x="3" y="3" width="18" height="18" rx="2"/></svg> },
                  { label: "Business Profile", active: false, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg> },
                  { label: "Data Health", active: false, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> },
                  { label: "Marketplace", active: false, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 9l9-6 9 6"/><path d="M5 10v10h14V10"/></svg> },
                  { label: "Connections & Privacy", active: false, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg> },
                ].map((item) => (
                  <div key={item.label} className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium ${item.active ? "bg-[#4f46e5]/10 text-[#4f46e5]" : "text-[#6b7280]"}`}>
                    <span className={item.active ? "text-[#4f46e5]" : "text-gray-400"}>{item.icon}</span>
                    <span className="flex-1">{item.label}</span>
                    {item.badge && <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${item.active ? "bg-[#4f46e5] text-white" : "bg-gray-200 text-gray-600"}`}>{item.badge}</span>}
                  </div>
                ))}
              </nav>
              {/* User */}
              <div className="px-4 py-3 border-t border-gray-100 flex items-center gap-2.5 text-left">
                <div className="w-7 h-7 rounded-full bg-[#4f46e5]/10 border border-[#4f46e5]/20 flex items-center justify-center text-[11px] font-bold text-[#4f46e5]">OW</div>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-semibold text-[#0b0b0f]">Owner</div>
                  <div className="text-[11px] text-gray-400">Admin</div>
                </div>
              </div>
            </div>
            {/* Main area — matches actual Cash Path page */}
            <div className="flex-1 overflow-hidden bg-white flex flex-col">
              {/* Top bar */}
              <div className="h-14 border-b border-gray-200 flex items-center justify-between px-5 flex-shrink-0">
                <div>
                  <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Nile Bakehouse Ltd</div>
                  <div className="text-[14px] font-bold text-[#0b0b0f] leading-tight">Cash Now</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative p-1.5 text-gray-400"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg><span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-[#4f46e5]"></span></div>
                  <div className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-2 py-1">
                    <div className="w-5 h-5 rounded-full bg-[#4f46e5]/10 flex items-center justify-center text-[9px] font-bold text-[#4f46e5]">OW</div>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-gray-400"><path d="M6 9l6 6 6-6"/></svg>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-hidden p-5 space-y-4">
                {/* Status + horizon */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border bg-amber-50 border-amber-200 text-amber-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>Watch
                  </span>
                  <div className="flex items-center gap-1.5">
                    {["13w", "12m", "24/36m"].map((t) => (
                      <button key={t} onClick={() => window.alert(`${t} is shown as a product preview here. Sign in to use the live Cash Path horizon.`)} className={`text-[11px] font-semibold px-3 py-1.5 rounded-lg ${t === "13w" ? "bg-[#4f46e5] text-white" : "border border-gray-200 text-gray-500"}`}>{t}</button>
                    ))}
                  </div>
                </div>

                {/* KPI tiles */}
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { label: "Available cash", value: "186k EGP", sub: "Actual · today" },
                    { label: "13-week low", value: "88k EGP", sub: "Week 6 · Safety Path" },
                    { label: "Safety buffer", value: "120k EGP", sub: "Threshold · not an expense" },
                    { label: "Below buffer", value: "−32k EGP", sub: "Week 6", accent: true },
                  ].map((k) => (
                    <div key={k.label} className="bg-white rounded-xl border border-gray-200 px-3 py-2.5">
                      <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wide mb-1">{k.label}</div>
                      <div className={`text-[15px] font-extrabold tracking-tight ${k.accent ? "text-amber-600" : "text-[#0b0b0f]"}`}>{k.value}</div>
                      <div className="text-[9.5px] text-gray-400 mt-0.5">{k.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Chart card */}
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] font-bold text-[#0b0b0f]">Cash Now · rolling 13 weeks</span>
                    <span className="text-[10px] text-gray-400">Every number has a source</span>
                  </div>
                  {/* SVG chart matching actual CashPath style */}
                  <svg viewBox="0 0 560 110" className="w-full h-auto" preserveAspectRatio="none">
                    {/* Safety buffer dashed red line */}
                    <line x1="16" y1="82" x2="544" y2="82" stroke="#ef4444" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
                    <text x="20" y="78" fontSize="7" fill="#ef4444" opacity="0.7">Safety $8k</text>
                    {/* Expected fill */}
                    <path d="M16 28 L86 24 L156 30 L226 38 L296 50 L366 62 L436 58 L506 52 L544 48 L544 94 L16 94 Z" fill="#4f46e5" opacity="0.06" />
                    {/* Safety fill */}
                    <path d="M16 40 L86 36 L156 44 L226 55 L296 68 L366 80 L436 74 L506 66 L544 60 L544 94 L16 94 Z" fill="#4f46e5" opacity="0.12" />
                    {/* Expected path dashed */}
                    <path d="M16 28 L86 24 L156 30 L226 38 L296 50 L366 62 L436 58 L506 52 L544 48" fill="none" stroke="#4f46e5" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.5" />
                    {/* Safety path solid */}
                    <path d="M16 40 L86 36 L156 44 L226 55 L296 68 L366 80 L436 74 L506 66 L544 60" fill="none" stroke="#4f46e5" strokeWidth="2" />
                    {/* Action dot at low point */}
                    <circle cx="366" cy="80" r="4.5" fill="#ef4444" />
                    <circle cx="366" cy="80" r="7" fill="none" stroke="#ef4444" strokeWidth="1.5" opacity="0.4" />
                    {/* Safety path dots */}
                    {[[16,40],[86,36],[156,44],[226,55],[296,68],[436,74],[506,66],[544,60]].map(([x,y],i) => (
                      <circle key={i} cx={x} cy={y} r="2.5" fill="white" stroke="#4f46e5" strokeWidth="1.5" />
                    ))}
                    {/* Date labels */}
                    {[["Jun 01",16],["Jun 08",86],["Jun 15",156],["Jun 22",226],["Jun 29",296],["Jul 06",366],["Jul 13",436],["Jul 20",506]].map(([label, x]) => (
                      <text key={String(x)} x={Number(x)} y="107" fontSize="7" fill="#9ca3af" textAnchor="middle">{label}</text>
                    ))}
                  </svg>
                  <div className="flex items-center gap-4 mt-1">
                    <div className="flex items-center gap-1.5"><div className="w-5 h-0.5 bg-[#4f46e5] rounded"></div><span className="text-[9.5px] text-gray-500">Safety Path</span></div>
                    <div className="flex items-center gap-1.5"><div className="w-5 border-t-2 border-dashed border-[#4f46e5] opacity-50"></div><span className="text-[9.5px] text-gray-500">Expected Path</span></div>
                    <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-500"></div><span className="text-[9.5px] text-gray-500">Low point</span></div>
                  </div>
                </div>

                {/* Date ledger header */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-gray-100 flex items-center justify-between">
                    <span className="text-[12px] font-bold text-[#0b0b0f]">Date ledger</span>
                    <span className="text-[10px] text-gray-400">Click any row to view source proof</span>
                  </div>
                  <div className="grid grid-cols-4 px-4 py-2 bg-gray-50">
                    {["Date", "Safety Path", "Expected Path", "Status"].map((h) => (
                      <span key={h} className="text-[9.5px] font-bold text-gray-500 uppercase tracking-wide">{h}</span>
                    ))}
                  </div>
                  {[
                    { date: "06-01", safety: "186k EGP", expected: "$28,600", status: "safe", statusCls: "text-green-700 bg-green-50 border-green-200" },
                    { date: "06-08", safety: "$21,100", expected: "$27,200", status: "safe", statusCls: "text-green-700 bg-green-50 border-green-200" },
                    { date: "06-15", safety: "$19,800", expected: "$25,500", status: "watch", statusCls: "text-amber-700 bg-amber-50 border-amber-200" },
                    { date: "07-06", safety: "$12,300", expected: "$18,900", status: "action", statusCls: "text-red-700 bg-red-50 border-red-200" },
                  ].map((row) => (
                    <div key={row.date} className="grid grid-cols-4 px-4 py-2 border-t border-gray-50 hover:bg-gray-50">
                      <span className="text-[11px] font-semibold text-[#0b0b0f]">{row.date}</span>
                      <span className="text-[11px] font-semibold text-[#0b0b0f]">{row.safety}</span>
                      <span className="text-[11px] text-[#6b7280]">{row.expected}</span>
                      <span className={`text-[9.5px] font-bold px-2 py-0.5 rounded-full border w-fit ${row.statusCls}`}>{row.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="text-[12px] text-gray-400 mt-3">Sample workspace · No real data required to get started</p>
      </div>
    </section>
  );
}

// ─── Logo strip ─────────────────────────────────────────────────────────────
export function LogoStrip() {
  const items = ["QuickBooks", "Xero", "Zoho Books", "Stripe", "Paymob", "CSV / Excel", "Manual entry", "HubSpot"];
  return (
    <section className="border-y border-gray-100 py-8 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <p className="text-[12px] font-semibold text-gray-400 uppercase tracking-widest text-center mb-6">Works with your existing data</p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {items.map((item) => (
            <span key={item} className="text-[13.5px] font-semibold text-[#6b7280] opacity-70 hover:opacity-100 transition-opacity select-none">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Solution / Features ─────────────────────────────────────────────────────
export function Solution() {
  const features = [
    {
      tag: "CASH PATH",
      title: "See cash now, ahead, and your strategic outlook",
      body: "Safety Path uses only confirmed cash. Expected Path adds likely income. Every number has a source, date, and confidence label — so forecasts feel like facts, not guesses.",
      cta: "Explore Cash Path",
      demo: (
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-2">
          {[
            { date: "13 weeks", bal: "+42,000 EGP", status: "Cash Now", c: "text-green-600" },
            { date: "12 months", bal: "-18,000 EGP", status: "Cash Ahead", c: "text-amber-600" },
            { date: "24 / 36 months", bal: "Planning range", status: "Strategic", c: "text-blue-500" },
          ].map((r) => (
            <div key={r.date} className="flex justify-between text-[12px] font-mono">
              <span className="text-gray-400">{r.date}</span>
              <span className="font-semibold text-[#0b0b0f]">{r.bal}</span>
              <span className={`font-semibold ${r.c}`}>{r.status}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      tag: "REVENUE LEAKAGE FINDER",
      title: "Find the money already earned but not collected",
      body: "Overdue invoices, unbilled completed work, missing deposits, quotes needing follow-up — each ranked by cash impact, with evidence attached, and a draft action ready for your approval.",
      cta: "See leakage scenarios",
      demo: (
        <div className="space-y-2">
          {[
            { label: "Overdue invoices", amount: "25,000 EGP", tag: "8 days overdue" },
            { label: "Missing deposits", amount: "16,000 EGP", tag: "3 confirmed bookings" },
            { label: "Unbilled completed work", amount: "14,000 EGP", tag: "Job delivered" },
            { label: "Quotes needing follow-up", amount: "12,000 EGP", tag: "No reply in 7 days" },
          ].map((r) => (
            <div key={r.label} className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5">
              <div>
                <div className="text-[12.5px] font-semibold text-[#0b0b0f]">{r.label}</div>
                <div className="text-[11px] text-gray-400 mt-0.5">{r.tag}</div>
              </div>
              <span className="text-[13px] font-bold text-[#4f46e5]">{r.amount}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      tag: "ACTIONS CENTER",
      title: "You approve every action. Every time.",
      body: "Every recommendation shows the evidence behind it, the expected cash effect, and the exact draft message. You approve, edit, or reject. Thirvive never sends anything automatically.",
      cta: "See how approval works",
      demo: (
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
          <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-3">Draft action · Needs your approval</div>
          <p className="text-[12.5px] text-[#0b0b0f] leading-relaxed mb-4 italic">
            "Hi, following up on invoice #1048 for 25,000 EGP — now 8 days overdue. Please let me know if anything is holding up payment."
          </p>
          <div className="flex gap-2">
            <button onClick={() => window.alert("Product preview: approval authorizes the exact reviewed action revision. It does not execute it on this screen.")} className="text-[12px] font-semibold bg-[#4f46e5] text-white px-4 py-2 rounded-lg flex-1">Approve</button>
            <button onClick={() => window.alert("Product preview: edit returns to the prepared draft before approval.")} className="text-[12px] font-semibold border border-gray-200 text-gray-600 px-4 py-2 rounded-lg">Edit</button>
            <button onClick={() => window.alert("Product preview: reject closes this approval attempt without executing the action.")} className="text-[12px] font-semibold border border-gray-200 text-gray-600 px-3 py-2 rounded-lg">Reject</button>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="solution" className="py-16 md:py-24 px-5 md:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 md:mb-16">
          <div className="text-[11.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4">Our solution</div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-[28px] md:text-[44px] font-extrabold tracking-tight text-[#0b0b0f] leading-tight max-w-xl">
              Recover cash, plan ahead, and build a trusted business profile.
            </h2>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.tag} className="border border-gray-200 rounded-2xl p-6 hover:border-[#4f46e5]/40 hover:shadow-md transition-all">
              <div className="text-[10.5px] font-bold text-[#4f46e5] tracking-widest uppercase mb-3">{f.tag}</div>
              <h3 className="text-[18px] font-bold text-[#0b0b0f] mb-3 leading-snug">{f.title}</h3>
              <p className="text-[13.5px] text-[#6b7280] leading-relaxed mb-5">{f.body}</p>
              <div className="mb-5">{f.demo}</div>
              <a href="#" className="text-[13px] font-semibold text-[#4f46e5] flex items-center gap-1.5 hover:gap-2.5 transition-all">
                {f.cta}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Problem ─────────────────────────────────────────────────────────────────
export function Problem() {
  const rows = [
    { problem: "Cash visibility", before: "Owner relies on memory or a spreadsheet updated too late.", after: "Cash Now (rolling 13 weeks), Cash Ahead (12 months), and Strategic Outlook (24/36 months), with sourced Safety and Expected views." },
    { problem: "Revenue leakage", before: "Overdue invoices, missing deposits, and unbilled work discovered by accident.", after: "Rules find leakage, attach source evidence, rank by cash impact, and draft the recovery action." },
    { problem: "Funding reflex", before: "Owner asks for a loan before checking how much cash can be recovered.", after: "Cash Protection / Recovery Plan prioritizes recovery and operating protection before unnecessary external capital." },
    { problem: "Trust", before: "Forecasts look like a guess and are ignored.", after: "Every number has a source, date, confidence level, and editable assumption." },
    { problem: "Privacy", before: "Owners avoid software because they fear sharing sensitive bank data.", after: "Manual entry and file upload work first. Connections are read-only, optional, and revocable." },
    { problem: "Credibility", before: "No way to show traction to partners or advisors without sharing confidential records.", after: "Discoverable Business Profile shows only owner-selected published information. Private workspace data never appears automatically." },
  ];
  return (
    <section className="py-16 md:py-24 px-5 md:px-6 bg-[#f9fafb]">
      <div className="max-w-5xl mx-auto">
        <div className="text-[11.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4">The problem</div>
        <h2 className="text-[28px] md:text-[42px] font-extrabold tracking-tight text-[#0b0b0f] mb-4 leading-tight">
          Small businesses discover a cash<br className="hidden md:block" /> shortage too late.
        </h2>
        <p className="text-[14px] md:text-[15px] text-[#6b7280] mb-8 md:mb-12 max-w-xl">The owner knows sales happened, but doesn't know which invoices will really arrive, what's due first, or what action will matter this week.</p>
        {/* Desktop table */}
        <div className="rounded-2xl border border-gray-200 overflow-hidden hidden md:block">
          <div className="grid grid-cols-3 bg-gray-100 px-6 py-3">
            <span className="text-[12px] font-bold text-[#374151] uppercase tracking-wide">Problem</span>
            <span className="text-[12px] font-bold text-[#374151] uppercase tracking-wide">What usually happens</span>
            <span className="text-[12px] font-bold text-[#374151] uppercase tracking-wide">What Thirvive changes</span>
          </div>
          {rows.map((row, i) => (
            <div key={row.problem} className={`grid grid-cols-3 px-6 py-4 gap-4 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"} border-t border-gray-100`}>
              <span className="text-[13.5px] font-semibold text-[#0b0b0f]">{row.problem}</span>
              <span className="text-[13px] text-[#6b7280] leading-relaxed">{row.before}</span>
              <span className="text-[13px] text-[#0b0b0f] leading-relaxed">{row.after}</span>
            </div>
          ))}
        </div>
        {/* Mobile cards */}
        <div className="md:hidden space-y-4">
          {rows.map((row) => (
            <div key={row.problem} className="bg-white border border-gray-200 rounded-2xl p-5">
              <div className="text-[11px] font-bold text-[#4f46e5] uppercase tracking-widest mb-2">{row.problem}</div>
              <div className="text-[12.5px] text-[#6b7280] mb-3 pb-3 border-b border-gray-100">
                <span className="font-semibold text-[#374151] block mb-1">Before:</span>
                {row.before}
              </div>
              <div className="text-[12.5px] text-[#0b0b0f]">
                <span className="font-semibold block mb-1 flex items-center gap-1">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
                  With Thirvive:
                </span>
                {row.after}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How it works ───────────────────────────────────────────────────────────
export function HowItWorks() {
  const steps = [
    { n: "01", title: "Connect or add business data", body: "Connect accounting, payments, or CRM read-only. Or start with manual entry and CSV — Thirvive works for any business, with or without integrations." },
    { n: "02", title: "See cash risks and recovery opportunities", body: "Cash Now, Cash Ahead, and Strategic Outlook appear. Revenue Leakage surfaces overdue receivables, billable work, and required deposits." },
    { n: "03", title: "Recover cash and plan ahead", body: "The Cash Protection / Recovery Plan prioritizes recovery and protection options before unnecessary external capital. You approve consequential actions." },
    { n: "04", title: "Publish only safe business evidence if useful", body: "Create a Discoverable Business Profile with owner-selected point-in-time facts and open Business Opportunities — private data stays private unless you explicitly publish or share it." },
  ];
  return (
    <section id="how-it-works" className="py-16 md:py-24 px-5 md:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-[11.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4">How it works</div>
        <h2 className="text-[28px] md:text-[44px] font-extrabold tracking-tight text-[#0b0b0f] mb-4 leading-tight">Your first Cash Path in one session.</h2>
        <p className="text-[14px] md:text-[15px] text-[#6b7280] mb-10 md:mb-16 max-w-md">No bank connection required to start. Manual entry and file upload always work first.</p>
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div className="space-y-8">
            {steps.map((s) => (
              <div key={s.n} className="flex gap-5">
                <div className="flex-shrink-0 w-9 h-9 rounded-full border-2 border-[#4f46e5]/30 bg-[#4f46e5]/5 flex items-center justify-center text-[12px] font-bold text-[#4f46e5]">{s.n}</div>
                <div>
                  <h3 className="text-[15px] font-bold text-[#0b0b0f] mb-1">{s.title}</h3>
                  <p className="text-[13.5px] text-[#6b7280] leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="sticky top-24">
            <div className="rounded-2xl border border-gray-200 bg-white shadow-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
                <span className="text-[11px] text-gray-400 ml-3">Thirvive · Cash Path</span>
              </div>
              <div className="p-6">
                <div className="bg-[#4f46e5]/5 border border-[#4f46e5]/15 rounded-xl p-4 mb-4">
                  <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-wide mb-2">First useful moment</div>
                  <p className="text-[13px] font-semibold text-[#0b0b0f] leading-snug">"I understand the first date I may be short, why it happens, and the safest action to try first."</p>
                </div>
                <div className="space-y-2 mb-4">
                  {[
                    { date: "Today", balance: "186k EGP", status: "Safe", color: "text-green-600 bg-green-50 border-green-200" },
                    { date: "Oct 2", balance: "$14,100", status: "Watch", color: "text-amber-600 bg-amber-50 border-amber-200" },
                    { date: "Oct 18", balance: "88k EGP", status: "Action needed", color: "text-red-600 bg-red-50 border-red-200" },
                  ].map((r) => (
                    <div key={r.date} className="flex items-center justify-between text-[12.5px] py-2 border-b border-gray-50">
                      <span className="text-gray-400 font-medium w-16">{r.date}</span>
                      <span className="font-bold text-[#0b0b0f] flex-1 text-right mr-3">{r.balance}</span>
                      <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${r.color}`}>{r.status}</span>
                    </div>
                  ))}
                </div>
                <div className="text-[11.5px] text-gray-400">
                  <span className="font-semibold text-gray-600">Oct 18 low point: </span>
                  Payroll $6,200 due · Invoice #1042 ($2,100) outstanding · Rent $3,800 due Oct 20
                </div>
              </div>
            </div>
            <p className="text-[11px] text-gray-400 mt-3 text-center">No code. No bank connection required.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ────────────────────────────────────────────────────────────────
export function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 px-5 md:px-6 bg-[#f9fafb]">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-[11.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4">Pricing</div>
        <h2 className="text-[28px] md:text-[44px] font-extrabold tracking-tight text-[#0b0b0f] mb-4">Know your cash for under $15/mo.</h2>
        <p className="text-[15px] text-[#6b7280] mb-14">One flat monthly fee. No per-seat pricing. No hidden extras.</p>
        <div className="max-w-md mx-auto">
          <div className="rounded-2xl border-2 border-[#4f46e5] bg-white p-8 shadow-lg relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="text-[11.5px] font-bold bg-[#4f46e5] text-white px-4 py-1.5 rounded-full uppercase tracking-wide">Most popular</span>
            </div>
            <div className="flex items-baseline justify-center gap-1 mt-2 mb-1">
              <span className="text-[15px] font-semibold text-[#6b7280]">$</span>
              <span className="text-[64px] font-black leading-none text-[#0b0b0f] tracking-tight">14</span>
              <span className="text-[15px] font-semibold text-[#6b7280]">.95</span>
            </div>
            <div className="text-[13px] text-[#6b7280] mb-2">/ month · billed monthly</div>
            <div className="text-[12px] text-[#9ca3af] mb-8">14-day free trial · Cancel any time</div>
            <ul className="space-y-3.5 text-left mb-8">
              {[
                "Cash Now · 13 weeks · Cash Ahead · 12 months · Strategic Outlook · 24/36 months",
                "Revenue Leakage Finder · overdue, unbilled, deposits, quotes",
                "Cash Protection / Recovery Plan · recovery + protection options",
                "Scenario Comparison · test futures without editing your plan",
                "Actions with separate preparation, approval, execution and outcome tracking",
                "Data Health · know what Thirvive knows and what is missing",
                "Discoverable Business Profile · point-in-time, owner-controlled",
                "AI connection via Thirvive MCP",
                "Manual entry, CSV upload, and optional read-only integrations",
                "Export all data at any time",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#374151]">
                  <svg className="w-4 h-4 text-[#4f46e5] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#" className="block w-full text-center text-[14.5px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white py-3.5 rounded-xl transition-colors">Start free trial</a>
            <p className="text-[12px] text-[#9ca3af] mt-3">No bank connection required · No credit card for trial</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ────────────────────────────────────────────────────────────────────
export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const items = [
    { q: "Who is Thirvive for?", a: "Thirvive is for business owners who want to understand cash, recover revenue and act early. It also serves investors and opportunity partners who discover owner-published businesses and opportunities, and advisors who work only with businesses that explicitly grant access." },
    { q: "Do I need to connect my bank account?", a: "No. Manual entry and CSV upload always work first. Accounting, payment, and CRM connections are optional, read-only, and revocable at any time." },
    { q: "Will Thirvive send messages or move money automatically?", a: "Never. Thirvive prepares draft actions for your review. You approve, edit, or reject every action. Nothing is sent without your explicit decision." },
    { q: "How is the Cash Path calculated?", a: "Cash Path is a dated ledger calculation, not a guess. The Safety Path uses only confirmed cash. The Expected Path adds likely payments. Every line shows its source, date, and confidence level." },
    { q: "What is the Discoverable Business Profile?", a: "It is an optional, owner-controlled published profile showing only selected point-in-time information. Cash Path, private evidence, connectors and internal workspace data remain private unless separately and explicitly shared." },
    { q: "What does Thirvive do with my data?", a: "Your data is used only to calculate your Cash Path, find leakage, and support governed business evidence and profiles. We publish a clear no-training policy: your business data is never used to train shared models." },
    { q: "Can I leave and take my data?", a: "Yes. Export your business records, forecast decisions, and outcome history at any time. Revoke integrations and delete uploaded files whenever you want." },
    { q: "Is Thirvive a lender or financial advisor?", a: "No. Thirvive is a decision and action-preparation product. It never issues loans, takes interest, moves money, or promises outcomes. You remain the decision maker on every action." },
  ];
  return (
    <section id="faq" className="py-16 md:py-24 px-5 md:px-6 bg-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-[11.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4 text-center">FAQ</div>
        <h2 className="text-[26px] md:text-[38px] font-extrabold tracking-tight text-[#0b0b0f] mb-10 md:mb-14 text-center">Common questions</h2>
        <div className="divide-y divide-gray-100">
          {items.map((item, i) => (
            <div key={i}>
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between py-5 text-left gap-4 group">
                <span className="text-[15px] font-semibold text-[#0b0b0f] group-hover:text-[#4f46e5] transition-colors">{item.q}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`flex-shrink-0 text-gray-400 transition-transform ${open === i ? "rotate-180" : ""}`}>
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </button>
              {open === i && <p className="text-[14px] text-[#6b7280] leading-relaxed pb-5 -mt-1">{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
