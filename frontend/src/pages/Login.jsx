import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focused, setFocused] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      navigate(res.data.user.role === "ADMIN" ? "/dashboard" : "/profile");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0f1419] flex items-center justify-start px-4 sm:px-8 lg:px-16 xl:px-24 py-8 sm:py-12 relative overflow-hidden">
      {/* Noise Texture */}
      <div 
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E")`
        }}
      />

      {/* Floating Orb */}
      <div className="absolute top-[10%] right-[15%] w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-gradient-radial from-[rgba(0,255,163,0.15)] to-transparent rounded-full blur-[80px] animate-float pointer-events-none" />

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -30px) scale(1.1); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(0,255,163,0.3), inset 0 0 20px rgba(0,255,163,0.1); }
          50% { box-shadow: 0 0 40px rgba(0,255,163,0.5), inset 0 0 30px rgba(0,255,163,0.2); }
        }
        .animate-float { animation: float 8s ease-in-out infinite; }
        .animate-slideIn { animation: slideIn 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-glow { animation: glow 3s ease-in-out infinite; }
      `}</style>

      <form 
        onSubmit={submit} 
        className="max-w-md lg:max-w-lg w-full ml-0 sm:ml-8 lg:ml-24 animate-slideIn relative z-10"
      >
        {/* Metadata */}
        <div className="font-mono text-[0.65rem] sm:text-xs tracking-[0.15em] text-[#00ffa3] mb-3 sm:mb-4 uppercase opacity-70">
          Auth.v2 — Secure Entry
        </div>

        {/* Headline */}
        <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-white mb-2 leading-[0.9] tracking-tight -ml-1">
          Welcome<br/>
          <span className="italic text-[#00ffa3] font-normal">Back</span>
        </h2>

        <p className="font-sans text-sm sm:text-base text-white/50 mb-8 sm:mb-12 max-w-[32ch] leading-relaxed">
          Enter your credentials to access your workspace
        </p>

        {/* Email Input */}
        <div className="mb-4 sm:mb-6">
          <label className="font-mono text-[0.65rem] sm:text-xs tracking-wider text-white/60 uppercase block mb-2">
            Email Address
          </label>
          <input
            type="email"
            placeholder="your.name@company.com"
            onChange={e => setEmail(e.target.value)}
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused(null)}
            className={`w-full px-4 sm:px-5 py-3 sm:py-4 bg-white/4 border rounded-sm text-white font-sans text-sm sm:text-base transition-all duration-300 ease-out backdrop-blur-md placeholder:text-white/30 focus:outline-none ${
              focused === 'email' 
                ? 'border-[#00ffa3]/50 bg-white/8 shadow-[0_8px_32px_rgba(0,255,163,0.1)] -translate-y-0.5' 
                : 'border-white/10'
            }`}
          />
        </div>

        {/* Password Input */}
        <div className="mb-6 sm:mb-10">
          <label className="font-mono text-[0.65rem] sm:text-xs tracking-wider text-white/60 uppercase block mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••••"
            onChange={e => setPassword(e.target.value)}
            onFocus={() => setFocused('password')}
            onBlur={() => setFocused(null)}
            className={`w-full px-4 sm:px-5 py-3 sm:py-4 bg-white/4 border rounded-sm text-white font-sans text-sm sm:text-base transition-all duration-300 ease-out backdrop-blur-md placeholder:text-white/30 focus:outline-none ${
              focused === 'password' 
                ? 'border-[#00ffa3]/50 bg-white/8 shadow-[0_8px_32px_rgba(0,255,163,0.1)] -translate-y-0.5' 
                : 'border-white/10'
            }`}
          />
        </div>

        {/* Submit Button */}
        <button 
          type="submit"
          className="w-full px-5 py-4 sm:py-5 bg-[#00ffa3] border-none rounded-sm text-[#0a0e27] font-mono text-xs sm:text-sm font-semibold tracking-[0.15em] uppercase cursor-pointer transition-all duration-300 ease-out relative overflow-hidden animate-glow hover:scale-[1.02] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(0,255,163,0.4)] active:scale-[0.98]"
        >
          Authenticate
        </button>

        {/* Footer Note */}
        <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-white/2 border border-white/5 rounded-sm font-sans text-xs sm:text-sm text-white/40 leading-relaxed">
          <strong className="text-white/60">Security Notice:</strong> All connections are encrypted end-to-end
        </div>
      </form>
    </div>
  );
}