import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, User, LogIn, ArrowLeft, ShieldCheck } from "lucide-react";
import { Eye, EyeOff } from "lucide-react";
import api from "../api/axiosConfig";

function AdminLogin({ onLoginSuccess }) {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!username.trim() || !password.trim()) {
      setErrorMsg("Please enter both username and password.");
      return;
    }

    setLoading(true);
    try {
      const response = await api.post("/api/auth/login", {
        username: username.trim(),
        password,
      });

      const { token, username: loggedUser, role } = response.data;
      localStorage.setItem("adminToken", token);
      localStorage.setItem("adminUser", JSON.stringify({ username: loggedUser, role }));

      onLoginSuccess?.();
      navigate("/");
    } catch (error) {
      if (error.response?.data?.message) {
        setErrorMsg(error.response.data.message);
      } else {
        setErrorMsg("Login failed. Check your credentials or server connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page">
      <div className="create-page-heading">
        <div className="create-heading-icon">
          <ShieldCheck size={28} />
        </div>
        <div>
          <h2>Admin Login</h2>
          <p>Sign in to unlock Create, Update, and Delete permissions</p>
        </div>
      </div>

      <div className="create-form-card" style={{ maxWidth: "480px", margin: "0 auto" }}>
        <h3>
          <Lock size={20} />
          Administrator Access
        </h3>

        {errorMsg && (
          <div
            style={{
              background: "#fee2e2",
              color: "#b91c1c",
              padding: "10px 14px",
              borderRadius: "8px",
              marginBottom: "16px",
              fontSize: "0.92rem",
              fontWeight: 500,
            }}
          >
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="create-form-grid" style={{ gridTemplateColumns: "1fr" }}>
            <div className="create-field">
              <label htmlFor="admin-username">Username</label>
              <div className="create-input-wrap">
                <User size={18} />
                <input
                  id="admin-username"
                  type="text"
                  placeholder="Enter admin username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="create-field">
              <label htmlFor="admin-password">Password</label>
              <div className="create-input-wrap">
                <Lock size={18} />
                <div style={{ position: "relative", display: "flex", alignItems: "center", width: "100%", flex: 1 }}>
  <input
    id="admin-password"
    type={showPassword ? "text" : "password"}
    placeholder="Enter admin password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    autoComplete="current-password"
    style={{ width: "100%", paddingRight: "42px" }}
  />
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    aria-label={showPassword ? "Hide password" : "Show password"}
    style={{
      position: "absolute",
      right: "10px",
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "#6b7280",
      display: "flex",
      alignItems: "center",
      padding: "4px",
    }}
  >
    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
  </button>
</div>
              </div>
            </div>
          </div>

          <div className="create-form-actions" style={{ marginTop: "20px" }}>
            <button type="submit" className="create-submit-btn" disabled={loading}>
              <LogIn size={18} />
              {loading ? "Signing in..." : "Login as Admin"}
            </button>

            <button
              type="button"
              className="create-back-btn"
              onClick={() => navigate("/")}
            >
              <ArrowLeft size={18} />
              Back to Home
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;