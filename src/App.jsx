import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import {
  House,
  CirclePlus,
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
      <div className="app">
        <header className="header">
          <h1>⚛ Employee Portal</h1>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          <nav className={`navbar ${menuOpen ? "open" : ""}`}>
            <NavLink to="/" end onClick={closeMenu}>
              <House size={21} />
              <span>Home</span>
            </NavLink>

            {isAdmin && (
              <>
                <NavLink to="/create" onClick={closeMenu}>
                  <CirclePlus size={21} />
                  <span>Create</span>
                </NavLink>

                <NavLink to="/updateEmp" onClick={closeMenu}>
                  <Pencil size={21} />
                  <span>Update</span>
                </NavLink>

                <NavLink to="/delEmp" onClick={closeMenu}>
                  <Trash2 size={21} />
                  <span>Delete</span>
                </NavLink>
              </>
            )}

            {!isAdmin ? (
              <NavLink to="/login" onClick={closeMenu}>
                <LogIn size={21} />
                <span>Admin Login</span>
              </NavLink>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                style={{
                  background: "rgba(239, 68, 68, 0.15)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.25)",
                  borderRadius: "8px",
                  padding: "8px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                <LogOut size={19} />
                <span>Logout</span>
              </button>
            )}
          </nav>
        </header>

        <main className="page-container">
          {isAdmin && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "#ecfdf5",
                color: "#065f46",
                padding: "8px 16px",
                borderRadius: "8px",
                marginBottom: "16px",
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
            >
              <ShieldCheck size={18} />
              <span>Admin Mode Active — Full CRUD permissions enabled</span>
            </div>
          )}

          <Routes>
            {/* Public Routes (Visitors & Admin) */}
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

            {/* Protected Admin-Only Routes */}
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
    </BrowserRouter>
  );
}

export default App;