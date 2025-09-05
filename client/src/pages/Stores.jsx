import { useEffect, useState } from "react";
import { api, getUser } from "../api.js";

export default function Stores() {
  const [q, setQ] = useState("");
  const [stores, setStores] = useState([]);
  const u = getUser();

  async function load() {
    const path = u ? "/stores/me" : "/stores";
    const { data } = await api.get(path, { params: { q } });
    setStores(data);
  }

  useEffect(() => { load(); }, []);

  async function rate(id, value) {
    await api.post(`/stores/${id}/rate`, { value });
    load();
  }

  return (
    <div>
      <h2>Stores</h2>
      <input placeholder="Search by name/address" value={q} onChange={e => setQ(e.target.value)} />
      <button onClick={load}>Search</button>
      <table border="1" cellPadding="6" style={{ marginTop: 12, width: "100%" }}>
        <thead>
          <tr><th>Name</th><th>Address</th><th>Overall</th><th>My Rating</th><th>Action</th></tr>
        </thead>
        <tbody>
          {stores.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.address}</td>
              <td>{s.overallRating ?? "0.00"}</td>
              <td>{s.myRating ?? "-"}</td>
              <td>
                {u ? (
                  <select value={s.myRating || ""} onChange={e => rate(s.id, Number(e.target.value))}>
                    <option value="">Rate…</option>
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                ) : "Login to rate"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
