import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function Admin() {
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [q, setQ] = useState("");
  const [role, setRole] = useState("");

  async function load() {
    const st = await api.get("/admin/stats"); setStats(st.data);
    const u = await api.get("/admin/users", { params: { q, role } }); setUsers(u.data);
    const s = await api.get("/admin/stores", { params: { q } }); setStores(s.data);
  }
  useEffect(() => { load(); }, []);

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <h2>Admin Dashboard</h2>
      <div>Users: {stats.users} | Stores: {stats.stores} | Ratings: {stats.ratings}</div>

      <div>
        <h3>Users</h3>
        <input placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option value="">All</option>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
          <option value="OWNER">OWNER</option>
        </select>
        <button onClick={load}>Apply</button>
        <table border="1" cellPadding="6" style={{ marginTop: 8, width: "100%" }}>
          <thead><tr><th>Name</th><th>Email</th><th>Address</th><th>Role</th></tr></thead>
          <tbody>
            {users.map(u => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.address}</td><td>{u.role}</td></tr>)}
          </tbody>
        </table>
      </div>

      <div>
        <h3>Stores</h3>
        <table border="1" cellPadding="6" style={{ marginTop: 8, width: "100%" }}>
          <thead><tr><th>Name</th><th>Email</th><th>Address</th><th>Rating</th></tr></thead>
          <tbody>
            {stores.map(s => <tr key={s.id}><td>{s.name}</td><td>{s.email}</td><td>{s.address}</td><td>{s.rating}</td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}
