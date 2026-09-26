
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import {
  House,
  CirclePlus,
  Pencil,
  Trash2,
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

  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <h1>⚛ Employee Portal</h1>

          <nav className="navbar">
            <NavLink to="/" end>
              <House size={21} />
              <span>Home</span>
            </NavLink>

            <NavLink to="/create">
              <CirclePlus size={21} />
              <span>Create</span>
            </NavLink>

            <NavLink to="/updateEmp">
              <Pencil size={21} />
              <span>Update</span>
            </NavLink>

            <NavLink to="/delEmp">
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