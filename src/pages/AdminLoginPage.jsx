import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useToast } from "../hooks/useToast";
import { useAuth } from "../hooks/useAuth";

export const AdminLoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const { adminLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      adminLogin(email, password);
      showToast("Admin login successful!", "success");
      navigate("/admin", { replace: true });
    } catch (error) {
      showToast(error.message || "Login failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ctr" style={{ height: "100vh", background: "var(--bg)" }}>
      <div className="card" style={{ width: "100%", maxWidth: "400px" }}>
        <h2 className="pt mb20" style={{ textAlign: "center" }}>⚙️ Admin Panel</h2>
        <h3 style={{ fontSize: "16px", marginBottom: "20px", textAlign: "center", color: "var(--g)" }}>
          Admin Login
        </h3>

        <form onSubmit={handleSubmit} className="colc g12">
          <div>
            <label style={{ fontSize: "12px", color: "var(--dm)", marginBottom: "6px", display: "block" }}>
              Admin Email
            </label>
            <input
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ fontSize: "12px", color: "var(--dm)", marginBottom: "6px", display: "block" }}>
              Password
            </label>
            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn bg2" disabled={loading} style={{ width: "100%" }}>
            {loading ? "Logging in..." : "Admin Login"}
          </button>
        </form>

        <div className="div" style={{ margin: "16px 0" }}></div>

        <p style={{ textAlign: "center", fontSize: "13px", color: "var(--dm)" }}>
          <Link
            to="/login"
            style={{ color: "var(--c)", textDecoration: "none", fontWeight: "600" }}
          >
            User Login
          </Link>
        </p>
      </div>
    </div>
  );
};
