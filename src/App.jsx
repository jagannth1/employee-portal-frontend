import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Pencil,
  Trash2,
  Menu,
  X,
  LogIn,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";

import EmployeeList from "./components/EmployeeList";
import CreateEmployee from "./components/CreateEmployee";
import GetEmployee from "./components/GetEmployee";
import UpdateEmployee from "./components/UpdateEmployee";
import DeleteEmployee from "./components/DeleteEmployee";
import AdminLogin from "./components/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute";
import { isTokenValid, clearAuth } from "./utils/auth";

import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(() => isTokenValid());

  const syncAuthState = () => {
    setIsAdmin(isTokenValid());
  };

  useEffect(() => {
    window.addEventListener("authChange", syncAuthState);
    window.addEventListener("storage", syncAuthState);
    return () => {
      window.removeEventListener("authChange", syncAuthState);
      window.removeEventListener("storage", syncAuthState);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    clearAuth();
    setIsAdmin(false);
    closeMenu();
  };

  return (
    <BrowserRouter>
      <div className="dashboard-layout">
        {/* Left Dark Sidebar */}
        <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
          <div className="sidebar-brand">
  <span className="brand-logo">
    <Users size={22} />
  </span>
  <span>Employee Portal</span>
</div>

          <nav className="sidebar-nav">
            <NavLink to="/" end onClick={closeMenu}>
              <LayoutDashboard size={19} />
              <span>Dashboard</span>
            </NavLink>

            <NavLink to="/" onClick={closeMenu}>
              <Users size={19} />
              <span>Employee Directory</span>
            </NavLink>

            {isAdmin && (
              <>
                <NavLink to="/create" onClick={closeMenu}>
                  <UserPlus size={19} />
                  <span>Add Employee</span>
                </NavLink>

                <NavLink to="/updateEmp" onClick={closeMenu}>
                  <Pencil size={19} />
                  <span>Update Employee</span>
                </NavLink>

                <NavLink to="/delEmp" onClick={closeMenu}>
                  <Trash2 size={19} />
                  <span>Delete Employee</span>
                </NavLink>
              </>
            )}
          </nav>

          <div className="sidebar-footer">
            {!isAdmin ? (
              <NavLink to="/login" className="sidebar-auth-btn login" onClick={closeMenu}>
                <LogIn size={18} />
                <span>Admin Login</span>
              </NavLink>
            ) : (
              <button
                type="button"
                className="sidebar-auth-btn logout"
                onClick={handleLogout}
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            )}
          </div>
        </aside>

        {/* Right Main Area */}
        <div className="main-wrapper">
          <header className="topbar">
            <div className="topbar-left">
              <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
              <span className="topbar-title">Dashboard</span>
            </div>

            <div className="topbar-right">
              {isAdmin ? (
                <div className="status-badge admin">
                  <ShieldCheck size={16} />
                  <span>Admin Mode Active</span>
                </div>
              ) : (
                <div className="status-badge visitor">
                  <span>Visitor Mode (Read Only)</span>
                </div>
              )}
              <div className="admin-profile">
                <div className="profile-avatar">
                  {isAdmin ? "A" : "V"}
                </div>
                <span className="profile-name">
                  {isAdmin ? "Admin" : "Guest"}
                </span>
              </div>
            </div>
          </header>

          <main className="page-container">
            <Routes>
              <Route
                path="/"
                element={
                  <EmployeeList
                    refresh={refresh}
                    setRefresh={setRefresh}
                    isAdmin={isAdmin}
                  />
                }
              />

              <Route path="/getEmp/:id" element={<GetEmployee />} />

              <Route
                path="/login"
                element={<AdminLogin onLoginSuccess={syncAuthState} />}
              />

              <Route
                path="/create"
                element={
                  <ProtectedRoute isAdmin={isAdmin}>
                    <CreateEmployee setRefresh={setRefresh} />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/updateEmp"
                element={
                  <ProtectedRoute isAdmin={isAdmin}>
                    <UpdateEmployee setRefresh={setRefresh} />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/updateEmp/:id"
                element={
                  <ProtectedRoute isAdmin={isAdmin}>
                    <UpdateEmployee setRefresh={setRefresh} />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/delEmp"
                element={
                  <ProtectedRoute isAdmin={isAdmin}>
                    <DeleteEmployee setRefresh={setRefresh} />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/delEmp/:id"
                element={
                  <ProtectedRoute isAdmin={isAdmin}>
                    <DeleteEmployee setRefresh={setRefresh} />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;