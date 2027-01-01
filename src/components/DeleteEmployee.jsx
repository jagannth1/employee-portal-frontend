
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
import api from "../api/axiosConfig";

function DeleteEmployee({ setRefresh }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [eid, setEid] = useState(id || "");
  const [loading, setLoading] = useState(false);

  const deleteEmployee = () => {
    if (!eid) {
      alert("Please enter Employee ID");
      return;
    }

    setLoading(true);

//     axios.delete(
//   `https://employee-portal-backend-a862.onrender.com/delEmp/${eid}`
// )
api
      .delete(`/delEmp/${eid}`)
      .then((response) => {
        console.log(response.data);

        alert("Employee Deleted Successfully");

        setRefresh((prev) => prev + 1);
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
        alert("Error deleting employee");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // Step 1: Enter Employee ID
  if (!id) {
    return (
      <div className="delete-page">
        <div className="delete-page-heading">
          <div className="delete-heading-icon">🗑️</div>

          <div>
            <h2>Delete Employee</h2>
            <p>Remove an employee from the system</p>
          </div>
        </div>

        <div className="delete-form-card">
          <div className="delete-section-title">
            <span className="delete-small-icon">🆔</span>
            <h3>Find Employee</h3>
          </div>

          <p className="delete-description">
            Enter the employee ID you want to delete.
          </p>

          <label htmlFor="delete-eid">Employee ID</label>

          <div className="delete-input-wrap">
            <span>🔎</span>
            <input
              id="delete-eid"
              type="number"
              placeholder="Enter Employee ID"
              value={eid}
              onChange={(e) => setEid(e.target.value)}
            />
          </div>

          <div className="delete-form-actions">
            <button
              className="delete-continue-btn"
              onClick={() => {
                if (!eid) {
                  alert("Please enter Employee ID");
                  return;
                }

                navigate(`/delEmp/${eid}`);
              }}
            >
              Continue →
            </button>

            <button
              className="delete-cancel-btn"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Confirm deletion
  return (
    <div className="delete-page">
      <div className="delete-page-heading">
        <div className="delete-heading-icon">🗑️</div>

        <div>
          <h2>Delete Employee</h2>
          <p>Review your action before proceeding</p>
        </div>
      </div>

      <div className="delete-confirm-card">
        <div className="delete-warning-icon">⚠️</div>

        <h3>Are you sure?</h3>

        <p>
          You are about to delete employee with ID:
        </p>

        <div className="delete-employee-id">{id}</div>

        <div className="delete-warning-box">
          This action cannot be undone. The employee record will be
          permanently removed.
        </div>

        <div className="delete-form-actions">
          <button
            className="delete-confirm-btn"
            onClick={deleteEmployee}
            disabled={loading}
          >
            {loading ? "Deleting..." : "🗑️ Delete Employee"}
          </button>

          <button
            className="delete-cancel-btn"
            onClick={() => navigate("/")}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteEmployee;