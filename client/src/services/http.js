import axios from "axios";

// Central axios client; set base URL and interceptors here.
const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api"
});

export default http;
