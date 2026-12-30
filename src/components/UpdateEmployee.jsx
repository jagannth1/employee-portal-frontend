
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
import api from "../api/axiosConfig";
import { Search, Pencil, RotateCcw, UserRound, List } from "lucide-react";

function UpdateEmployee({ setRefresh }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [eid, setEid] = useState(id || "");
  const [ename, setEname] = useState("");
  const [salary, setSalary] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [loadedEmployee, setLoadedEmployee] = useState(null);

  const fetchEmployees = () => {
  
//       axios.get(
//   "https://employee-portal-backend-a862.onrender.com/getEmpList"
// )
api.get("/getEmpList")
      .then((response) => setEmployees(response.data))
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const loadEmployee = (employeeId = eid) => {
    if (!employeeId) {
      alert("Please enter Employee ID");
      return;
    }

    setLoading(true);

//    axios.get(
//   `https://employee-portal-backend-a862.onrender.com/getEmp/${employeeId}`
// )
api.get(`/getEmp/${employeeId}`)
      .then((response) => {
        const emp = response.data;

        setEid(String(emp.eid));
        setEname(emp.ename || "");
        setSalary(String(emp.salary ?? ""));
        setAge(String(emp.age ?? ""));
        setCity(emp.city || "");
        setState(emp.state || "");

        setLoadedEmployee({
          eid: String(emp.eid),
          ename: emp.ename || "",
          salary: String(emp.salary ?? ""),
          age: String(emp.age ?? ""),
          city: emp.city || "",
          state: emp.state || "",
        });
      })
      .catch((error) => {
        console.log(error);
        alert("Employee Not Found");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    if (id) {
      setEid(id);
      loadEmployee(id);
    }
  }, [id]);

  const resetForm = () => {
    if (loadedEmployee) {
      setEid(loadedEmployee.eid);
      setEname(loadedEmployee.ename);
      setSalary(loadedEmployee.salary);
      setAge(loadedEmployee.age);
      setCity(loadedEmployee.city);
      setState(loadedEmployee.state);
    } else {
      setEname("");
      setSalary("");
      setAge("");
      setCity("");
      setState("");
    }
  };

  const updateEmployee = () => {
    if (!eid || !ename || !salary || !age || !city || !state) {
      alert("Please fill all fields");
      return;
    }

    const employee = {
      ename,
      salary: Number(salary),
      age: Number(age),
      city,
      state,
    };

//    axios.put(
//   `https://employee-portal-backend-a862.onrender.com/updateEmp/${eid}`,
//   employee
// )
api.put(`/updateEmp/${eid}`, employee)
      .then((response) => {
        console.log(response.data);
        alert("Employee Updated Successfully");
        setRefresh?.((prev) => prev + 1);
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
        alert("Error updating employee");
      });
  };

  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase().trim();

    return (
      String(employee.eid).toLowerCase().includes(searchText) ||
      String(employee.ename || "").toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="update-page">
      {/* Page Heading */}
      <div className="update-page-heading">
        <div className="update-heading-icon">
          <Pencil size={27} />
        </div>

        <div>
          <h2>Update Employee</h2>
          <p>Search for an employee and update their details</p>
        </div>
      </div>

      {/* Search Section */}
      <div className="update-search-panel">
        <div className="update-search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by employee ID or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Employee Form */}
      <div className="update-form-card">
        <h3>
          <UserRound size={20} />
          Employee Details
        </h3>

        {!id && (
          <div className="load-employee-row">
            <label htmlFor="employeeId">Employee ID</label>
            <div className="load-employee-controls">
              <input
                id="employeeId"
                type="number"
                placeholder="Enter Employee ID"
                value={eid}
                onChange={(e) => setEid(e.target.value)}
              />

              <button
                className="load-employee-btn"
                onClick={() => loadEmployee()}
                disabled={loading}
              >
                <Search size={17} />
                {loading ? "Loading..." : "Load Employee"}
              </button>
            </div>
          </div>
        )}

        <div className="update-form-grid">
          <div className="update-field">
            <label>Employee ID</label>
            <input
              type="text"
              value={eid}
              readOnly
              placeholder="Employee ID"
            />
          </div>

          <div className="update-field">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter name"
              value={ename}
              onChange={(e) => setEname(e.target.value)}
            />
          </div>

          <div className="update-field">
            <label>Salary</label>
            <input
              type="number"
              placeholder="Enter salary"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
            />
          </div>

          <div className="update-field">
            <label>Age</label>
            <input
              type="number"
              placeholder="Enter age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <div className="update-field">
            <label>City</label>
            <input
              type="text"
              placeholder="Enter city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          <div className="update-field">
            <label>State</label>
            <input
              type="text"
              placeholder="Enter state"
              value={state}
              onChange={(e) => setState(e.target.value)}
            />
          </div>
        </div>

        <div className="update-form-actions">
          <button
            className="save-update-btn"
            onClick={updateEmployee}
          >
            <Pencil size={17} />
            Update Employee
          </button>

          <button
            className="reset-update-btn"
            onClick={resetForm}
          >
            <RotateCcw size={17} />
            Reset
          </button>

          <button
            className="back-update-btn"
            onClick={() => navigate("/")}
          >
            Back to List
          </button>
        </div>
      </div>

      {/* Employee List */}
      <div className="update-list-card">
        <div className="update-list-heading">
          <h3>
            <List size={20} />
            Employee List
          </h3>
          <span>Click an employee to load their details</span>
        </div>

        <div className="table-wrapper">
          <table className="update-employee-table">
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
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <tr key={employee.eid}>
                    <td>{employee.eid}</td>
                    <td>{employee.ename}</td>
                    <td>{employee.salary}</td>
                    <td>{employee.age}</td>
                    <td>{employee.city}</td>
                    <td>{employee.state}</td>
                    <td>
                      <button
                        className="select-update-btn"
                        onClick={() => loadEmployee(employee.eid)}
                      >
                        <Pencil size={14} />
                        Select
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="update-empty-message">
                    No Employees Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UpdateEmployee;