import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  MapPin,
  IndianRupee,
  TrendingUp,
  Search,
  RefreshCw,
  Plus,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import api from "../api/axiosConfig";

function EmployeeList({ refresh, isAdmin }) {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const navigate = useNavigate();

  const fetchEmployees = () => {
    api
      .get("/getEmpList")
      .then((response) => setEmployees(response.data))
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    fetchEmployees();
  }, [refresh]);

  const cities = [
    ...new Set(employees.map((emp) => emp.city).filter(Boolean)),
  ];

  const totalEmployees = employees.length;
  const avgSalary =
    totalEmployees > 0
      ? Math.round(
          employees.reduce((sum, emp) => sum + Number(emp.salary || 0), 0) /
            totalEmployees
        )
      : 0;
  const maxSalary =
    totalEmployees > 0
      ? Math.max(...employees.map((emp) => Number(emp.salary || 0)))
      : 0;

  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase().trim();
    const matchesSearch =
      String(employee.eid).toLowerCase().includes(searchText) ||
      String(employee.ename || "").toLowerCase().includes(searchText);
    const matchesCity = !selectedCity || employee.city === selectedCity;
    return matchesSearch && matchesCity;
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEmployees.length / rowsPerPage)
  );
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  const handleRefresh = () => {
    fetchEmployees();
    setSearch("");
    setSelectedCity("");
    setCurrentPage(1);
  };

  return (
    <div className="dashboard-content">
      {/* KPI Summary Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon blue">
            <Users size={22} />
          </div>
          <div>
            <p className="kpi-label">Total Employees</p>
            <h3 className="kpi-value">{totalEmployees}</h3>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon purple">
            <MapPin size={22} />
          </div>
          <div>
            <p className="kpi-label">Cities Covered</p>
            <h3 className="kpi-value">{cities.length}</h3>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon green">
            <IndianRupee size={22} />
          </div>
          <div>
            <p className="kpi-label">Average Salary</p>
            <h3 className="kpi-value">₹{avgSalary.toLocaleString("en-IN")}</h3>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon orange">
            <TrendingUp size={22} />
          </div>
          <div>
            <p className="kpi-label">Highest Salary</p>
            <h3 className="kpi-value">₹{maxSalary.toLocaleString("en-IN")}</h3>
          </div>
        </div>
      </div>

      {/* Employee Directory Card */}
      <div className="directory-card">
        <div className="directory-header">
          <div>
            <h2>Employee Directory</h2>
            <p>
              {filteredEmployees.length} total{" "}
              {filteredEmployees.length === 1 ? "employee" : "employees"}
            </p>
          </div>

          {isAdmin && (
            <button
              className="btn-primary"
              onClick={() => navigate("/create")}
            >
              <Plus size={18} />
              Create Employee
            </button>
          )}
        </div>

        {/* Search & Filter Toolbar */}
        <div className="directory-toolbar">
          <div className="search-input-wrap">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search by name or ID..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <select
            className="filter-select"
            value={selectedCity}
            onChange={(e) => {
              setSelectedCity(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          <button className="btn-secondary" onClick={handleRefresh}>
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Data Table */}
        <div className="table-wrapper">
          <table className="modern-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Employee Name</th>
                <th>Salary</th>
                <th>Age</th>
                <th>City</th>
                <th>State</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentEmployees.length > 0 ? (
                currentEmployees.map((emp) => (
                  <tr key={emp.eid}>
                    <td className="id-cell">#{emp.eid}</td>
                    <td>
                      <div className="emp-name-cell">
                        <div className="emp-avatar">
                          {(emp.ename || "E").charAt(0).toUpperCase()}
                        </div>
                        <span>{emp.ename}</span>
                      </div>
                    </td>
                    <td className="salary-cell">
                      ₹{Number(emp.salary || 0).toLocaleString("en-IN")}
                    </td>
                    <td>{emp.age}</td>
                    <td>
                      <span className="city-chip">{emp.city}</span>
                    </td>
                    <td>{emp.state}</td>
                    <td>
                      <div className="action-group">
                        <button
                          className="action-btn view"
                          onClick={() => navigate(`/getEmp/${emp.eid}`)}
                        >
                          <Eye size={14} /> View
                        </button>
                        {isAdmin && (
                          <>
                            <button
                              className="action-btn edit"
                              onClick={() => navigate(`/updateEmp/${emp.eid}`)}
                            >
                              <Pencil size={14} /> Edit
                            </button>
                            <button
                              className="action-btn delete"
                              onClick={() => navigate(`/delEmp/${emp.eid}`)}
                            >
                              <Trash2 size={14} /> Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-state">
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination-bar">
          <span className="pagination-info">
            Showing {filteredEmployees.length === 0 ? 0 : startIndex + 1} to{" "}
            {Math.min(startIndex + rowsPerPage, filteredEmployees.length)} of{" "}
            {filteredEmployees.length} employees
          </span>

          <div className="pagination-controls">
            <button
              className="page-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              ‹
            </button>
            <span className="page-active">{currentPage}</span>
            <button
              className="page-btn"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              ›
            </button>
          </div>

          <select
            className="rows-select"
            value={rowsPerPage}
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value="5">5 / page</option>
            <option value="10">10 / page</option>
            <option value="20">20 / page</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default EmployeeList;