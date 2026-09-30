interface Props {
  onSelect: (role: "business" | "investor" | "advisor") => void;
  onSignIn: () => void;
  onBack: () => void;
}

export default function RoleSelection({ onSelect, onSignIn, onBack }: Props) {
  const roles = [
    {
      id: "business" as const,
      accent: "bg-[#4f46e5]",
      iconClass: "text-white",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 10v10h16V10" />
          <path d="M3 10l2-6h14l2 6" />
          <path d="M7 10a2 2 0 004 0 2 2 0 004 0 2 2 0 004 0" />
          <path d="M9 20v-5h6v5" />
        </svg>
      ),
      title: "I run a business",
      body: "Understand cash, recover revenue, act early, and build business resilience.",
    },
    {
      id: "investor" as const,
      accent: "bg-[#11c97a]",
      iconClass: "text-white",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 17l5-5 4 4 7-8" />
          <path d="M15 8h5v5" />
        </svg>
      ),
      title: "I am an investor or opportunity partner",
      body: "Discover published businesses, business needs, investors, partners and mandates.",
    },
    {
      id: "advisor" as const,
      accent: "bg-[#eef2f1]",
      iconClass: "text-[#4f46e5]",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="8" cy="8" r="3" />
          <path d="M2.5 20a5.5 5.5 0 0111 0" />
          <path d="M15 5h6v5h-3l-3 3V5z" />
          <path d="M17 7.5h2" />
        </svg>
      ),
      title: "I advise businesses",
      body: "Work with businesses that explicitly give you scoped access.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6f8fc] flex flex-col">
      {/* Original Thirvive header — intentionally preserved. */}
      <div className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 bg-white/[0.82] [backdrop-filter:saturate(180%)_blur(16px)] border-b border-transparent">
        <button onClick={onBack} className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-md bg-[#4f46e5] flex items-center justify-center text-white font-bold text-sm select-none">T</span>
          <span className="font-semibold text-[#0b0b0f] text-[15px] tracking-tight">Thirvive</span>
        </button>
        <button onClick={onBack} className="text-[13px] text-[#6b7280] hover:text-[#0b0b0f] flex items-center gap-1.5 transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          Back to home
        </button>
      </div>

      <main className="flex-1 px-4 py-7 sm:px-6 sm:py-8">
        <div className="mx-auto w-full max-w-[520px]">
          <div className="text-center mb-8">
            <h1 className="text-[26px] leading-[1.2] font-extrabold tracking-tight text-[#0b0b0f] mb-3">
              Welcome to Thirvive
            </h1>
            <p className="text-[15px] leading-6 text-[#374151] mb-4">
              How would you like to get started?
            </p>
            <p className="text-[13px] leading-5 text-[#4b5563]">
              Already have an account?{" "}
              <button
                onClick={onSignIn}
                className="font-semibold text-[#4f46e5] hover:text-[#4338ca] transition-colors"
              >
                Sign in
              </button>
            </p>
          </div>

          <div className="space-y-3.5" role="list" aria-label="Choose participation context">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => onSelect(role.id)}
                className="w-full cursor-pointer rounded-[16px] border border-[#cfd7df] bg-white px-4 py-[14px] text-left hover:border-[#4f46e5] focus:outline-none focus-visible:border-[#4f46e5] focus-visible:ring-2 focus-visible:ring-[#4f46e5]/20 transition-[border-color,box-shadow] duration-150"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-11 h-11 rounded-[10px] ${role.accent} flex items-center justify-center flex-shrink-0 ${role.iconClass}`}>
                    {role.icon}
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <h2 className="text-[16px] leading-5 font-bold text-[#111827] mb-0.5">
                      {role.title}
                    </h2>
                    <p className="max-w-[390px] text-[13px] leading-[1.45] text-[#4b5563]">
                      {role.body}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <p className="text-center text-[10.5px] leading-[18px] text-[#9ca3af] mt-5 px-4">
            You can use Thirvive in more than one way and switch contexts later.
          </p>
        </div>
      </main>
    </div>
  );
}
