import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";

export default function AdminDashboard() {
  const [admin, setAdmin] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/employees/me/profile")
      .then((res) => {
        if (res.data.role !== "ADMIN") {
          navigate("/");
        } else {
          setAdmin(res.data);
        }
      })
      .catch(() => {
        navigate("/");
      });
  }, [navigate]);

  const logout = async () => {
    try {
      await api.post("/auth/logout");
      navigate("/");
    } catch {
      alert("Logout failed");
    }
  };

  if (!admin) return (
    <div className="min-h-screen bg-linear-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0f1419] flex items-center justify-center">
      <div className="font-mono text-[#00ffa3] text-sm tracking-wider animate-pulse">
        Loading admin dashboard...
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0f1419] px-4 sm:px-8 lg:px-16 xl:px-24 py-8 sm:py-12 lg:py-16 relative overflow-hidden">
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h100v1H0zM0 0v100h1V0z' fill='%2300ffa3' fill-opacity='0.2'/%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Ambient Glow */}
      <div className="absolute top-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-radial from-[rgba(0,255,163,0.1)] to-transparent rounded-full blur-[120px] animate-pulse pointer-events-none" />

      <style jsx>{`
        @keyframes slideInStagger {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .stagger-1 { animation: slideInStagger 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s backwards; }
        .stagger-2 { animation: slideInStagger 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s backwards; }
        .stagger-3 { animation: slideInStagger 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s backwards; }
        .stagger-4 { animation: slideInStagger 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.4s backwards; }
      `}</style>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12 sm:mb-16 lg:mb-20 stagger-1">
          <div className="font-mono text-[0.6rem] sm:text-xs tracking-[0.2em] text-[#00ffa3] mb-3 sm:mb-4 uppercase opacity-70">
            System / Admin Control
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-white mb-4 sm:mb-6 leading-[0.95] tracking-tight">
            Command<br/>
            <span className="italic font-normal text-[#00ffa3]">Center</span>
          </h1>
        </div>

        {/* Admin Profile Card */}
        <div className="bg-linear-to-br from-white/8 to-white/2 backdrop-blur-md border border-white/10 p-6 sm:p-8 lg:p-12 rounded-sm mb-8 sm:mb-12 lg:mb-16 shadow-[0_20px_60px_rgba(0,0,0,0.4)] stagger-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Name */}
            <div>
              <div className="font-mono text-[0.6rem] sm:text-xs tracking-wider text-white/40 uppercase mb-2 sm:mb-3">
                Administrator
              </div>
              <p className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white wrap-break-word">
                {admin.name}
              </p>
            </div>

            {/* Email */}
            <div>
              <div className="font-mono text-[0.6rem] sm:text-xs tracking-wider text-white/40 uppercase mb-2 sm:mb-3">
                Email
              </div>
              <p className="font-sans text-base sm:text-lg text-white/80 wrap-break-word">
                {admin.email}
              </p>
            </div>

            {/* Role Badge */}
            <div className="flex items-center">
              <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-[#00ffa3]/10 border border-[#00ffa3]/30 rounded-sm">
                <div className="w-2 h-2 bg-[#00ffa3] rounded-full animate-pulse" />
                <span className="font-mono text-xs sm:text-sm text-[#00ffa3] tracking-wide font-medium uppercase">
                  {admin.role}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-linear-to-r from-transparent via-white/20 to-transparent mb-8 sm:mb-12 lg:mb-16 stagger-3" />

        {/* Management Section */}
        <div className="stagger-4">
          <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-6 sm:mb-8 lg:mb-12 italic">
            Employee Management
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16">
            {/* View Employees Link */}
            <Link 
              to="/employees"
              className="group relative bg-linear-to-br from-white/6 to-white/2 backdrop-blur-sm border border-white/10 p-6 sm:p-8 lg:p-10 rounded-sm transition-all duration-500 hover:border-[#00ffa3]/50 hover:bg-white/8 hover:shadow-[0_20px_60px_rgba(0,255,163,0.15)] hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 bg-linear-to-bl from-[#00ffa3]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="font-mono text-[0.6rem] sm:text-xs tracking-wider text-white/40 uppercase mb-3 sm:mb-4">
                01 — Directory
              </div>

              <h4 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mb-3 sm:mb-4 group-hover:text-[#00ffa3] transition-colors duration-300">
                View Employees
              </h4>

              <p className="font-sans text-sm sm:text-base text-white/60 leading-relaxed mb-4 sm:mb-6">
                Browse and filter the complete employee directory
              </p>

              <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-[#00ffa3] tracking-wide">
                <span>Access Directory</span>
                <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-[#00ffa3] to-transparent group-hover:w-full transition-all duration-700" />
            </Link>

            {/* Create Employee Link */}
            <Link 
              to="/employees/create"
              className="group relative bg-linear-to-br from-[#ff6b35]/10 to-[#ff6b35]/5 backdrop-blur-sm border border-[#ff6b35]/20 p-6 sm:p-8 lg:p-10 rounded-sm transition-all duration-500 hover:border-[#ff6b35]/50 hover:bg-[#ff6b35]/15 hover:shadow-[0_20px_60px_rgba(255,107,53,0.2)] hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute bottom-0 left-0 w-20 h-20 sm:w-24 sm:h-24 bg-linear-to-tr from-[#ff6b35]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="font-mono text-[0.6rem] sm:text-xs tracking-wider text-[#ff6b35]/60 uppercase mb-3 sm:mb-4">
                02 — Add New
              </div>

              <h4 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mb-3 sm:mb-4 group-hover:text-[#ff6b35] transition-colors duration-300">
                Create Employee
              </h4>

              <p className="font-sans text-sm sm:text-base text-white/60 leading-relaxed mb-4 sm:mb-6">
                Add a new team member to the system
              </p>

              <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-[#ff6b35] tracking-wide">
                <span>Add Employee</span>
                <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-linear-to-r from-[#ff6b35] to-transparent group-hover:w-full transition-all duration-700" />
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-linear-to-r from-transparent via-white/20 to-transparent mb-8 sm:mb-12" />

        {/* Logout Button */}
        <div className="flex justify-center sm:justify-start">
          <button
            onClick={logout}
            className="group relative px-8 sm:px-10 lg:px-12 py-4 sm:py-5 bg-linear-to-r from-red-600 to-red-700 text-white font-mono text-xs sm:text-sm tracking-[0.15em] uppercase rounded-sm border border-red-500/30 cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_60px_rgba(220,38,38,0.4)] hover:-translate-y-1 active:scale-95 overflow-hidden"
          >
            <span className="relative z-10">Logout</span>
            <div className="absolute inset-0 bg-linear-to-r from-red-700 to-red-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      </div>
    </div>
  );
}