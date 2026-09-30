import { useMemo, useState } from "react";
import type { ViewerContext } from "./data";

type Participation = "organization" | "individual" | "later";

interface Props {
  onContinue: (context: ViewerContext) => void;
  onBack: () => void;
}

const interests = [
  "Investment opportunities",
  "Strategic partnerships",
  "Commercial partnerships",
  "Other business opportunities",
];

export default function InvestorOnboarding({ onContinue, onBack }: Props) {
  const [selected, setSelected] = useState<string[]>(["Investment opportunities"]);
  const [sector, setSector] = useState("Food & Beverage");
  const [geography, setGeography] = useState("Egypt");
  const [participation, setParticipation] = useState<Participation>("later");
  const [orgChoice, setOrgChoice] = useState("abc-capital");

  const canIndividual = selected.includes("Investment opportunities");
  const disabled = selected.length === 0;
  const participationCopy = useMemo(() => {
    if (participation === "individual") {
      return {
        title: "Participate as yourself",
        body: "Thirvive will create or reuse your person-owned Individual Principal. This is a participation context only; it is not accreditation, proof of funds, suitability or financial-capacity verification.",
      };
    }
    if (participation === "organization") {
      return {
        title: "Represent an organization",
        body: "Choosing an organization sets your preferred Marketplace context only. Consequential actions still recheck your current association, permission and eligibility.",
      };
    }
    return {
      title: "Decide later",
      body: "You can browse, Save and Watch without creating a Marketplace Principal. Thirvive will ask for the acting context only when an action requires one.",
    };
  }, [participation]);

  const toggle = (value: string) => {
    setSelected((prev) => prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value]);
    if (value === "Investment opportunities" && selected.includes(value) && participation === "individual") setParticipation("later");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="h-14 px-6 bg-white/[0.82] [backdrop-filter:saturate(180%)_blur(16px)] border-b border-transparent flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-md bg-[#4f46e5] flex items-center justify-center text-white font-bold text-sm">T</span>
          <span className="font-semibold text-[#0b0b0f] text-[15px]">Thirvive</span>
        </div>
        <button onClick={onBack} className="text-[13px] text-[#6b7280] hover:text-[#0b0b0f]">← Back</button>
      </header>

      <main className="flex-1 px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          <div className="mb-7">
            <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-2">Investor / Opportunity Partner</div>
            <h1 className="text-[28px] md:text-[34px] font-extrabold tracking-tight text-[#0b0b0f]">Tell us what you are interested in</h1>
            <p className="text-[14px] text-[#6b7280] mt-2">This personalizes Marketplace discovery. Nothing is published from this setup.</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            <section className="p-6 border-b border-gray-100">
              <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Your account</div>
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <div className="text-[14px] font-bold text-[#0b0b0f]">Asmaa Dawood</div>
                  <div className="text-[12.5px] text-[#6b7280]">asmaa@email.com</div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-full">✓ Email verified</span>
              </div>
            </section>

            <section className="p-6 border-b border-gray-100">
              <div className="text-[12px] font-bold text-[#0b0b0f] mb-3">What are you looking for? <span className="text-red-500">*</span></div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {interests.map((item) => {
                  const checked = selected.includes(item);
                  return (
                    <button key={item} onClick={() => toggle(item)} className={`flex items-center gap-3 text-left border rounded-xl px-4 py-3 transition-all ${checked ? "border-[#4f46e5]/40 bg-[#4f46e5]/5" : "border-gray-200 hover:border-[#4f46e5]/30"}`}>
                      <span className={`w-5 h-5 rounded-md border-2 flex items-center justify-center ${checked ? "bg-[#4f46e5] border-[#4f46e5]" : "border-gray-300"}`}>
                        {checked && <span className="text-white text-[11px] font-bold">✓</span>}
                      </span>
                      <span className="text-[13px] font-semibold text-[#374151]">{item}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="p-6 border-b border-gray-100">
              <div className="flex items-center gap-2 mb-3"><span className="text-[12px] font-bold text-[#0b0b0f]">Discovery preferences</span><span className="text-[11px] text-gray-400">Optional</span></div>
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="text-[12px] font-semibold text-[#374151]">Sector
                  <select value={sector} onChange={(e) => setSector(e.target.value)} className="mt-1.5 w-full border border-gray-200 rounded-xl px-3.5 py-3 bg-white text-[13px] focus:outline-none focus:border-[#4f46e5]">
                    <option>Food & Beverage</option><option>Manufacturing</option><option>Technology</option><option>Retail</option><option>All sectors</option>
                  </select>
                </label>
                <label className="text-[12px] font-semibold text-[#374151]">Geography
                  <select value={geography} onChange={(e) => setGeography(e.target.value)} className="mt-1.5 w-full border border-gray-200 rounded-xl px-3.5 py-3 bg-white text-[13px] focus:outline-none focus:border-[#4f46e5]">
                    <option>Egypt</option><option>MENA</option><option>GCC</option><option>All locations</option>
                  </select>
                </label>
              </div>
            </section>

            <section className="p-6">
              <div className="flex items-center gap-2 mb-3"><span className="text-[12px] font-bold text-[#0b0b0f]">How will you participate?</span><span className="text-[11px] text-gray-400">Optional</span></div>
              <div className="space-y-2.5">
                <label className={`flex items-start gap-3 border rounded-xl p-4 cursor-pointer ${participation === "organization" ? "border-[#4f46e5]/40 bg-[#4f46e5]/5" : "border-gray-200"}`}>
                  <input type="radio" checked={participation === "organization"} onChange={() => setParticipation("organization")} className="mt-1 accent-[#4f46e5]" />
                  <div><div className="text-[13px] font-bold text-[#0b0b0f]">I represent an organization</div><div className="text-[12px] text-[#6b7280]">Use an eligible organization you represent, or find/join/create one if needed.</div></div>
                </label>
                {canIndividual && (
                  <label className={`flex items-start gap-3 border rounded-xl p-4 cursor-pointer ${participation === "individual" ? "border-[#4f46e5]/40 bg-[#4f46e5]/5" : "border-gray-200"}`}>
                    <input type="radio" checked={participation === "individual"} onChange={() => setParticipation("individual")} className="mt-1 accent-[#4f46e5]" />
                    <div><div className="text-[13px] font-bold text-[#0b0b0f]">I am an individual investor</div><div className="text-[12px] text-[#6b7280]">Act as yourself. No organization is created or implied.</div></div>
                  </label>
                )}
                <label className={`flex items-start gap-3 border rounded-xl p-4 cursor-pointer ${participation === "later" ? "border-[#4f46e5]/40 bg-[#4f46e5]/5" : "border-gray-200"}`}>
                  <input type="radio" checked={participation === "later"} onChange={() => setParticipation("later")} className="mt-1 accent-[#4f46e5]" />
                  <div><div className="text-[13px] font-bold text-[#0b0b0f]">Decide later</div><div className="text-[12px] text-[#6b7280]">Browse, Save and Watch now. Choose an acting context only when needed.</div></div>
                </label>
              </div>

              {participation === "organization" && (
                <div className="mt-4 bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Organization context</div>
                  <label className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-3.5 cursor-pointer">
                    <input type="radio" checked={orgChoice === "abc-capital"} onChange={() => setOrgChoice("abc-capital")} className="accent-[#4f46e5]" />
                    <div className="w-9 h-9 rounded-lg bg-[#4f46e5]/10 text-[#4f46e5] flex items-center justify-center text-[11px] font-extrabold">AC</div>
                    <div className="flex-1"><div className="text-[13px] font-bold text-[#0b0b0f]">ABC Capital ✓</div><div className="text-[11.5px] text-[#6b7280]">Current association available</div></div>
                  </label>
                  <div className="flex items-center gap-3 mt-3 flex-wrap">
                    <button className="text-[12.5px] font-semibold text-[#4f46e5]">Find or join another organization</button>
                    <span className="text-gray-300">·</span>
                    <button className="text-[12.5px] font-semibold text-[#4f46e5]">Create an organization</button>
                  </div>
                </div>
              )}

              <div className="mt-4 bg-gray-50 border border-gray-200 rounded-xl p-4">
                <div className="text-[12.5px] font-bold text-[#0b0b0f]">{participationCopy.title}</div>
                <div className="text-[12px] text-[#6b7280] leading-relaxed mt-1">{participationCopy.body}</div>
              </div>
            </section>
          </div>

          <div className="flex items-center justify-between mt-6 gap-4 flex-wrap">
            <p className="text-[11.5px] text-[#6b7280] max-w-lg">Thirvive supports discovery, proposals and business conversations. Investment transactions and lending are not executed through Thirvive.</p>
            <button disabled={disabled} onClick={() => onContinue(participation === "organization" ? "abc-capital" : "personal")} className="text-[14px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] disabled:opacity-40 text-white px-6 py-3 rounded-xl transition-colors">Continue →</button>
          </div>
        </div>
      </main>
    </div>
  );
}
