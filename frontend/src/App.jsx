import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import SetPassword from "./pages/SetPassword";
import AdminDashboard from "./pages/AdminDashboard";
import Employees from "./pages/Employees";
import CreateEmployee from "./pages/CreateEmployee";
import Profile from "./pages/Profile";
import RequireAuth from "./auth/RequireAuth";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* =====================
            PUBLIC ROUTES
        ===================== */}
        <Route path="/" element={<Login />} />
        <Route path="/set-password" element={<SetPassword />} />

        {/* =====================
            PROTECTED ROUTES
        ===================== */}
        <Route element={<RequireAuth />}>
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/employees/create" element={<CreateEmployee />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
