import { useState } from "react";
import AgentInsight from "../components/AgentInsight";

const SCENARIOS = {
  safety: {
    label: "Safety Path",
    desc: "Confirmed income and confirmed bills only.",
    color: "text-[#4f46e5]",
    bg: "bg-[#4f46e5]",
    values: { d30: "+42,000", d60: "+8,000", low: "-10,000 Jan" },
    lowColor: "text-red-600",
  },
  expected: {
    label: "Expected Path",
    desc: "Safety Path plus likely income and probable costs.",
    color: "text-green-700",
    bg: "bg-green-500",
    values: { d30: "+55,000", d60: "+26,000", low: "+12,000 Jan" },
    lowColor: "text-green-600",
  },
  growth: {
    label: "Growth Path",
    desc: "Expected Path plus owner-selected growth assumptions.",
    color: "text-blue-700",
    bg: "bg-blue-500",
    values: { d30: "+68,000", d60: "+47,000", low: "+35,000 Jan" },
    lowColor: "text-blue-600",
  },
};

type ScenarioKey = "safety" | "expected" | "growth";

const ASSUMPTIONS = [
  { label: "New wholesale contract (3 cafés)", amount: "45,000 EGP/mo", confidence: "likely", reason: "Two verbal agreements, one pending signature" },
  { label: "Staff hire · 2 additional bakers", amount: "-12,000 EGP/mo", confidence: "uncertain", reason: "Planned if growth contract confirms" },
  { label: "Packaging volume increase", amount: "-4,000 EGP/mo", confidence: "likely", reason: "Required for new wholesale volumes" },
];

const CONF_CONFIG: Record<string, string> = {
  confirmed: "text-green-700 bg-green-50 border-green-200",
  likely: "text-amber-700 bg-amber-50 border-amber-200",
  uncertain: "text-gray-600 bg-gray-100 border-gray-300",
};

