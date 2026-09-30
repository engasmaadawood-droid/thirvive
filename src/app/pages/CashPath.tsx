import { useState, useEffect } from "react";
import { api } from "../../lib/api";
import { BUSINESS, CASH_PATH_30D, LOW_POINTS } from "../data";
import AgentInsight from "../components/AgentInsight";

type Horizon = "13w" | "12m" | "36m";

const STATUS_CONFIG = {
  safe: { label: "Safe", bg: "bg-green-50", border: "border-green-200", text: "text-green-700", dot: "bg-green-500" },
  watch: { label: "Watch", bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", dot: "bg-amber-500" },
  action: { label: "Action needed", bg: "bg-red-50", border: "border-red-200", text: "text-red-700", dot: "bg-red-500" },
  plan: { label: "Plan ahead", bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-600", dot: "bg-blue-500" },
} as const;

function StatusBadge({ status }: { status: string }) {
  const cfg = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG] ?? STATUS_CONFIG.safe;
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11.5px] font-semibold px-2.5 py-1 rounded-full border ${cfg.bg} ${cfg.border} ${cfg.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`}></span>
      {cfg.label}
    </span>
  );
}

// Normalize API data shape to a common chart shape
function normalizeForChart(safetyPath: any[], expectedPath: any[]) {
  return safetyPath.map((d, i) => ({
    date: d.date?.slice(5) ?? d.date,
    safety: d.balance ?? d.safety,
    expected: expectedPath[i]?.balance ?? expectedPath[i]?.expected ?? d.balance,
    status: d.status,
  }));
}

function CashChart({ rows, safetyBuffer }: { rows: { date: string; safety: number; expected: number; status: string }[]; safetyBuffer: number }) {
  if (!rows.length) return null;
  const w = 700; const h = 160; const pad = 20;
  const maxVal = Math.max(...rows.map((d) => d.expected)) * 1.1;
  const minVal = Math.min(...rows.map((d) => d.safety), safetyBuffer) * 0.85;
  const range = maxVal - minVal || 1;
  const toX = (i: number) => pad + (i / (rows.length - 1)) * (w - pad * 2);
  const toY = (v: number) => h - pad - ((v - minVal) / range) * (h - pad * 2);
  const spath = rows.map((d, i) => `${i === 0 ? "M" : "L"} ${toX(i)} ${toY(d.safety)}`).join(" ");
  const epath = rows.map((d, i) => `${i === 0 ? "M" : "L"} ${toX(i)} ${toY(d.expected)}`).join(" ");
  const sfill = [...rows.map((d, i) => `${i === 0 ? "M" : "L"} ${toX(i)} ${toY(d.safety)}`), `L ${toX(rows.length - 1)} ${h - pad}`, `L ${pad} ${h - pad}`, "Z"].join(" ");
  const bufferY = toY(safetyBuffer);
  const step = Math.max(1, Math.floor(rows.length / 8));
  return (
    <div className="relative w-full overflow-hidden">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" preserveAspectRatio="none">
        <line x1={pad} y1={bufferY} x2={w - pad} y2={bufferY} stroke="#ef4444" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
        <text x={pad + 4} y={bufferY - 5} fontSize="9" fill="#ef4444" opacity="0.7">Safety buffer ${(safetyBuffer / 1000).toFixed(0)}k</text>
        <path d={`${rows.map((d, i) => `${i === 0 ? "M" : "L"} ${toX(i)} ${toY(d.expected)}`).join(" ")} L ${toX(rows.length - 1)} ${h - pad} L ${pad} ${h - pad} Z`} fill="#4f46e5" opacity="0.06" />
        <path d={sfill} fill="#4f46e5" opacity="0.12" />
        <path d={epath} fill="none" stroke="#4f46e5" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.5" />
        <path d={spath} fill="none" stroke="#4f46e5" strokeWidth="2" />
        {rows.map((d, i) => d.status === "action" && (
          <g key={i}>
            <circle cx={toX(i)} cy={toY(d.safety)} r="5" fill="#ef4444" />
            <circle cx={toX(i)} cy={toY(d.safety)} r="8" fill="none" stroke="#ef4444" strokeWidth="1.5" opacity="0.4" />
          </g>
        ))}
        {rows.map((d, i) => (
          <circle key={i} cx={toX(i)} cy={toY(d.safety)} r="3" fill="white" stroke="#4f46e5" strokeWidth="1.5" />
        ))}
        {rows.map((d, i) => i % step === 0 && (
          <text key={i} x={toX(i)} y={h - 3} fontSize="8.5" fill="#9ca3af" textAnchor="middle">{d.date}</text>
        ))}
      </svg>
      <div className="flex items-center gap-5 mt-2">
        <div className="flex items-center gap-1.5"><div className="w-6 h-0.5 bg-[#4f46e5] rounded"></div><span className="text-[11px] text-gray-500 font-medium">Safety Path</span></div>
        <div className="flex items-center gap-1.5"><div className="w-6 border-t-2 border-dashed border-[#4f46e5] opacity-50"></div><span className="text-[11px] text-gray-500 font-medium">Expected Path</span></div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500 flex-shrink-0"></div><span className="text-[11px] text-gray-500 font-medium">Low point</span></div>
      </div>
    </div>
  );
}

// Mock cash path response shape
function mockCashPathResponse(horizon: Horizon) {
  const rows = CASH_PATH_30D;
  return {
    safetyBuffer: BUSINESS.safetyBuffer,
    openingBalance: 22400,
    currency: "USD",
    horizon,
    safetyPath: rows.map((r) => ({ date: r.date, balance: r.safety, status: r.status })),
    expectedPath: rows.map((r) => ({ date: r.date, balance: r.expected })),
    lowPoints: LOW_POINTS.map((lp) => ({ date: lp.date, safetyBalance: lp.safety, gap: lp.gap, sources: lp.sources })),
    sourceLedger: [],
  };
}

export default function CashPath() {
  const [horizon, setHorizon] = useState<Horizon>("13w");
  const [data, setData] = useState<any>(mockCashPathResponse("13w"));
  const [loading, setLoading] = useState(true);
  const [apiOk, setApiOk] = useState(false);
  const [sourceOpen, setSourceOpen] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    api.cashPath.get(horizon === "13w" ? "13w" : "12m")
      .then((d) => { setData(d); setApiOk(true); })
      .catch(() => { setData(mockCashPathResponse(horizon)); setApiOk(false); })
      .finally(() => setLoading(false));
  }, [horizon]);

  const safetyPath: any[] = data?.safetyPath ?? [];
  const expectedPath: any[] = data?.expectedPath ?? [];
  const lowPoints: any[] = data?.lowPoints ?? [];
  const sourceLedger: any[] = data?.sourceLedger ?? [];
  const safetyBuffer = data?.safetyBuffer ?? BUSINESS.safetyBuffer;
  const openingBalance = data?.openingBalance ?? 22400;

  const chartRows = normalizeForChart(safetyPath, expectedPath);
  const overallStatus = chartRows.some((d) => d.status === "action") ? "action" : chartRows.some((d) => d.status === "watch") ? "watch" : "safe";
  const lp = lowPoints[0];
  const daysToLow = lp ? safetyPath.findIndex((d) => d.date === lp.date || d.date?.includes(lp.date?.slice(5) ?? "")) : null;

  return (
    <div className="p-4 md:p-6 space-y-5 md:space-y-6">
      {!apiOk && !loading && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-[12.5px] text-amber-700 flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Showing demo data · Deploy the Supabase edge function from Make settings to enable live data
        </div>
      )}

      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <StatusBadge status={overallStatus} />
          <p className="text-[13px] text-[#6b7280] mt-2 max-w-lg">
            {lp ? <>Safety Path falls below the buffer (${safetyBuffer.toLocaleString()}) on <strong className="text-[#0b0b0f]">{lp.date}</strong>. Recovering outstanding invoices this week would close the gap.</> : <>Safety Path stays above the buffer for the full {horizon} horizon.</>}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {([
            { id: "13w", label: "Cash Now · 13 weeks" },
            { id: "12m", label: "Cash Ahead · 12 months" },
            { id: "36m", label: "Strategic · 36 months" },
          ] as { id: Horizon; label: string }[]).map((item) => (
            <button key={item.id} onClick={() => setHorizon(item.id)}
              className={`text-[12px] font-semibold px-3.5 py-2 rounded-lg transition-colors ${horizon === item.id ? "bg-[#4f46e5] text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-[#4f46e5]/40"}`}>{item.label}</button>
          ))}
        </div>
      </div>

      <AgentInsight
        agent="Cash Resilience Agent"
        title="The next pressure point is driven by timing, not a second AI forecast"
        body="Thirvive is reading the Cash Engine output, checking linked receivables and required outflows, and prioritizing what deserves attention. It does not calculate a competing Cash Path."
        findings={["Cash Engine low point and safety-buffer comparison", "Linked payroll/rent obligations", "Expected customer payment timing and evidence status"]}
        primaryLabel="Investigate drivers"
        secondaryLabel="Ask Thirvive"
        tone="attention"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Safety Path today", value: `$${openingBalance.toLocaleString()}`, sub: "Confirmed cash", color: "text-[#0b0b0f]" },
          { label: "Expected Path today", value: `$${(chartRows[0]?.expected ?? openingBalance).toLocaleString()}`, sub: "Confirmed + likely", color: "text-[#0b0b0f]" },
          { label: "Safety buffer", value: `$${safetyBuffer.toLocaleString()}`, sub: "Owner-set minimum", color: "text-[#6b7280]" },
          daysToLow != null && lp
            ? { label: "Days to low point", value: `${daysToLow} days`, sub: `${lp.date} · $${(lp.safetyBalance ?? lp.safety ?? 0).toLocaleString()} low`, color: "text-amber-600" }
            : { label: "Horizon status", value: "On track", sub: `No low point in ${horizon}`, color: "text-green-600" },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-gray-200 px-5 py-4">
            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">{kpi.label}</div>
            <div className={`text-[24px] font-extrabold tracking-tight ${kpi.color}`}>{loading ? "…" : kpi.value}</div>
            <div className="text-[11.5px] text-gray-400 mt-0.5">{kpi.sub}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[15px] font-bold text-[#0b0b0f]">Cash Path · {horizon === "13w" ? "13-week Cash Now" : horizon === "12m" ? "12-month Cash Ahead" : "36-month Strategic Outlook"}</h2>
          <span className="text-[11.5px] text-gray-400">Every number has a source · click any date to inspect</span>
        </div>
        {loading ? (
          <div className="h-40 flex items-center justify-center"><div className="w-7 h-7 border-2 border-[#4f46e5] border-t-transparent rounded-full animate-spin"></div></div>
        ) : (
          <CashChart rows={chartRows} safetyBuffer={safetyBuffer} />
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="px-4 md:px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-[15px] font-bold text-[#0b0b0f]">Date ledger</h2>
          <span className="text-[12px] text-gray-400 hidden sm:block">Click any row to view source proof</span>
        </div>
        <div className="overflow-x-auto">
        <div className="divide-y divide-gray-50 min-w-[520px]">
          <div className="grid grid-cols-5 px-4 md:px-6 py-2.5 bg-gray-50">
            {["Date", "Safety Path", "Expected Path", "Status", "Source"].map((h) => (
              <span key={h} className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">{h}</span>
            ))}
          </div>
          {chartRows.map((row, i) => {
            const ledgerEntry = sourceLedger.find((l) => l.date === safetyPath[i]?.date);
            return (
              <div key={i}>
                <button onClick={() => ledgerEntry && setSourceOpen(sourceOpen === row.date ? null : row.date)}
                  className="w-full grid grid-cols-5 px-4 md:px-6 py-3 text-left hover:bg-gray-50 transition-colors">
                  <span className="text-[13px] font-semibold text-[#0b0b0f]">{row.date}</span>
                  <span className="text-[13px] font-semibold text-[#0b0b0f]">${row.safety.toLocaleString()}</span>
                  <span className="text-[13px] text-[#6b7280]">${row.expected.toLocaleString()}</span>
                  <span><StatusBadge status={row.status} /></span>
                  <span className={`text-[12px] font-medium flex items-center gap-1 ${ledgerEntry ? "text-[#4f46e5]" : "text-gray-300"}`}>
                    {ledgerEntry ? <>View source <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg></> : "No events"}
                  </span>
                </button>
                {sourceOpen === row.date && ledgerEntry && (
                  <div className="px-6 py-4 bg-[#4f46e5]/5 border-t border-[#4f46e5]/10">
                    <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-wide mb-3">Source ledger · {row.date}</div>
                    <div className="space-y-2">
                      {ledgerEntry.sources.map((src: any, j: number) => (
                        <div key={j} className="flex items-center justify-between text-[12.5px]">
                          <span className="text-[#374151]">{src.label}</span>
                          <div className="flex items-center gap-3">
                            {src.confidence && src.confidence !== "confirmed" && <span className="text-[10.5px] font-semibold text-amber-600 bg-amber-50 border border-amber-200 rounded-full px-2 py-0.5">{src.confidence}</span>}
                            <span className={`font-bold ${src.amount < 0 ? "text-red-600" : "text-green-600"}`}>{src.amount < 0 ? `-$${Math.abs(src.amount).toLocaleString()}` : `+$${src.amount.toLocaleString()}`}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        </div>
      </div>

      {lowPoints.map((lp: any, i) => (
        <div key={i} className="bg-white rounded-2xl border border-red-200 p-6">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="text-[11px] font-semibold text-red-600 uppercase tracking-wide mb-1">Low point · {lp.date}</div>
              <h3 className="text-[17px] font-bold text-[#0b0b0f] mb-2">
                Safety Path drops to ${(lp.safetyBalance ?? lp.safety ?? 0).toLocaleString()} — ${Math.abs(lp.gap ?? BUSINESS.safetyBuffer - (lp.safetyBalance ?? lp.safety ?? 0)).toLocaleString()} {(lp.gap ?? 0) < 0 ? "below" : "near"} buffer
              </h3>
              <p className="text-[13.5px] text-[#6b7280] leading-relaxed max-w-xl">{lp.reason ?? "Required outflows exceed confirmed inflows on this date. Recovering outstanding invoices before then would eliminate this risk."}</p>
            </div>
            <StatusBadge status="action" />
          </div>
          {lp.sources?.length > 0 && (
            <div className="mt-5 grid md:grid-cols-3 gap-3">
              {lp.sources.map((src: any, j: number) => (
                <div key={j} className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                  <div className="text-[11px] font-semibold text-gray-400 mb-1">{src.amount < 0 ? "OUTFLOW" : "INFLOW"}</div>
                  <div className="text-[13px] font-semibold text-[#0b0b0f] mb-1">{src.label}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-gray-400">{src.due ?? lp.date}</span>
                    <span className={`font-bold text-[15px] ${src.amount < 0 ? "text-red-600" : "text-green-600"}`}>{src.amount < 0 ? `-$${Math.abs(src.amount).toLocaleString()}` : `+$${src.amount.toLocaleString()}`}</span>
                  </div>
                  {src.confidence && src.confidence !== "confirmed" && <div className="mt-1.5 text-[10.5px] font-semibold text-amber-600">⚠ {src.confidence} — not confirmed</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
