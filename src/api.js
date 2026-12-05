import axios from "axios";

// Keep this pointed at the SAME Express server used by your admin panel.
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 12000
});

export default API;