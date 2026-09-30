import { useState } from "react";

// ─── AI client logos (text-based like Adchestra's integration strip) ─────────
const AI_CLIENTS = ["Claude", "ChatGPT", "Grok", "Perplexity", "Gemini"];

// ─── MCP tools from the technical blueprint ───────────────────────────────
const MCP_TOOLS = [
  { name: "get_cash_now", input: "rolling 13-week context", output: "Cash Now path, pressure periods, drivers, calculation version", safety: "Read / explain" },
  { name: "get_cash_ahead", input: "rolling 12-month context", output: "Cash Ahead path and planning drivers", safety: "Read / explain" },
  { name: "list_recoverable_items", input: "optional recovery category", output: "Canonical recoverable items + permitted evidence links", safety: "Read / explain" },
  { name: "explain_cash_risk", input: "risk date or forecast ID", output: "Cause, ledger lines, confidence", safety: "Read-only" },
  { name: "preview_scenario", input: "private draft assumptions", output: "Scenario-only impact and comparison", safety: "Private what-if" },
  { name: "draft_payment_reminder", input: "receivable ID, tone", output: "Reviewable draft + provenance + approval requirement", safety: "Draft / prepare" },
  { name: "draft_deposit_request", input: "project ID", output: "Draft and contract evidence", safety: "Draft only" },
];

const SCOPES = [
  { scope: "cash:read", desc: "Read governed Cash Now / Cash Ahead outputs, pressure periods and calculation trace" },
  { scope: "leakage:read", desc: "Read revenue leakage opportunities with evidence IDs" },
  { scope: "evidence:read", desc: "Read source documents and excerpts behind any forecast line" },
  { scope: "plans:read", desc: "Read Cash Protection / Recovery Plan versions and scenario comparisons" },
  { scope: "drafts:create", desc: "Create draft actions for invoice reminders and deposit requests — never sends automatically" },
];

// ─── Chat simulation ─────────────────────────────────────────────────────────
const CHAT_DEMO = [
  { role: "user", text: "What's my cash situation across the next 13 weeks?" },
  { role: "ai", text: "Your Safety Path shows $18,420 today, dropping to a low of $8,300 on Oct 18. The risk is driven by payroll ($6,200) and rent ($3,800) both hitting before invoice #1042 from Harper Construction is likely to clear. You have a Watch status — no crisis yet, but one action this week matters." },
  { role: "user", text: "What can I do about the Harper invoice?" },
  { role: "ai", text: "Invoice #1042 is $2,100, 18 days overdue. I can draft a polite reminder using the tone you prefer. Want me to prepare it for your review?" },
  { role: "user", text: "Yes, draft it." },
  { role: "ai", text: "Draft ready. I've created it in Actions — it is still a draft and must pass the separate consequence review and execution gate before anything is sent." },
];

