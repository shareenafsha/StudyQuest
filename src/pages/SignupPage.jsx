import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useToast } from "../hooks/useToast";
import { useAuth } from "../hooks/useAuth";

export const SignupPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      showToast("Passwords do not match", "error");
      return;
    }

    if (password.length < 6) {
      showToast("Password must be at least 6 characters", "error");
      return;
    }

    setLoading(true);

    try {
      await register(username, email, password);
      showToast("Signup successful!", "success");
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
          Create Your Account
        </h3>

        <form onSubmit={handleSubmit} className="colc g12">
          <div>
            <label style={{ fontSize: "12px", color: "var(--dm)", marginBottom: "6px", display: "block" }}>
              Username
            </label>
            <input
              type="text"
              placeholder="Choose a username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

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
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ fontSize: "12px", color: "var(--dm)", marginBottom: "6px", display: "block" }}>
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn bc w100" disabled={loading}>
            {loading ? "Creating account..." : "Sign up"}
          </button>
        </form>

        <div className="div" style={{ margin: "16px 0" }}></div>

        <p style={{ textAlign: "center", fontSize: "13px", color: "var(--dm)" }}>
          Already have an account?{" "}
          <Link
            to="/login"
            style={{ color: "var(--c)", textDecoration: "none", fontWeight: "600" }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};
