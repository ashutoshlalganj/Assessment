import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      setError("");
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container" style={{ maxWidth: 420, marginTop: 60 }}>
      <div className="card" style={{ textAlign: "center" }}>
        <img
          src="https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=900&q=80"
          alt="Finance"
          style={{ width: "100%", borderRadius: "8px", marginBottom: 16 }}
        />
        <h2>Finance Dashboard Login</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          type="email"
          style={{ width: "100%", marginBottom: 8, padding: 10 }}
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          style={{ width: "100%", marginBottom: 12, padding: 10 }}
        />

        <button
          className="button"
          onClick={login}
          style={{ width: "100%", marginBottom: 10 }}
        >
          Sign in
        </button>

        <p>
          Need an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
