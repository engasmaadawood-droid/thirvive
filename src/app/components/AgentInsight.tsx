import { useState } from "react";

type AgentTone = "info" | "attention" | "ready";

interface AgentInsightProps {
  agent: string;
  title: string;
  body: string;
  findings?: string[];
  primaryLabel?: string;
  secondaryLabel?: string;
  tone?: AgentTone;
  onPrimary?: () => void;
  onSecondary?: () => void;
}

const toneMap: Record<AgentTone, { wrap: string; icon: string; pill: string }> = {
  info: {
    wrap: "bg-[#4f46e5]/5 border-[#4f46e5]/20",
    icon: "bg-[#4f46e5]/10 text-[#4f46e5]",
    pill: "bg-white text-[#4f46e5] border-[#4f46e5]/20",
  },
  attention: {
    wrap: "bg-amber-50 border-amber-200",
    icon: "bg-amber-100 text-amber-700",
    pill: "bg-white text-amber-700 border-amber-200",
  },
  ready: {
    wrap: "bg-green-50 border-green-200",
    icon: "bg-green-100 text-green-700",
    pill: "bg-white text-green-700 border-green-200",
  },
};

export default function AgentInsight({
  agent,
  title,
  body,
  findings = [],
  primaryLabel,
  secondaryLabel,
  tone = "info",
  onPrimary,
  onSecondary,
}: AgentInsightProps) {
  const [expanded, setExpanded] = useState(false);
  const t = toneMap[tone];

  return (
    <section className={`rounded-2xl border p-5 ${t.wrap}`}>
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${t.icon}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2a7 7 0 00-7 7c0 2.4 1.2 4.5 3 5.8V19a2 2 0 002 2h4a2 2 0 002-2v-4.2A7 7 0 0012 2z" />
            <path d="M9 18h6M10 14h4" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className={`text-[10.5px] font-bold uppercase tracking-widest border rounded-full px-2.5 py-1 ${t.pill}`}>{agent}</span>
            <span className="text-[10.5px] font-semibold text-[#6b7280]">Governed agent insight</span>
          </div>
          <h3 className="text-[15px] font-extrabold text-[#0b0b0f]">{title}</h3>
          <p className="text-[13px] leading-relaxed text-[#6b7280] mt-1 max-w-3xl">{body}</p>

          {findings.length > 0 && (
            <div className="mt-3">
              <button onClick={() => setExpanded((v) => !v)} className="text-[12.5px] font-semibold text-[#4f46e5] hover:text-[#4338ca]">
                {expanded ? "Hide investigation" : `See what ${agent} checked`} {expanded ? "↑" : "↓"}
              </button>
              {expanded && (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {findings.map((finding) => (
                    <div key={finding} className="bg-white/80 border border-white rounded-xl px-3.5 py-2.5 text-[12px] text-[#374151] flex gap-2">
                      <span className="text-[#4f46e5] font-bold">✓</span>
                      <span>{finding}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {(primaryLabel || secondaryLabel) && (
            <div className="flex items-center gap-2 mt-4 flex-wrap">
              {primaryLabel && (
                <button onClick={onPrimary} className="text-[12.5px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-4 py-2.5 rounded-xl transition-colors">
                  {primaryLabel}
                </button>
              )}
              {secondaryLabel && (
                <button onClick={onSecondary} className="text-[12.5px] font-semibold bg-white border border-gray-200 text-[#374151] hover:border-[#4f46e5]/40 px-4 py-2.5 rounded-xl transition-colors">
                  {secondaryLabel}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-black/5 text-[11px] text-[#6b7280]">
        Agent output is a recommendation or draft. Canonical business data, approvals and execution remain in their governed workflows.
      </div>
    </section>
  );
}
