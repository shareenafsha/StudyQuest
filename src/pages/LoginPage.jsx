import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useToast } from "../hooks/useToast";
import { useAuth } from "../hooks/useAuth";

export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      showToast("Login successful!", "success");
      navigate("/", { replace: true });
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ctr" style={{ height: "100vh", background: "var(--bg)" }}>
      <div className="card" style={{ width: "100%", maxWidth: "400px" }}>
        <h2 className="pt mb20" style={{ textAlign: "center" }}>🎓 StudyQuest</h2>
        <h3 style={{ fontSize: "16px", marginBottom: "20px", textAlign: "center", color: "var(--c)" }}>
          Login to Your Account
        </h3>

        <form onSubmit={handleSubmit} className="colc g12">
          <div>
            <label style={{ fontSize: "12px", color: "var(--dm)", marginBottom: "6px", display: "block" }}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn bc w100" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="div" style={{ margin: "16px 0" }}></div>

        <p style={{ textAlign: "center", fontSize: "13px", color: "var(--dm)" }}>
          Don't have an account?{" "}
          <Link
            to="/signup"
            style={{ color: "var(--c)", textDecoration: "none", fontWeight: "600" }}
          >
            Sign up
          </Link>
        </p>

        <p style={{ textAlign: "center", fontSize: "13px", color: "var(--dm)", marginTop: "12px" }}>
          Admin?{" "}
          <Link
            to="/admin-login"
            style={{ color: "var(--g)", textDecoration: "none", fontWeight: "600" }}
          >
            Admin Login
          </Link>
        </p>
      </div>
    </div>
  );
};
