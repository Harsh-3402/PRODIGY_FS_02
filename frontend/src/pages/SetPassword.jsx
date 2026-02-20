import { useSearchParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";

export default function SetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/auth/set-password", { token, password });
      alert("Password set successfully. Please login.");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Invalid or expired link");
    } finally {
      setLoading(false);
    }
  };

  if (!token) return (
    <div className="min-h-screen bg-linear-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0f1419] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white/20 italic mb-4">
          Invalid Link
        </div>
        <p className="font-mono text-xs sm:text-sm text-white/40 tracking-wide">
          This password setup link is invalid
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0f1419] flex items-center justify-center px-4 sm:px-8 py-8 sm:py-12 relative overflow-hidden">
      {/* Noise Texture */}
      <div 
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E")`
        }}
      />

      {/* Accent Orb */}
      <div className="absolute top-1/4 right-1/4 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-gradient-radial from-[rgba(255,107,53,0.15)] to-transparent rounded-full blur-[100px] animate-pulse pointer-events-none" />

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .animate-fadeIn { animation: fadeIn 0.7s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>

      <form 
        onSubmit={submit}
        className="max-w-md lg:max-w-lg w-full relative z-10 animate-fadeIn"
      >
        {/* Metadata */}
        <div className="font-mono text-[0.65rem] sm:text-xs tracking-[0.15em] text-[#ff6b35] mb-3 sm:mb-4 uppercase opacity-70 text-center sm:text-left">
          Security / Initial Setup
        </div>

        {/* Headline */}
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-white mb-3 sm:mb-4 leading-[0.95] tracking-tight text-center sm:text-left">
          Set Your<br/>
          <span className="italic text-[#00ffa3] font-normal">Password</span>
        </h2>

        <p className="font-sans text-sm sm:text-base text-white/50 mb-8 sm:mb-12 leading-relaxed text-center sm:text-left">
          Choose a strong password to secure your account
        </p>

        {/* Password Input */}
        <div className="mb-6 sm:mb-8">
          <label className="font-mono text-[0.65rem] sm:text-xs tracking-wider text-white/60 uppercase block mb-2 sm:mb-3">
            New Password
          </label>
          <input
            type="password"
            placeholder="Enter a secure password"
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            required
            className={`w-full px-5 sm:px-6 py-4 sm:py-5 bg-white/4 border rounded-sm text-white font-sans text-base sm:text-lg transition-all duration-300 backdrop-blur-md placeholder:text-white/30 focus:outline-none ${
              focused
                ? 'border-[#00ffa3]/50 bg-white/8 shadow-[0_8px_32px_rgba(0,255,163,0.1)] -translate-y-0.5'
                : 'border-white/10'
            }`}
          />

          {/* Password Strength Indicator */}
          {password && (
            <div className="mt-3 sm:mt-4 flex gap-2">
              <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${password.length >= 8 ? 'bg-[#00ffa3]' : 'bg-white/10'}`} />
              <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${password.length >= 12 ? 'bg-[#00ffa3]' : 'bg-white/10'}`} />
              <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${password.length >= 16 ? 'bg-[#00ffa3]' : 'bg-white/10'}`} />
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full px-6 py-5 sm:py-6 rounded-sm font-mono text-sm sm:text-base tracking-[0.15em] uppercase cursor-pointer transition-all duration-500 relative overflow-hidden ${
            loading
              ? 'bg-white/10 text-white/40 cursor-not-allowed'
              : 'bg-linear-to-r from-[#00ffa3] to-[#00d68f] text-[#0a0e27] hover:scale-[1.02] hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,255,163,0.4)] active:scale-[0.98]'
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-3">
              <span className="w-4 h-4 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
              Setting Password...
            </span>
          ) : (
            'Set Password & Continue'
          )}
        </button>

        {/* Security Notice */}
        <div className="mt-6 sm:mt-8 p-4 sm:p-5 bg-white/2 border border-white/5 rounded-sm">
          <div className="flex items-start gap-3">
            <div className="w-1 h-1 bg-[#00ffa3] rounded-full mt-2 shrink-0" />
            <p className="font-sans text-xs sm:text-sm text-white/40 leading-relaxed">
              <strong className="text-white/60">Security Tip:</strong> Use at least 12 characters with a mix of letters, numbers, and symbols
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}