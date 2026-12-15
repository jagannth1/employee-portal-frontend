
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import {
  House,
  CirclePlus,
  Pencil,
  Trash2,
  Menu,
  X,
  UsersRound
} from "lucide-react";

import EmployeeList from "./components/EmployeeList";
import CreateEmployee from "./components/CreateEmployee";
import GetEmployee from "./components/GetEmployee";
import UpdateEmployee from "./components/UpdateEmployee";
import DeleteEmployee from "./components/DeleteEmployee";

import "./App.css";
import { useState } from "react";

function App() {
  const [refresh, setRefresh] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <div className="brand-logo">
  <UsersRound size={30} strokeWidth={2.5} />
  <h1>EmpOrbit</h1>
</div>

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
          </nav>
        </header>

        <main className="page-container">
          <Routes>
            <Route
              path="/"
              element={
                <EmployeeList
                  refresh={refresh}
                  setRefresh={setRefresh}
                />
              }
            />

            <Route
              path="/create"
              element={<CreateEmployee setRefresh={setRefresh} />}
            />

            <Route
              path="/getEmp/:id"
              element={<GetEmployee />}
            />

            <Route
              path="/updateEmp"
              element={<UpdateEmployee setRefresh={setRefresh} />}
            />

            <Route
              path="/updateEmp/:id"
              element={<UpdateEmployee setRefresh={setRefresh} />}
            />

            <Route
              path="/delEmp"
              element={<DeleteEmployee setRefresh={setRefresh} />}
            />

            <Route
              path="/delEmp/:id"
              element={<DeleteEmployee setRefresh={setRefresh} />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;