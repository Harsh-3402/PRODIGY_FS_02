import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function CreateEmployee() {
  const [form, setForm] = useState({});
  const [focused, setFocused] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/employees", form);
      alert("Employee created. Password setup email sent.");
      navigate("/employees");
    } catch (err) {
      alert(err.response?.data?.message || "Error creating employee");
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f5cb] px-4 sm:px-8 lg:px-16 py-8 sm:py-12 lg:py-16 relative overflow-hidden">
      {/* Paper Texture */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c4b5a0' fill-opacity='0.1'%3E%3Cpath d='M0 0h40v40H0zM40 40h40v40H40z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Accent Shape */}
      <div className="absolute top-0 right-0 w-48 sm:w-64 lg:w-96 h-48 sm:h-64 lg:h-96 bg-linear-to-bl from-[#ff6b35]/5 to-transparent rounded-full blur-[80px] pointer-events-none" />

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>

      <div className="max-w-3xl mx-auto relative z-10 animate-slideUp">
        {/* Header */}
        <div className="mb-8 sm:mb-12 lg:mb-16">
          <div className="font-mono text-[0.6rem] sm:text-xs tracking-[0.2em] text-[#ff6b35] mb-3 sm:mb-4 uppercase">
            Admin Panel / New Entry
          </div>

          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-[#1a1a1a] mb-4 sm:mb-6 leading-[0.95] tracking-tight">
            Create
            <br />
            <span className="italic font-normal">Employee</span>
          </h2>

          <p className="font-sans text-sm sm:text-base lg:text-lg text-black/50 max-w-[45ch] leading-relaxed">
            Add a new team member to the system. They'll receive an email to set
            up their password.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-black/5 rounded-sm px-6 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-12 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
        
          <form
            onSubmit={submit}
            className="space-y-5 sm:space-y-6 lg:space-y-8"
          >
            {/* Name */}
            <div className="relative">
              <label className="font-mono text-[0.65rem] sm:text-xs tracking-wider text-black/50 uppercase block mb-2 sm:mb-3">
                Full Name <span className="text-[#ff6b35]">*</span>
              </label>
              <input
                placeholder="e.g., Jane Smith"
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                onFocus={() => setFocused("name")}
                onBlur={() => setFocused(null)}
                required
                className={`w-full px-5 sm:px-6 py-4 sm:py-5 bg-white border-2 rounded-sm text-[#1a1a1a] font-sans text-base sm:text-lg transition-all duration-300 placeholder:text-black/30 focus:outline-none ${
                  focused === "name"
                    ? "border-[#ff6b35] shadow-[0_8px_32px_rgba(255,107,53,0.15)] -translate-y-1"
                    : "border-black/10"
                }`}
              />
            </div>

            {/* Email */}
            <div className="relative">
              <label className="font-mono text-[0.65rem] sm:text-xs tracking-wider text-black/50 uppercase block mb-2 sm:mb-3">
                Email Address <span className="text-[#ff6b35]">*</span>
              </label>
              <input
                type="email"
                placeholder="jane.smith@company.com"
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}
                required
                className={`w-full px-5 sm:px-6 py-4 sm:py-5 bg-white border-2 rounded-sm text-[#1a1a1a] font-sans text-base sm:text-lg transition-all duration-300 placeholder:text-black/30 focus:outline-none ${
                  focused === "email"
                    ? "border-[#ff6b35] shadow-[0_8px_32px_rgba(255,107,53,0.15)] -translate-y-1"
                    : "border-black/10"
                }`}
              />
            </div>

            {/* Department & Designation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <div className="relative">
                <label className="font-mono text-[0.65rem] sm:text-xs tracking-wider text-black/50 uppercase block mb-2 sm:mb-3">
                  Department
                </label>
                <input
                  placeholder="e.g., IT"
                  onChange={(e) =>
                    setForm({ ...form, department: e.target.value })
                  }
                  onFocus={() => setFocused("department")}
                  onBlur={() => setFocused(null)}
                  className={`w-full px-5 sm:px-6 py-4 sm:py-5 bg-white border-2 rounded-sm text-[#1a1a1a] font-sans transition-all duration-300 ${
                    focused === "department"
                      ? "border-[#ff6b35] shadow-[0_8px_32px_rgba(255,107,53,0.15)] -translate-y-1"
                      : "border-black/10"
                  }`}
                />
              </div>

              <div className="relative">
                <label className="font-mono text-[0.65rem] sm:text-xs tracking-wider text-black/50 uppercase block mb-2 sm:mb-3">
                  Designation
                </label>
                <input
                  placeholder="e.g., Senior Developer"
                  onChange={(e) =>
                    setForm({ ...form, designation: e.target.value })
                  }
                  onFocus={() => setFocused("designation")}
                  onBlur={() => setFocused(null)}
                  className={`w-full px-5 sm:px-6 py-4 sm:py-5 bg-white border-2 rounded-sm text-[#1a1a1a] font-sans transition-all duration-300 ${
                    focused === "designation"
                      ? "border-[#ff6b35] shadow-[0_8px_32px_rgba(255,107,53,0.15)] -translate-y-1"
                      : "border-black/10"
                  }`}
                />
              </div>
            </div>

            {/* Salary */}
            <div className="relative">
              <label className="font-mono text-[0.65rem] sm:text-xs tracking-wider text-black/50 uppercase block mb-2 sm:mb-3">
                Salary
              </label>
              <input
                type="number"
                placeholder="e.g., 45000"
                onChange={(e) =>
                  setForm({ ...form, salary: Number(e.target.value) })
                }
                onFocus={() => setFocused("salary")}
                onBlur={() => setFocused(null)}
                className={`w-full px-5 sm:px-6 py-4 sm:py-5 bg-white border-2 rounded-sm text-[#1a1a1a] font-sans transition-all duration-300 ${
                  focused === "salary"
                    ? "border-[#ff6b35] shadow-[0_8px_32px_rgba(255,107,53,0.15)] -translate-y-1"
                    : "border-black/10"
                }`}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full sm:w-auto px-12 py-6 bg-linear-to-r from-[#1a1a1a] to-[#2d2d2d] text-white font-mono tracking-[0.15em] uppercase rounded-sm transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
            >
              Create Employee
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
