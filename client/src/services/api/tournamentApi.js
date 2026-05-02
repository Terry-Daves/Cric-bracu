import http from "../http";

// Tournament API calls placeholder.
export const getTournaments = async () => {
  return http.get("/tournaments");
};
