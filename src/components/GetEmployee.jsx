
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  UserRound,
  IndianRupee,
  CalendarDays,
  MapPin,
  Map,
  Search,
  ArrowLeft,
  IdCard,
  Users,
} from "lucide-react";

function GetEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [eid, setEid] = useState(id || "");
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(false);

  const getEmployee = (employeeId = eid) => {
    if (!employeeId) {
      alert("Please enter Employee ID");
      return;
    }

    setLoading(true);
    setEmployee(null);

   axios.get(
  `https://employee-portal-backend-a862.onrender.com/getEmp/${employeeId}`
)
      .then((response) => {
        setEmployee(response.data);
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
      getEmployee(id);
    }
  }, [id]);

  return (
    <div className="view-employee-page">
      {/* Page Heading */}
      <div className="view-page-heading">
        <div className="view-heading-icon">
          <Users size={28} />
        </div>

        <div>
          <h2>Employee Details</h2>
          <p>View complete information about an employee</p>
        </div>
      </div>

      {/* Search Section */}
      <div className="view-search-card">
        <h3>
          <Search size={20} />
          Find Employee
        </h3>

        <div className="view-search-row">
          <div className="view-input-wrap">
            <IdCard size={19} />
            <input
              type="number"
              placeholder="Enter Employee ID"
              value={eid}
              onChange={(e) => setEid(e.target.value)}
            />
          </div>

          <button
            className="view-search-btn"
            onClick={() => getEmployee()}
            disabled={loading}
          >
            <Search size={18} />
            {loading ? "Loading..." : "Get Employee"}
          </button>
        </div>
      </div>

      {/* Employee Details */}
      {employee && (
        <div className="view-details-card">
          <div className="view-details-heading">
            <div className="view-avatar">
              <UserRound size={30} />
            </div>

            <div>
              <h3>{employee.ename}</h3>
              <p>Employee ID: {employee.eid}</p>
            </div>
          </div>

          <div className="view-details-grid">
            <div className="view-detail-item">
              <div className="view-detail-icon">
                <IdCard size={20} />
              </div>
              <div>
                <span>Employee ID</span>
                <strong>{employee.eid}</strong>
              </div>
            </div>

            <div className="view-detail-item">
              <div className="view-detail-icon">
                <UserRound size={20} />
              </div>
              <div>
                <span>Full Name</span>
                <strong>{employee.ename}</strong>
              </div>
            </div>

            <div className="view-detail-item">
              <div className="view-detail-icon">
                <IndianRupee size={20} />
              </div>
              <div>
                <span>Salary</span>
                <strong>₹{employee.salary}</strong>
              </div>
            </div>

            <div className="view-detail-item">
              <div className="view-detail-icon">
                <CalendarDays size={20} />
              </div>
              <div>
                <span>Age</span>
                <strong>{employee.age} years</strong>
              </div>
            </div>

            <div className="view-detail-item">
              <div className="view-detail-icon">
                <MapPin size={20} />
              </div>
              <div>
                <span>City</span>
                <strong>{employee.city}</strong>
              </div>
            </div>

            <div className="view-detail-item">
              <div className="view-detail-icon">
                <Map size={20} />
              </div>
              <div>
                <span>State</span>
                <strong>{employee.state}</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Back Button */}
      <div className="view-back-wrapper">
        <button
          className="view-back-btn"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={18} />
          Back to List
        </button>
      </div>
    </div>
  );
}

export default GetEmployee;