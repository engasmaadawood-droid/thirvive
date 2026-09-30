import { useState } from "react";
import { Hero, LogoStrip, Solution, Problem, HowItWorks, Pricing, FAQ } from "./pages/Landing";
import MCPPage from "./pages/MCPPage";
import AuthPage from "./pages/AuthPage";
import RoleSelection from "./pages/RoleSelection";
import ProductApp from "./product/ProductApp";

type Page = "home" | "mcp" | "business-app" | "business-setup" | "advisor-setup" | "signin" | "signup" | "participation" | "investor-onboarding" | "marketplace" | "context-choice";
type ParticipationIntent = "business" | "investor" | "advisor" | null;

// ─── Shared Nav ──────────────────────────────────────────────────────────────
function Nav({ page, setPage }: { page: Page; setPage: (p: Page) => void }) {
  const [open, setOpen] = useState(false);

  const navLinks: { label: string; href?: string; page?: Page }[] = [
    { label: "Solution", href: "#solution" },
    { label: "How it works", href: "#how-it-works" },
    { label: "MCP", page: "mcp" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ];

  const go = (p: Page) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); setOpen(false); };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/[0.82] [backdrop-filter:saturate(180%)_blur(16px)] border-b border-transparent">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <button onClick={() => go("home")} className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-md bg-[#4f46e5] flex items-center justify-center text-white font-bold text-sm select-none">T</span>
          <span className="font-semibold text-[#0b0b0f] text-[15px] tracking-tight">Thirvive</span>
        </button>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) =>
            link.page ? (
              <button key={link.label} onClick={() => go(link.page!)}
                className={`text-[13.5px] font-medium transition-colors ${page === link.page ? "text-[#4f46e5]" : "text-[#4b5563] hover:text-[#0b0b0f]"}`}>
                {link.label}
              </button>
            ) : (
              <a key={link.label} href={page === "home" ? link.href : "#"}
                onClick={() => page !== "home" && go("home")}
                className="text-[13.5px] font-medium text-[#4b5563] hover:text-[#0b0b0f] transition-colors">
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => go("signin")} className="text-[13.5px] font-medium text-[#4b5563] hover:text-[#0b0b0f] transition-colors">Sign in</button>
          <button onClick={() => go("participation")} className="text-[13.5px] font-semibold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-4 py-2 rounded-lg transition-colors">
            Get started
          </button>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden p-1 rounded text-[#4b5563]">
          {open
            ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          }
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) =>
            link.page ? (
              <button key={link.label} onClick={() => go(link.page!)} className="text-[14px] font-medium text-[#4b5563] text-left">{link.label}</button>
            ) : (
              <a key={link.label} href={page === "home" ? link.href : "#"} onClick={() => setOpen(false)} className="text-[14px] font-medium text-[#4b5563]">{link.label}</a>
            )
          )}
          <button onClick={() => go("participation")} className="text-[13.5px] font-semibold bg-[#4f46e5] text-white px-4 py-2 rounded-lg text-center">Get started</button>
        </div>
      )}
    </header>
  );
}

