
import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import axios from "axios";
import api from "../api/axiosConfig"
import {
  UserPlus,
  UserRound,
  IndianRupee,
  CalendarDays,
  MapPin,
  Map,
  RotateCcw,
  List,
} from "lucide-react";

function CreateEmployee({ setRefresh }) {
  const navigate = useNavigate();

  const [ename, setEname] = useState("");
  const [salary, setSalary] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const resetForm = () => {
    setEname("");
    setSalary("");
    setAge("");
    setCity("");
    setState("");
  };

  const createEmployee = () => {
    if (!ename.trim() || !salary || !age || !city.trim() || !state.trim()) {
      alert("Please fill all fields");
      return;
    }

    const employee = {
      ename: ename.trim(),
      salary: Number(salary),
      age: Number(age),
      city: city.trim(),
      state: state.trim(),
    };

    // axios
    //   .post("https://employee-portal-backend-a862.onrender.com/createEmp", employee)
    api.post("/createEmp", employee)
      .then((response) => {
        console.log(response.data);

        alert("Employee Created Successfully");

        setRefresh((prev) => prev + 1);
        navigate("/");
      })
     .catch((error) => {
  console.log("Error:", error);

  if (error.response) {
    console.log("Response Status:", error.response.status);
    console.log("Response Data:", error.response.data);

    alert("Backend Error: " + error.response.status);
  } 
  else if (error.request) {
    console.log("No response from backend:", error.request);

    alert("Backend is not responding");
  } 
  else {
    console.log("Error Message:", error.message);

    alert(error.message);
  }
});
  };

  return (
    <div className="create-page">
      {/* Page Heading */}
      <div className="create-page-heading">
        <div className="create-heading-icon">
          <UserPlus size={28} />
        </div>

        <div>
          <h2>Create Employee</h2>
          <p>Add a new employee to the system</p>
        </div>
      </div>

      {/* Create Form */}
      <div className="create-form-card">
        <h3>
          <UserRound size={21} />
          Employee Details
        </h3>

        <div className="create-form-grid">
          <div className="create-field">
            <label htmlFor="create-name">Name</label>
            <div className="create-input-wrap">
              <UserRound size={18} />
              <input
                id="create-name"
                type="text"
                placeholder="Enter name"
                value={ename}
                onChange={(e) => setEname(e.target.value)}
              />
            </div>
          </div>

          <div className="create-field">
            <label htmlFor="create-salary">Salary</label>
            <div className="create-input-wrap">
              <IndianRupee size={18} />
              <input
                id="create-salary"
                type="number"
                placeholder="Enter salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
              />
            </div>
          </div>

          <div className="create-field">
            <label htmlFor="create-age">Age</label>
            <div className="create-input-wrap">
              <CalendarDays size={18} />
              <input
                id="create-age"
                type="number"
                placeholder="Enter age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>
          </div>

          <div className="create-field">
            <label htmlFor="create-city">City</label>
            <div className="create-input-wrap">
              <MapPin size={18} />
              <input
                id="create-city"
                type="text"
                placeholder="Enter city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
          </div>

          <div className="create-field">
            <label htmlFor="create-state">State</label>
            <div className="create-input-wrap">
              <Map size={18} />
              <input
                id="create-state"
                type="text"
                placeholder="Enter state"
                value={state}
                onChange={(e) => setState(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="create-form-actions">
          <button className="create-submit-btn" onClick={createEmployee}>
            <UserPlus size={18} />
            Create Employee
          </button>

          <button className="create-reset-btn" onClick={resetForm}>
            <RotateCcw size={18} />
            Reset
          </button>

          <button
            className="create-back-btn"
            onClick={() => navigate("/")}
          >
            <List size={18} />
            Back to List
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateEmployee;