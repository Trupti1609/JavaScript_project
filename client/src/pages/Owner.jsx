import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function Owner() {
  const [data, setData] = useState({ store: null, averageRating: 0, raters: [] });

  async function load() {
    const { data } = await api.get("/owner/dashboard");
    setData(data);
  }
  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2>Owner Dashboard</h2>
      {data.store ? (
        <div>
          <div>Store: {data.store.name} — {data.store.address}</div>
          <div>Average Rating: {data.averageRating}</div>
          <h3>Raters</h3>
          <table border="1" cellPadding="6" style={{ marginTop: 8, width: "100%" }}>
            <thead><tr><th>Name</th><th>Email</th><th>Rating</th></tr></thead>
            <tbody>
              {data.raters.map(r => <tr key={r.userId}><td>{r.name}</td><td>{r.email}</td><td>{r.rating}</td></tr>)}
            </tbody>
          </table>
        </div>
      ) : <div>No store assigned.</div>}
    </div>
  );
}
