import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, setToken, setUser } from "../api.js";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/auth/login", { email, password });
      setToken(data.token);
      setUser(data.user);
      nav("/");
    } catch (e) {
      setError(e.response?.data?.error || "Login failed");
    }
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 360, margin: "0 auto", display: "grid", gap: 8 }}>
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <div style={{ color: "red" }}>{error}</div>}
      <button>Login</button>
    </form>
  );
}
