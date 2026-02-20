import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [department, setDepartment] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployees();
  }, [department]);

  const fetchEmployees = async () => {
    setLoading(true);

    try {
      const res = await api.get("/employees", {
        params: {
          department: department || undefined, // clean query
        },
      });

      // ✅ IMPORTANT FIX
      setEmployees(res.data.employees);
    } catch (err) {
      console.error("Failed to fetch employees", err);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#1c1c1e] via-[#2c2c2e] to-[#1c1c1e] px-4 sm:px-8 lg:px-16 xl:px-24 py-8 sm:py-12 lg:py-16 relative overflow-hidden">

      {/* Header */}
      <div className="max-w-7xl mx-auto relative z-10 mb-12">
        <div className="font-mono text-xs tracking-[0.2em] text-[#00ffa3] mb-4 uppercase opacity-80">
          Directory / Team Overview
        </div>

        <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-white leading-tight">
          Employee <span className="italic text-[#ff6b35]">Roster</span>
        </h2>

        {/* Department Filter */}
        <div className="flex items-center gap-6 mt-8">
          <label className="font-mono text-sm text-white/60 uppercase">
            Filter by Department
          </label>

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="px-6 py-3 bg-white/5 border border-white/20 rounded-sm text-white font-mono cursor-pointer backdrop-blur-md"
          >
            <option value="">All Departments</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
          </select>

          {!loading && (
            <div className="font-mono text-sm text-white/40">
              {employees.length} employee{employees.length !== 1 && "s"} found
            </div>
          )}
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center text-[#00ffa3] font-mono animate-pulse">
          Loading employees...
        </div>
      )}

      {/* Employee Grid */}
      {!loading && employees.length > 0 && (
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.map((emp, index) => (
            <div
              key={emp._id}
              className="group bg-white/5 border border-white/10 p-6 rounded-sm hover:border-[#00ffa3]/50 transition"
            >
              <div className="font-mono text-xs text-white/30 mb-2">
                EMP-{String(index + 1).padStart(3, "0")}
              </div>

              <h3 className="font-serif text-2xl text-white group-hover:text-[#00ffa3] transition">
                {emp.name}
              </h3>

              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-[#ff6b35]/10 border border-[#ff6b35]/30 rounded-sm">
                <span className="text-xs font-mono text-[#ff6b35]">
                  {emp.department || "GENERAL"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && employees.length === 0 && (
        <div className="text-center py-20 text-white/30">
          <div className="font-serif text-4xl italic">No employees found</div>
          <p className="font-mono text-sm mt-2">Try changing filters</p>
        </div>
      )}
    </div>
  );
}