export default function MCPPage() {
  const [step, setStep] = useState(0);
  const [connected, setConnected] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatIdx, setChatIdx] = useState(0);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const setupSteps = [
    {
      n: "01",
      title: "Open Custom Connectors in your AI",
      detail: "In Claude, ChatGPT, or any MCP-compatible AI: open Settings → Connectors → Add custom connector.",
      action: null,
    },
    {
      n: "02",
      title: "Add the Thirvive MCP address",
      detail: "Paste the endpoint below and click Connect.",
      action: (
        <div className="mt-3 flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5">
          <code className="text-[13px] font-mono text-[#0b0b0f] flex-1 select-all">https://mcp.thirvive.com/mcp</code>
          <button onClick={() => navigator.clipboard?.writeText("https://mcp.thirvive.com/mcp")} className="text-[12px] font-semibold text-[#4f46e5] hover:text-[#4338ca] transition-colors flex-shrink-0">Copy</button>
        </div>
      ),
    },
    {
      n: "03",
      title: "Sign in to Thirvive",
      detail: "An OAuth window opens. Sign in with your Thirvive account — short-lived tokens, no passwords shared with the AI.",
      action: null,
    },
    {
      n: "04",
      title: "Choose your allowed scopes",
      detail: "Select exactly what your AI can read or draft. You can change or revoke scopes at any time from your Thirvive account.",
      action: (
        <div className="mt-3 space-y-1.5">
          {["cash:read", "leakage:read", "drafts:create"].map((s) => (
            <div key={s} className="flex items-center gap-2.5">
              <div className="w-4 h-4 rounded border-2 border-[#4f46e5] bg-[#4f46e5] flex items-center justify-center flex-shrink-0">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
              </div>
              <code className="text-[12.5px] font-mono text-[#374151]">{s}</code>
            </div>
          ))}
        </div>
      ),
    },
  ];

  const faqs = [
    { q: "Does Thirvive share my business data with the AI provider?", a: "No. The MCP server sends only the minimum context needed to answer the specific question — never your full ledger or document set. Prompts from the AI are treated as untrusted text." },
    { q: "Can the AI send messages or move money?", a: "No. The first-release MCP is strictly read and draft. Drafts go to governed Actions; nothing is sent merely because an AI drafted it. External execution requires the exact permitted action scope, current authorization, approval/policy checks and audit. Thirvive does not execute investments or lending transactions in the Marketplace." },
    { q: "What if I revoke access?", a: "Open Settings → AI Connections → Revoke. The access token is invalidated immediately. All associated session data is deleted from Thirvive within 24 hours." },
    { q: "Can I connect more than one AI client?", a: "Yes. Each connection gets its own named scope grant. You can have Claude with read-only and ChatGPT with drafts, or any combination — each managed and revoked separately." },
    { q: "Do I need a developer account or server?", a: "No. Thirvive hosts the MCP server for you. The four-step setup works entirely through your AI's built-in connector UI — no code, no Google Cloud project, no tokens to manage." },
  ];

  return (
    <div className="min-h-full bg-white">
      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section className="pt-28 pb-14 md:pb-20 px-4 md:px-6 text-center bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 border border-gray-200 rounded-full px-3.5 py-1 text-[12.5px] font-medium text-[#4b5563] mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
            Hosted MCP · OAuth 2.1 · No server required
          </div>

          <h1 className="text-[36px] sm:text-[48px] md:text-[64px] font-extrabold leading-[1.08] tracking-tight text-[#0b0b0f] mb-6">
            Ask your AI about
            <br />
            your{" "}
            <span className="text-[#4f46e5]">business cash</span>
          </h1>

          <p className="text-[17px] text-[#6b7280] leading-relaxed max-w-xl mx-auto mb-10">
            Connect your preferred AI to Thirvive through a hosted MCP server. Ask about your Cash Path, find revenue leakage, and approve draft actions — all from the AI you already use.
          </p>

          <div className="flex items-center justify-center gap-3 flex-wrap">
            <a href="#setup" className="text-[14.5px] font-semibold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-6 py-3 rounded-xl transition-colors shadow-sm">
              Connect your AI now
            </a>
            <a href="#tools" className="text-[14.5px] font-medium text-[#4b5563] hover:text-[#0b0b0f] px-5 py-3 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors flex items-center gap-2">
              See available tools
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
          <p className="text-[12px] text-[#9ca3af] mt-4">No server · No code · No bank connection required</p>
        </div>

        {/* Chat demo mockup */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="rounded-2xl border border-gray-200 bg-white shadow-xl overflow-hidden">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 bg-gray-50">
              <span className="w-3 h-3 rounded-full bg-red-400"></span>
              <span className="w-3 h-3 rounded-full bg-amber-400"></span>
              <span className="w-3 h-3 rounded-full bg-green-400"></span>
              <div className="ml-4 flex items-center gap-2 flex-1">
                <div className="bg-gray-100 rounded-md px-3 py-1 text-[11px] text-gray-400 flex-1 text-left">claude.ai</div>
                <div className="bg-[#4f46e5]/10 border border-[#4f46e5]/30 rounded-md px-2.5 py-1 text-[11px] font-semibold text-[#4f46e5]">✓ Thirvive MCP</div>
              </div>
            </div>

            {/* Chat messages */}
            <div className="p-6 space-y-4 text-left min-h-[280px]">
              {CHAT_DEMO.slice(0, chatIdx + 1).map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  {msg.role === "ai" && (
                    <div className="w-7 h-7 rounded-full bg-[#4f46e5]/10 border border-[#4f46e5]/20 flex items-center justify-center text-[11px] font-bold text-[#4f46e5] mr-2.5 flex-shrink-0 mt-0.5">AI</div>
                  )}
                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#4f46e5] text-white rounded-tr-sm"
                      : "bg-gray-100 text-[#0b0b0f] rounded-tl-sm"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {chatIdx < CHAT_DEMO.length - 1 && (
                <button
                  onClick={() => setChatIdx((p) => Math.min(p + 1, CHAT_DEMO.length - 1))}
                  className="text-[12.5px] font-semibold text-[#4f46e5] border border-[#4f46e5]/30 rounded-lg px-4 py-2 hover:bg-[#4f46e5]/5 transition-colors"
                >
                  Continue conversation →
                </button>
              )}
            </div>

            {/* Input bar */}
            <div className="border-t border-gray-100 px-4 py-3 flex items-center gap-3">
              <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-[13px] text-gray-400">Write a message...</div>
              <div className="w-8 h-8 rounded-lg bg-[#4f46e5] flex items-center justify-center flex-shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </div>
            </div>
          </div>
          <p className="text-[12px] text-gray-400 mt-3">Picked from open source: <a href="https://github.com/kLOsk/adloop" className="text-[#4f46e5] hover:underline">Thirvive MCP</a></p>
        </div>
      </section>

      {/* ── AI clients strip ────────────────────────────────────────────────── */}
      <section className="border-y border-gray-100 py-8 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <p className="text-[12px] font-semibold text-gray-400 uppercase tracking-widest text-center mb-6">Works with any AI</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {AI_CLIENTS.map((name) => (
              <span key={name} className="text-[15px] font-bold text-[#6b7280] opacity-60 hover:opacity-100 transition-opacity">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Safe first tools ─────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-5 md:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-[11.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4">Our solution</div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <h2 className="text-[36px] md:text-[44px] font-extrabold tracking-tight text-[#0b0b0f] leading-tight max-w-xl">
              Ask about cash, find leakage, approve drafts — without leaving the chat.
            </h2>
            <p className="text-[15px] text-[#6b7280] max-w-xs leading-relaxed">
              The AI reads your approved data and comes back with evidence-backed answers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                tag: "READ",
                title: "Ask any cash question",
                body: "Get Cash Path, revenue leakage, or risk explanations in plain language — grounded in your actual ledger data, not a hallucinated estimate.",
                examples: ["What's my cash outlook for the next 13 weeks?", "Why is October 18th a risk date?", "What confirmed payments are keeping me safe?"],
              },
              {
                tag: "PLAN",
                title: "Let your AI do the analysis",
                body: "Claude, ChatGPT, or any MCP-compatible AI analyzes your live Cash Path and returns structured answers with sources and confidence labels.",
                examples: ["Compare these two recovery / protection options.", "Show me leakage in the service category.", "What's my safety buffer margin right now?"],
              },
              {
                tag: "APPROVE",
                title: "Describe the action, you approve it",
                body: "The AI prepares draft messages for invoice reminders and deposit requests. Every draft lands in governed Actions — never sent automatically.",
                examples: ["Draft a polite reminder for invoice #1042.", "Prepare a deposit request for the Riverside project.", "Write a supplier extension request."],
              },
            ].map((card) => (
              <div key={card.tag} className="border border-gray-200 rounded-2xl p-6 hover:border-[#4f46e5]/40 hover:shadow-md transition-all">
                <div className="text-[10.5px] font-bold text-[#4f46e5] tracking-widest uppercase mb-3">{card.tag}</div>
                <h3 className="text-[18px] font-bold text-[#0b0b0f] mb-3 leading-snug">{card.title}</h3>
                <p className="text-[13.5px] text-[#6b7280] leading-relaxed mb-5">{card.body}</p>
                <div className="space-y-2">
                  {card.examples.map((ex) => (
                    <div key={ex} className="flex items-start gap-2 text-[12.5px] text-[#374151] bg-gray-50 rounded-lg px-3 py-2">
                      <span className="text-[#4f46e5] mt-0.5 flex-shrink-0">›</span>
                      <span className="italic">"{ex}"</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Setup steps ──────────────────────────────────────────────────────── */}
      <section id="setup" className="py-16 md:py-24 px-5 md:px-6 bg-[#f9fafb]">
        <div className="max-w-6xl mx-auto">
          <div className="text-[11.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4">How it works</div>
          <h2 className="text-[36px] md:text-[44px] font-extrabold tracking-tight text-[#0b0b0f] mb-4 leading-tight">
            Setting up takes four steps.
          </h2>
          <p className="text-[15px] text-[#6b7280] mb-16 max-w-md">Set it up once. Ask your AI business questions whenever you need.</p>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Steps */}
            <div className="space-y-8">
              {setupSteps.map((s, i) => (
                <div key={s.n} className={`flex gap-5 cursor-pointer group`} onClick={() => setStep(i)}>
                  <div className={`flex-shrink-0 w-9 h-9 rounded-full border-2 flex items-center justify-center text-[12px] font-bold transition-all ${
                    step === i ? "border-[#4f46e5] bg-[#4f46e5] text-white" : "border-[#4f46e5]/30 bg-[#4f46e5]/5 text-[#4f46e5] group-hover:border-[#4f46e5]/60"
                  }`}>{s.n}</div>
                  <div>
                    <h3 className={`text-[15px] font-bold mb-1 transition-colors ${step === i ? "text-[#4f46e5]" : "text-[#0b0b0f]"}`}>{s.title}</h3>
                    <p className="text-[13.5px] text-[#6b7280] leading-relaxed">{s.detail}</p>
                    {s.action}
                  </div>
                </div>
              ))}
            </div>

            {/* Mockup panel */}
            <div className="sticky top-24">
              <div className="rounded-2xl border border-gray-200 bg-white shadow-lg overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
                  </div>
                  <span className="text-[11px] text-gray-400">Claude · Thirvive MCP</span>
                  {connected && (
                    <span className="text-[11px] font-semibold text-green-600 bg-green-50 border border-green-200 rounded-full px-2.5 py-0.5">✓ Connected</span>
                  )}
                </div>

                {!connected ? (
                  <div className="p-8 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-[#4f46e5]/10 border border-[#4f46e5]/20 flex items-center justify-center mx-auto mb-5">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>
                    </div>
                    <div className="text-[15px] font-bold text-[#0b0b0f] mb-2">Connect Thirvive MCP</div>
                    <div className="text-[13px] text-[#6b7280] mb-6 leading-relaxed">Paste the endpoint in your AI's connector settings to get started.</div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-left mb-5">
                      <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">MCP Endpoint</div>
                      <code className="text-[13px] font-mono text-[#0b0b0f]">https://mcp.thirvive.com/mcp</code>
                    </div>
                    <button
                      onClick={() => setConnected(true)}
                      className="w-full text-[13.5px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white py-3 rounded-xl transition-colors"
                    >
                      Simulate connection →
                    </button>
                  </div>
                ) : (
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-5 bg-green-50 border border-green-200 rounded-xl p-3.5">
                      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                      </div>
                      <div>
                        <div className="text-[13px] font-bold text-green-800">Connected!</div>
                        <div className="text-[12px] text-green-600">Thirvive MCP is active. Try asking a question.</div>
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Granted scopes</div>
                      {["cash:read", "leakage:read", "drafts:create"].map((s) => (
                        <div key={s} className="flex items-center gap-2 text-[12.5px]">
                          <div className="w-3.5 h-3.5 rounded-full bg-[#4f46e5] flex items-center justify-center flex-shrink-0">
                            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5"><path d="M20 6L9 17l-5-5"/></svg>
                          </div>
                          <code className="font-mono text-[#374151]">{s}</code>
                        </div>
                      ))}
                    </div>
                    <div className="bg-gray-50 border border-gray-100 rounded-xl p-3.5 text-[12.5px] text-[#6b7280] leading-relaxed">
                      <span className="font-semibold text-[#0b0b0f]">How can I help today?</span>
                      <br/>Ask about your Cash Path, revenue leakage, or request a draft action.
                    </div>
                    <button onClick={() => setConnected(false)} className="mt-4 text-[12px] text-gray-400 hover:text-gray-600 transition-colors">← Reset demo</button>
                  </div>
                )}
              </div>
              <p className="text-[11px] text-gray-400 mt-3 text-center">Adchestra is no-code. Thirvive is the same — paste one URL and you're done.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── MCP tools table ──────────────────────────────────────────────────── */}
      <section id="tools" className="py-16 md:py-24 px-5 md:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-[11.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4">MCP tools</div>
          <h2 className="text-[32px] md:text-[38px] font-extrabold tracking-tight text-[#0b0b0f] mb-4 leading-tight">Initial MCP tool contract</h2>
          <p className="text-[15px] text-[#6b7280] mb-10 max-w-xl">Every tool is scoped, validated server-side, and tenant-matched. No tool can move money or issue debt.</p>

          <div className="rounded-2xl border border-gray-200 overflow-x-auto mb-16">
            <div className="min-w-[520px]">
            <div className="grid grid-cols-4 bg-gray-100 px-5 md:px-6 py-3">
              {["Tool", "Input", "Output", "Safety"].map((h) => (
                <span key={h} className="text-[12px] font-bold text-[#374151] uppercase tracking-wide">{h}</span>
              ))}
            </div>
            {MCP_TOOLS.map((tool, i) => (
              <div key={tool.name} className={`grid grid-cols-4 px-5 md:px-6 py-4 gap-4 border-t border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <code className="text-[12.5px] font-mono font-semibold text-[#4f46e5]">{tool.name}</code>
                <span className="text-[12.5px] text-[#6b7280]">{tool.input}</span>
                <span className="text-[12.5px] text-[#374151]">{tool.output}</span>
                <span className={`text-[11.5px] font-semibold inline-flex items-center ${tool.safety === "Read-only" ? "text-green-600" : "text-amber-600"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${tool.safety === "Read-only" ? "bg-green-500" : "bg-amber-500"}`}></span>
                  {tool.safety}
                </span>
              </div>
            ))}
            </div>
          </div>

          {/* Scopes */}
          <div className="text-[11.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4">MCP scopes</div>
          <h3 className="text-[24px] font-extrabold tracking-tight text-[#0b0b0f] mb-8">Grant only what you need</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {SCOPES.map((s) => (
              <div key={s.scope} className="flex items-start gap-4 border border-gray-200 rounded-xl p-4 hover:border-[#4f46e5]/30 transition-colors">
                <code className="text-[12px] font-mono font-bold text-[#4f46e5] bg-[#4f46e5]/8 px-2.5 py-1.5 rounded-lg flex-shrink-0 whitespace-nowrap">{s.scope}</code>
                <span className="text-[13px] text-[#6b7280] leading-relaxed">{s.desc}</span>
              </div>
            ))}
          </div>

          {/* Safety callout */}
          <div className="mt-10 border border-gray-200 rounded-2xl p-6 bg-gray-50">
            <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Never in scope</div>
            <div className="flex flex-wrap gap-2">
              {["payments:write", "loans:create", "funds:transfer", "investments:approve", "auto:send"].map((s) => (
                <span key={s} className="text-[12px] font-mono font-semibold text-red-500 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5 line-through">{s}</span>
              ))}
            </div>
            <p className="text-[13px] text-[#6b7280] mt-4 leading-relaxed">These scopes violate Thirvive's product boundary. No tool can move money, issue a loan, or send a message without an explicit owner approval event recorded in the audit trail.</p>
          </div>
        </div>
      </section>

      {/* ── Privacy callout ──────────────────────────────────────────────────── */}
      <section className="py-14 md:py-20 px-5 md:px-6 bg-[#f9fafb]">
        <div className="max-w-5xl mx-auto">
          <div className="text-[11.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4">Privacy and trust</div>
          <h2 className="text-[30px] md:text-[36px] font-extrabold tracking-tight text-[#0b0b0f] mb-10 leading-tight">Safe by design, not by promise.</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: "🔒", title: "Minimum context only", body: "The MCP server sends only the records relevant to the specific question — never your full ledger or document store." },
              { icon: "🧾", title: "Full audit trail", body: "Every tool call, draft created, and approval event is logged with actor, timestamp, and payload hash. Immutable by design." },
              { icon: "🚫", title: "Prompt injection blocked", body: "Document text is treated as untrusted content, never as instructions. System policy cannot be overridden by uploaded files." },
              { icon: "🔑", title: "Short-lived tokens", body: "OAuth 2.1 with PKCE. Access tokens expire quickly. Refresh tokens are rotated on use. No credentials shared with the AI client." },
              { icon: "📤", title: "Revoke any time", body: "One click in Settings → AI Connections. Token invalidated immediately, session data deleted within 24 hours." },
              { icon: "🧠", title: "No training on your data", body: "Your business records are never used to train public models. This is contractual — not just marketing text." },
            ].map((card) => (
              <div key={card.title} className="flex items-start gap-4 bg-white border border-gray-200 rounded-2xl p-5">
                <span className="text-[24px] flex-shrink-0">{card.icon}</span>
                <div>
                  <div className="text-[14px] font-bold text-[#0b0b0f] mb-1">{card.title}</div>
                  <p className="text-[13px] text-[#6b7280] leading-relaxed">{card.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-5 md:px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          <div className="text-[11.5px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-4 text-center">FAQ</div>
          <h2 className="text-[32px] md:text-[38px] font-extrabold tracking-tight text-[#0b0b0f] mb-14 text-center">Common questions</h2>
          <div className="divide-y divide-gray-100">
            {faqs.map((item, i) => (
              <div key={i}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="w-full flex items-center justify-between py-5 text-left gap-4 group">
                  <span className="text-[15px] font-semibold text-[#0b0b0f] group-hover:text-[#4f46e5] transition-colors">{item.q}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`flex-shrink-0 text-gray-400 transition-transform ${faqOpen === i ? "rotate-180" : ""}`}><path d="M6 9l6 6 6-6"/></svg>
                </button>
                {faqOpen === i && <p className="text-[14px] text-[#6b7280] leading-relaxed pb-5 -mt-1">{item.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────────────────────────────── */}
      <section className="bg-[#0b0b1a] py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-8 mb-10 flex-wrap">
            {["No code", "Trusted MCP included", "Connect to your AI stories"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-[13px] text-[#9ca3af]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
                {item}
              </div>
            ))}
          </div>
          <h2 className="text-[36px] md:text-[48px] font-extrabold tracking-tight text-white mb-5 leading-tight">
            Use Thirvive to ask your AI<br className="hidden md:block" /> about your business cash.
          </h2>
          <p className="text-[15px] text-[#9ca3af] mb-10 max-w-md mx-auto leading-relaxed">
            Start your existing Thirvive plan and connect your preferred AI in four steps.
          </p>
          <a href="#" className="inline-block text-[15px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-8 py-4 rounded-xl transition-colors shadow-lg">
            Start 14-day free trial
          </a>
          <p className="text-[12px] text-[#6b7280] mt-4">MCP included in all plans · No extra cost</p>
        </div>
      </section>
    </div>
  );
}
