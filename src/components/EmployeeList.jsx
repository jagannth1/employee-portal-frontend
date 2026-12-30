import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
    ...new Set(
      employees
        .map((employee) => employee.city)
        .filter(Boolean)
    ),
  ];

  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      String(employee.eid).toLowerCase().includes(searchText) ||
      String(employee.ename || "")
        .toLowerCase()
        .includes(searchText);

    const matchesCity =
      !selectedCity || employee.city === selectedCity;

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

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleCityChange = (value) => {
    setSelectedCity(value);
    setCurrentPage(1);
  };

  const handleRowsChange = (value) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  const handleRefresh = () => {
    fetchEmployees();
    setSearch("");
    setSelectedCity("");
    setCurrentPage(1);
  };

  return (
    <div className="card employee-card">
      <div className="employee-toolbar">
        <div className="employee-heading">
          <div className="employee-heading-icon">👥</div>

          <div>
            <h2>Employee List (Get All)</h2>
            <p>
              {isAdmin
                ? "Manage and view all employees in the system"
                : "Browse employee directory (Login as Admin to edit or add records)"}
            </p>
          </div>
        </div>

        <div className="employee-controls">
          <div className="search-box">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search by name or ID..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          <select
            className="city-filter"
            value={selectedCity}
            onChange={(e) => handleCityChange(e.target.value)}
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          <button
            className="refresh-btn"
            onClick={handleRefresh}
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="employee-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Salary</th>
              <th>Age</th>
              <th>City</th>
              <th>State</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {currentEmployees.length > 0 ? (
              currentEmployees.map((employee) => (
                <tr key={employee.eid}>
                  <td>{employee.eid}</td>
                  <td>{employee.ename}</td>
                  <td>{employee.salary}</td>
                  <td>{employee.age}</td>
                  <td>{employee.city}</td>
                  <td>{employee.state}</td>

                  <td className="action-buttons">
                    <button
                      className="get-btn"
                      onClick={() =>
                        navigate(`/getEmp/${employee.eid}`)
                      }
                    >
                      View
                    </button>

                    {isAdmin && (
                      <>
                        <button
                          className="update-btn"
                          onClick={() =>
                            navigate(`/updateEmp/${employee.eid}`)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            navigate(`/delEmp/${employee.eid}`)
                          }
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="empty-message">
                  No Employees Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <div className="pagination-info">
          Showing{" "}
          {filteredEmployees.length === 0 ? 0 : startIndex + 1} to{" "}
          {Math.min(
            startIndex + rowsPerPage,
            filteredEmployees.length
          )}{" "}
          of {filteredEmployees.length} employees
        </div>

        <div className="pagination-actions">
          <button
            className="page-btn"
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((page) => page - 1)
            }
          >
            ‹
          </button>

          <span className="page-number">{currentPage}</span>

          <button
            className="page-btn"
            disabled={currentPage >= totalPages}
            onClick={() =>
              setCurrentPage((page) => page + 1)
            }
          >
            ›
          </button>
        </div>

        <div className="rows-selector">
          <label htmlFor="rowsPerPage">Rows per page:</label>

          <select
            id="rowsPerPage"
            value={rowsPerPage}
            onChange={(e) => handleRowsChange(e.target.value)}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default EmployeeList;