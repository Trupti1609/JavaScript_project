import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Stores from "./pages/Stores.jsx";
import Admin from "./pages/Admin.jsx";
import Owner from "./pages/Owner.jsx";
import { getUser, setToken, setUser } from "./api.js";

function Nav() {
  const u = getUser();
  const nav = useNavigate();
  function logout() {
    setToken(null);
    setUser(null);
    nav("/login");
  }
  return (
    <nav style={{ display: "flex", gap: 12, padding: 12, borderBottom: "1px solid #ddd" }}>
      <Link to="/">Stores</Link>
      {!u && <Link to="/login">Login</Link>}
      {!u && <Link to="/signup">Signup</Link>}
      {u?.role === "ADMIN" && <Link to="/admin">Admin</Link>}
      {u?.role === "OWNER" && <Link to="/owner">Owner</Link>}
      {u && (
        <span style={{ marginLeft: "auto" }}>
          Hi, {u.name} ({u.role}) <button onClick={logout}>Logout</button>
        </span>
      )}
    </nav>
  );
}

function Protected({ roles, children }) {
  const u = getUser();
  if (!u) return <Navigate to="/login" />;
  if (roles && !roles.includes(u.role)) return <Navigate to="/" />;
  return children;
}

export default function App() {
  return (
    <div>
      <Nav />
      <div style={{ padding: 16 }}>
        <Routes>
          <Route path="/" element={<Stores />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin" element={<Protected roles={["ADMIN"]}><Admin /></Protected>} />
          <Route path="/owner" element={<Protected roles={["OWNER"]}><Owner /></Protected>} />
        </Routes>
      </div>
    </div>
  );
}
