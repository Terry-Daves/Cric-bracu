import { ok } from "../utils/apiResponse.js";

// Session endpoint for verified Firebase users.
export function getSession(req, res) {
  return ok(res, { user: req.user || null });
}