export default function ScenarioComparison() {
  const [active, setActive] = useState<ScenarioKey>("expected");
  const [editingAssumption, setEditingAssumption] = useState<number | null>(null);

  const activeScenario = SCENARIOS[active];

  return (
    <div className="p-6 space-y-6">
      <div>
        <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-1">Scenarios · Private what-if</div>
        <h1 className="text-[24px] font-extrabold text-[#0b0b0f]">Compare scenarios</h1>
        <p className="text-[13.5px] text-[#6b7280] max-w-xl mt-1">Test realistic futures as private branches. A Scenario can be saved or adopted into a planning version only after review; it never silently edits Cash Now.</p>
      </div>

      <AgentInsight
        agent="Scenario Agent"
        title="Describe the what-if in business language; Thirvive will draft assumptions for review"
        body="The Scenario Agent can translate a natural-language question into a private scenario draft, but every assumption stays visible and editable before preview or adoption."
        findings={["Current baseline/version", "Draft assumptions only", "13-week Cash Now boundary preserved"]}
        primaryLabel="Describe a what-if"
        secondaryLabel="Review assumptions"
      />

      {/* Comparison table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="text-[14px] font-bold text-[#0b0b0f]">Compare possible futures · EGP</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-6 py-3 text-[11px] font-bold text-gray-500 uppercase tracking-wide w-32">Horizon</th>
                {(["safety", "expected", "growth"] as ScenarioKey[]).map((key) => (
                  <th key={key} className="px-6 py-3">
                    <button onClick={() => setActive(key)}
                      className={`w-full text-left rounded-xl px-3 py-2 transition-colors ${active === key ? "bg-[#4f46e5]/10 border border-[#4f46e5]/30" : "hover:bg-gray-100"}`}>
                      <div className={`text-[12px] font-bold ${active === key ? "text-[#4f46e5]" : "text-[#374151]"}`}>{SCENARIOS[key].label}</div>
                      <div className="text-[10.5px] text-gray-400 mt-0.5 font-normal">{SCENARIOS[key].desc}</div>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { label: "13 weeks", key: "d30" },
                { label: "12 months", key: "d60" },
                { label: "36-month outlook", key: "low" },
              ].map((row) => (
                <tr key={row.label} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-[13px] font-semibold text-[#374151]">{row.label}</td>
                  {(["safety", "expected", "growth"] as ScenarioKey[]).map((key) => {
                    const val = SCENARIOS[key].values[row.key as keyof typeof SCENARIOS.safety.values];
                    const isNeg = val.startsWith("-");
                    return (
                      <td key={key} className={`px-6 py-4 text-[14px] font-extrabold ${active === key ? (isNeg ? "text-red-600" : "text-[#0b0b0f]") : "text-gray-400"}`}>
                        {val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Active scenario detail */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-5">
          <div>
            <div className={`text-[11px] font-bold uppercase tracking-wide mb-1 ${activeScenario.color}`}>{activeScenario.label}</div>
            <p className="text-[13.5px] text-[#6b7280]">{activeScenario.desc}</p>
          </div>
          <div className="flex gap-2">
            <button className="text-[12.5px] font-semibold border border-gray-200 text-[#374151] px-4 py-2 rounded-xl hover:border-gray-300">Edit assumptions</button>
            <button className="text-[12.5px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white px-4 py-2 rounded-xl">Adopt planning version</button>
          </div>
        </div>

        {/* Mini chart bars */}
        <div className="space-y-3 mb-6">
          {[
            { label: "13 weeks", val: active === "safety" ? 42 : active === "expected" ? 55 : 68, max: 80 },
            { label: "12 months", val: active === "safety" ? 8 : active === "expected" ? 26 : 47, max: 80 },
          ].map((r) => (
            <div key={r.label}>
              <div className="flex justify-between text-[12px] font-semibold mb-1.5">
                <span className="text-gray-500">{r.label}</span>
                <span className="text-[#0b0b0f]">+{r.val},000 EGP</span>
              </div>
              <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                <div className="h-full rounded-full bg-[#4f46e5]" style={{ width: `${(r.val / r.max) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>

        {active === "growth" && (
          <>
            <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-3">Growth assumptions</div>
            <div className="space-y-3">
              {ASSUMPTIONS.map((a, i) => (
                <div key={i} className="flex items-start gap-4 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                      <span className="text-[13px] font-semibold text-[#0b0b0f]">{a.label}</span>
                      <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full border ${CONF_CONFIG[a.confidence]}`}>{a.confidence}</span>
                    </div>
                    <div className="text-[12px] text-gray-400">{a.reason}</div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className={`text-[14px] font-bold ${a.amount.startsWith("-") ? "text-red-600" : "text-green-600"}`}>{a.amount}</div>
                    <button onClick={() => setEditingAssumption(editingAssumption === i ? null : i)} className="text-[11.5px] font-semibold text-[#4f46e5] hover:underline">Edit</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {(["safety", "expected", "growth"] as ScenarioKey[]).map((key) => {
          const s = SCENARIOS[key];
          return (
            <button key={key} onClick={() => setActive(key)}
              className={`text-left rounded-2xl border p-5 transition-all ${active === key ? "border-[#4f46e5]/40 bg-[#4f46e5]/5 shadow-sm" : "border-gray-200 bg-white hover:border-gray-300"}`}>
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded-full ${s.bg}`} />
                <span className={`text-[13px] font-bold ${active === key ? "text-[#4f46e5]" : "text-[#0b0b0f]"}`}>{s.label}</span>
              </div>
              <p className="text-[12px] text-[#6b7280] leading-relaxed">{s.desc}</p>
              <div className="mt-3 flex items-end justify-between">
                <span className="text-[11px] text-gray-400">13w</span>
                <span className={`text-[16px] font-extrabold ${active === key ? "text-[#4f46e5]" : "text-[#0b0b0f]"}`}>{s.values.d30}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-[13px] text-[#6b7280] leading-relaxed">
        <strong className="text-[#0b0b0f]">Scenarios are private.</strong> Editing an assumption or promoting a scenario does not affect your real Cash Path until you confirm. You can always delete a scenario — underlying data remains unchanged.
      </div>
    </div>
  );
}
