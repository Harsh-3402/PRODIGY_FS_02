import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get("/employees/me/profile").then(res => setUser(res.data));
  }, []);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#faf8f5] px-4 sm:px-8 lg:px-16 xl:px-20 py-8 sm:py-12 lg:py-20 relative overflow-hidden">
      {/* Subtle Texture */}
      <div 
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4cfc7' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp { animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-fadeInUp-delay { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s backwards; }
      `}</style>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="mb-12 sm:mb-16 lg:mb-24 animate-fadeInUp">
          <div className="font-mono text-[0.6rem] sm:text-xs tracking-[0.2em] text-[#ff6b35] mb-3 sm:mb-4 uppercase">
            Employee Portal / Identity
          </div>

          <h2 className="font-serif text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-normal text-[#1a1a1a] leading-[0.95] tracking-tight italic">
            Your Profile
          </h2>
        </div>

        {/* Profile Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 animate-fadeInUp-delay">
          {/* Name Card */}
          <div className="bg-linear-to-br from-[#1a1a1a] to-[#2d2d2d] p-6 sm:p-8 lg:p-12 relative overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.3)] -rotate-[0.5deg] hover:rotate-0 transition-transform duration-500">
            <div className="absolute -top-1/2 -right-1/5 w-40 sm:w-48 lg:w-52 h-40 sm:h-48 lg:h-52 bg-gradient-radial from-[rgba(255,107,53,0.2)] to-transparent rounded-full blur-[60px]" />

            <div className="font-mono text-[0.55rem] sm:text-xs tracking-[0.15em] text-white/50 mb-3 sm:mb-4 uppercase">
              Full Name
            </div>

            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-tight font-semibold relative z-10 wrap-break-words">
              {user.name}
            </p>

            <div className="mt-6 sm:mt-8 h-0.5 bg-linear-to-r from-[#ff6b35] to-transparent w-3/5" />
          </div>

          {/* Email Card */}
          <div className="bg-linear-to-br from-[#f5f5f5] to-[#e8e8e8] p-6 sm:p-8 lg:p-12 border border-black/8 relative overflow-hidden rotate-[0.3deg] hover:rotate-0 transition-transform duration-500">
            <div className="font-mono text-[0.55rem] sm:text-xs tracking-[0.15em] text-black/40 mb-3 sm:mb-4 uppercase">
              Email Address
            </div>

            <p className="font-sans text-lg sm:text-xl lg:text-xl text-[#1a1a1a] leading-snug font-medium wrap-break-words">
              {user.email}
            </p>

            <div className="mt-6 sm:mt-8 px-4 sm:px-5 py-2 sm:py-3 bg-black/4 rounded-sm font-mono text-[0.65rem] sm:text-xs text-black/50 tracking-wide inline-block">
              Verified ✓
            </div>
          </div>

          {/* Role Card */}
          <div className="bg-[#ff6b35] p-6 sm:p-8 lg:p-12 relative overflow-hidden shadow-[0_20px_60px_rgba(255,107,53,0.3)] -rotate-[0.3deg] hover:rotate-0 transition-transform duration-500 md:col-span-2 lg:col-span-1">
            <div className="absolute -bottom-[30%] -left-[10%] w-36 sm:w-44 lg:w-48 h-36 sm:h-44 lg:h-48 bg-black/10 rounded-full blur-[50px]" />

            <div className="font-mono text-[0.55rem] sm:text-xs tracking-[0.15em] text-white/70 mb-3 sm:mb-4 uppercase">
              Access Level
            </div>

            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-none font-semibold italic relative z-10">
              {user.role}
            </p>

            <div className="mt-6 sm:mt-8 flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="font-mono text-[0.65rem] sm:text-xs text-white/80 tracking-wide">ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Metadata Footer */}
        <div className="mt-12 sm:mt-16 lg:mt-20 pt-6 sm:pt-8 border-t border-black/10">
          <div className="font-mono text-[0.6rem] sm:text-xs text-black/30 tracking-[0.15em] uppercase">
            Profile Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
      </div>
    </div>
  );
}