// ─── Bottom CTA ──────────────────────────────────────────────────────────────
function BottomCTA({ onTrial }: { onTrial: () => void }) {
  return (
    <section className="bg-[#0b0b1a] py-16 md:py-24 px-5 md:px-6 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-center gap-8 mb-10 flex-wrap">
          {["No code", "No bank connection required", "Cancel any time"].map((item) => (
            <div key={item} className="flex items-center gap-2 text-[13px] text-[#9ca3af]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
              {item}
            </div>
          ))}
        </div>
        <h2 className="text-[28px] md:text-[48px] font-extrabold tracking-tight text-white mb-5 leading-tight">
          Use Thirvive to see the truth<br className="hidden md:block" /> of your cash.
        </h2>
        <p className="text-[15px] text-[#9ca3af] mb-10 max-w-md mx-auto leading-relaxed">
          Recover what you're already owed. Protect cash early, prepare governed actions and build evidence before unnecessary borrowing.
        </p>
        <button onClick={() => onTrial()} className="inline-block text-[15px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-8 py-4 rounded-xl transition-colors shadow-lg">
          Start 14-day free trial
        </button>
        <p className="text-[12px] text-[#6b7280] mt-4">No bank connection required · No credit card for trial</p>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer({ setPage }: { setPage: (p: Page) => void }) {
  const go = (p: Page) => { setPage(p); window.scrollTo({ top: 0 }); };
  const cols = [
    { heading: "Product", links: [
      { label: "Cash Path", page: null },
      { label: "Revenue Leakage Finder", page: null },
      { label: "Actions", page: null },
      { label: "Connections & AI Access", page: "mcp" as Page },
      { label: "Open app", page: "business-app" as Page },
    ]},
    { heading: "Company", links: [
      { label: "About", page: null }, { label: "Blog", page: null }, { label: "Changelog", page: null }, { label: "Open source", page: null },
    ]},
    { heading: "Legal", links: [
      { label: "Privacy policy", page: null }, { label: "Terms of service", page: null }, { label: "Data processing", page: null }, { label: "No-training policy", page: null },
    ]},
  ];
  return (
    <footer className="bg-[#0b0b1a] border-t border-white/10 px-5 md:px-6 py-10 md:py-14">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 mb-10 md:mb-14">
          <div className="col-span-2 md:col-span-1">
            <button onClick={() => go("home")} className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded-md bg-[#4f46e5] flex items-center justify-center text-white font-bold text-sm">T</span>
              <span className="font-semibold text-white text-[15px]">Thirvive</span>
            </button>
            <p className="text-[13px] text-[#6b7280] leading-relaxed max-w-xs">A business cash-resilience platform for understanding cash, recovering revenue, acting early, proving trust and creating opportunity.</p>
          </div>
          {cols.map((col) => (
            <div key={col.heading}>
              <div className="text-[11px] font-bold text-[#6b7280] uppercase tracking-widest mb-4">{col.heading}</div>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.page
                      ? <button onClick={() => go(l.page as Page)} className="text-[13px] text-[#9ca3af] hover:text-white transition-colors text-left">{l.label}</button>
                      : <a href="#" className="text-[13px] text-[#9ca3af] hover:text-white transition-colors">{l.label}</a>
                    }
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[12.5px] text-[#6b7280]">© 2026 Thirvive. Business cash resilience, evidence and opportunity.</p>
          <div className="flex items-center gap-5">
            {["Twitter", "GitHub", "LinkedIn"].map((s) => (
              <a key={s} href="#" className="text-[12.5px] text-[#6b7280] hover:text-white transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Context choice after a neutral sign-in ──────────────────────────────────
function ContextChoice({ onBusiness, onMarketplace, onBack }: { onBusiness: () => void; onMarketplace: () => void; onBack: () => void }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="h-14 px-6 bg-white/[0.82] [backdrop-filter:saturate(180%)_blur(16px)] border-b border-transparent flex items-center justify-between">
        <div className="flex items-center gap-2"><span className="w-7 h-7 rounded-md bg-[#4f46e5] flex items-center justify-center text-white font-bold text-sm">T</span><span className="font-semibold text-[#0b0b0f] text-[15px]">Thirvive</span></div>
        <button onClick={onBack} className="text-[13px] text-[#6b7280]">Sign out</button>
      </div>
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-8"><div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-2">Choose context</div><h1 className="text-[30px] font-extrabold tracking-tight text-[#0b0b0f]">Where do you want to work?</h1><p className="text-[14px] text-[#6b7280] mt-2">One person account can hold multiple legitimate contexts. Switching context never grants new authority.</p></div>
          <div className="grid md:grid-cols-2 gap-4">
            <button onClick={onBusiness} className="bg-white border border-gray-200 rounded-2xl p-6 text-left hover:border-[#4f46e5]/40 hover:shadow-sm transition-all"><div className="w-11 h-11 rounded-xl bg-[#4f46e5]/10 text-[#4f46e5] flex items-center justify-center font-extrabold mb-4">NB</div><div className="text-[16px] font-extrabold text-[#0b0b0f]">Nile Bakehouse</div><div className="text-[12px] text-[#6b7280] mt-1">Business workspace · Cash, Recover, Prove and Grow</div></button>
            <button onClick={onMarketplace} className="bg-white border border-gray-200 rounded-2xl p-6 text-left hover:border-[#4f46e5]/40 hover:shadow-sm transition-all"><div className="w-11 h-11 rounded-xl bg-[#4f46e5]/10 text-[#4f46e5] flex items-center justify-center font-extrabold mb-4">AD</div><div className="text-[16px] font-extrabold text-[#0b0b0f]">Marketplace</div><div className="text-[12px] text-[#6b7280] mt-1">Personal / Investor / Opportunity Partner context</div></button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [intent, setIntent] = useState<ParticipationIntent>(null);

  const go = (p: Page) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };

  if (page === "participation") {
    return (
      <RoleSelection
        onSelect={(role) => { setIntent(role); go("signup"); }}
        onSignIn={() => { setIntent(null); go("signin"); }}
        onBack={() => go("home")}
      />
    );
  }

  if (page === "signin") {
    return (
      <AuthPage
        defaultMode="signin"
        onSuccess={() => intent === "investor" ? go("marketplace") : intent === "business" ? go("business-app") : go("context-choice")}
        onBack={() => go("home")}
      />
    );
  }

  if (page === "signup") {
    return (
      <AuthPage
        defaultMode="signup"
        onSuccess={() => intent === "investor" ? go("investor-onboarding") : intent === "business" ? go("business-setup") : intent === "advisor" ? go("advisor-setup") : go("context-choice")}
        onBack={() => go("participation")}
      />
    );
  }


  if (page === "business-setup") {
    return <ProductApp initialIntent="business" startWithSetup onExit={() => go("home")} />;
  }

  if (page === "advisor-setup") {
    return <ProductApp initialIntent="advisor" startWithSetup onExit={() => go("home")} />;
  }

  if (page === "investor-onboarding") {
    return <ProductApp initialIntent="investor" startWithSetup onExit={() => go("home")} />;
  }

  if (page === "context-choice") {
    return <ContextChoice onBusiness={() => go("business-app")} onMarketplace={() => go("marketplace")} onBack={() => go("home")} />;
  }

  if (page === "business-app") {
    return <ProductApp initialIntent="business" onExit={() => go("home")} />;
  }

  if (page === "marketplace") {
    return <ProductApp initialIntent={intent === "business" ? "business" : "investor"} onExit={() => go("home")} />;
  }

  return (
    <div className="min-h-full">
      <Nav page={page} setPage={setPage} />
      <main>
        {page === "home" ? (
          <>
            <Hero
              onNav={(p) => {
                if (p === "directory") {
                  setIntent("investor");
                  go("signin");
                } else {
                  setPage(p as Page);
                }
              }}
              onGetStarted={() => go("participation")}
            />
            <LogoStrip />
            <Solution />
            <Problem />
            <HowItWorks />
            <Pricing />
            <FAQ />
            <BottomCTA onTrial={() => go("participation")} />
          </>
        ) : (
          <MCPPage />
        )}
      </main>
      <Footer setPage={setPage} />
    </div>
  );
}
