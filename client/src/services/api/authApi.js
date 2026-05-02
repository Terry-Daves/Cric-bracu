import http from "../http";

// Auth API calls placeholder.
export const login = async (payload) => {
  return http.post("/auth/login", payload);
};

export const register = async (payload) => {
  return http.post("/auth/register", payload);
};
