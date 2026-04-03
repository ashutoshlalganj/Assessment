import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    try {
      const res = await api.post("/auth/register", {
        name,
        email,
        password,
        role,
      });
      localStorage.setItem("token", res.data.token);
      setSuccess("Account created successfully. Redirecting...");
      setError("");
      setTimeout(() => navigate("/dashboard"), 900);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
      setSuccess("");
    }
  };

  return (
    <div className="container" style={{ maxWidth: 420, marginTop: 60 }}>
      <div className="card">
        <h2 style={{ marginBottom: 12 }}>Create account</h2>
        {error && <div style={{ marginBottom: 10, color: "red" }}>{error}</div>}
        {success && (
          <div style={{ marginBottom: 10, color: "green" }}>{success}</div>
        )}

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          style={{ width: "100%", marginBottom: 8, padding: 8 }}
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          type="email"
          style={{ width: "100%", marginBottom: 8, padding: 8 }}
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          style={{ width: "100%", marginBottom: 8, padding: 8 }}
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ width: "100%", marginBottom: 12, padding: 8 }}
        >
          <option value="viewer">Viewer (default)</option>
          <option value="analyst">Analyst</option>
          <option value="admin">Admin</option>
        </select>

        <button className="button" onClick={register} style={{ width: "100%" }}>
          Sign up
        </button>

        <p style={{ marginTop: 12, fontSize: 14 }}>
          Already have account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}
