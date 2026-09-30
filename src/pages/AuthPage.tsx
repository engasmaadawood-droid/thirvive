import { useState } from "react";

type AuthMode = "signin" | "signup" | "forgot";

interface Props {
  defaultMode?: AuthMode;
  onSuccess: () => void;
  onBack: () => void;
}

export default function AuthPage({ defaultMode = "signin", onSuccess, onBack }: Props) {
  const [mode, setMode] = useState<AuthMode>(defaultMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email) { setError("Email is required."); return; }
    if (mode !== "forgot" && !password) { setError("Password is required."); return; }
    if (mode === "signup" && !name) { setError("Your name is required."); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));

    if (mode === "forgot") {
      setForgotSent(true);
      setLoading(false);
      return;
    }

    setLoading(false);
    onSuccess();
  };

  const inputCls = "w-full border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-[#0b0b0f] placeholder-gray-400 focus:outline-none focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15 transition-all bg-white";
  const labelCls = "block text-[12.5px] font-semibold text-[#374151] mb-1.5";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top bar */}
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

      <div className="flex-1 flex items-center justify-center px-4 py-8 md:py-12">
        <div className="w-full max-w-[420px]">

          {/* Card */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">

            {/* Header */}
            <div className="mb-7">
              {mode === "signin" && (
                <>
                  <h1 className="text-[24px] font-extrabold tracking-tight text-[#0b0b0f] mb-1.5">Welcome back</h1>
                  <p className="text-[13.5px] text-[#6b7280]">Sign in to your Thirvive account.</p>
                </>
              )}
              {mode === "signup" && (
                <>
                  <div className="text-[11px] font-semibold text-[#4f46e5] uppercase tracking-widest mb-2">14-day free trial</div>
                  <h1 className="text-[24px] font-extrabold tracking-tight text-[#0b0b0f] mb-1.5">Create your account</h1>
                  <p className="text-[13.5px] text-[#6b7280]">Create one Thirvive person account. Business, organization and financial setup happen only in the context that needs them.</p>
                </>
              )}
              {mode === "forgot" && (
                <>
                  <h1 className="text-[24px] font-extrabold tracking-tight text-[#0b0b0f] mb-1.5">Reset password</h1>
                  <p className="text-[13.5px] text-[#6b7280]">Enter your email and we will send a reset link.</p>
                </>
              )}
            </div>

            {/* Forgot — sent state */}
            {mode === "forgot" && forgotSent ? (
              <div className="text-center py-4">
                <div className="w-14 h-14 rounded-2xl bg-[#4f46e5]/10 flex items-center justify-center mx-auto mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <p className="text-[14px] font-bold text-[#0b0b0f] mb-1">Check your inbox</p>
                <p className="text-[13px] text-[#6b7280] mb-6">A reset link was sent to <strong>{email}</strong></p>
                <button onClick={() => { setMode("signin"); setForgotSent(false); }} className="text-[13.5px] font-semibold text-[#4f46e5] hover:text-[#4338ca]">Back to sign in</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">

                {mode === "signup" && (
                  <div>
                    <label className={labelCls}>Your name</label>
                    <input type="text" placeholder="Jane Smith" value={name} onChange={(e) => setName(e.target.value)}
                      className={inputCls} autoComplete="name" />
                  </div>
                )}

                <div>
                  <label className={labelCls}>Email address</label>
                  <input type="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)}
                    className={inputCls} autoComplete="email" />
                </div>

                {mode !== "forgot" && (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className={labelCls.replace("mb-1.5", "")}>Password</label>
                      {mode === "signin" && (
                        <button type="button" onClick={() => setMode("forgot")} className="text-[12px] font-semibold text-[#4f46e5] hover:text-[#4338ca]">Forgot password?</button>
                      )}
                    </div>
                    <div className="relative">
                      <input type={showPass ? "text" : "password"} placeholder={mode === "signup" ? "At least 8 characters" : "Your password"} value={password} onChange={(e) => setPassword(e.target.value)}
                        className={inputCls + " pr-11"} autoComplete={mode === "signup" ? "new-password" : "current-password"} />
                      <button type="button" onClick={() => setShowPass((s) => !s)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                        {showPass
                          ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                          : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                        }
                      </button>
                    </div>
                    {mode === "signup" && password.length > 0 && password.length < 8 && (
                      <p className="text-[11.5px] text-amber-600 mt-1.5">Use at least 8 characters</p>
                    )}
                  </div>
                )}

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-[12.5px] text-red-600 flex items-center gap-2">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    {error}
                  </div>
                )}

                <button type="submit" disabled={loading}
                  className="w-full text-[14px] font-bold bg-[#4f46e5] hover:bg-[#4338ca] disabled:opacity-60 text-white py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 mt-1">
                  {loading ? (
                    <>
                      <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                      {mode === "forgot" ? "Sending…" : mode === "signup" ? "Creating account…" : "Signing in…"}
                    </>
                  ) : (
                    mode === "forgot" ? "Send reset link" : mode === "signup" ? "Create account" : "Sign in"
                  )}
                </button>

                {mode === "signup" && (
                  <p className="text-[11.5px] text-[#9ca3af] text-center leading-relaxed">
                    By creating an account you agree to our{" "}
                    <a href="#" className="text-[#4f46e5] hover:underline">Terms of Service</a> and{" "}
                    <a href="#" className="text-[#4f46e5] hover:underline">Privacy Policy</a>.
                  </p>
                )}
              </form>
            )}

            {/* Mode toggle */}
            {!forgotSent && (
              <div className="mt-6 pt-6 border-t border-gray-100 text-center text-[13.5px] text-[#6b7280]">
                {mode === "signin" && (
                  <>Don't have an account?{" "}
                    <button onClick={() => { setMode("signup"); setError(""); }} className="font-semibold text-[#4f46e5] hover:text-[#4338ca]">Start free trial</button>
                  </>
                )}
                {mode === "signup" && (
                  <>Already have an account?{" "}
                    <button onClick={() => { setMode("signin"); setError(""); }} className="font-semibold text-[#4f46e5] hover:text-[#4338ca]">Sign in</button>
                  </>
                )}
                {mode === "forgot" && !forgotSent && (
                  <button onClick={() => { setMode("signin"); setError(""); }} className="font-semibold text-[#4f46e5] hover:text-[#4338ca]">Back to sign in</button>
                )}
              </div>
            )}
          </div>

          {/* Trust signals */}
          {mode === "signup" && (
            <div className="mt-5 flex items-center justify-center gap-6 flex-wrap">
              {["No bank connection required", "Cancel any time", "SOC 2 in progress"].map((t) => (
                <div key={t} className="flex items-center gap-1.5 text-[11.5px] text-[#9ca3af]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>
                  {t}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
