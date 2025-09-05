import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE || "http://localhost:4000";
export const api = axios.create({ baseURL: BASE_URL });

export function getToken() { return localStorage.getItem("token"); }
export function setToken(t) { if (t) localStorage.setItem("token", t); else localStorage.removeItem("token"); }
export function getUser() {
  const u = localStorage.getItem("user");
  return u ? JSON.parse(u) : null;
}
export function setUser(u) { if (u) localStorage.setItem("user", JSON.stringify(u)); else localStorage.removeItem("user"); }

api.interceptors.request.use(cfg => {
  const t = getToken();
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});
