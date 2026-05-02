// Response helper utilities.
export function ok(res, data) {
  return res.status(200).json({ data });
}
