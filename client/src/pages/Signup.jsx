import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api.js";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr(""); setMsg("");
    try {
      await api.post("/auth/signup", { name, email, address, password });
      setMsg("Signup successful. Please login.");
      setTimeout(() => nav("/login"), 1000);
    } catch (e) {
      setErr(e.response?.data?.error || "Signup failed");
    }
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 420, margin: "0 auto", display: "grid", gap: 8 }}>
      <h2>Signup</h2>
      <input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {err && <div style={{ color: "red" }}>{err}</div>}
      {msg && <div style={{ color: "green" }}>{msg}</div>}
      <button>Sign up</button>
    </form>
  );
}
