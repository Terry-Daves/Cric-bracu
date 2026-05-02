// Centralized route map used by the client.
// JSDoc types are used for editor hints without TS.

/**
 * @typedef {Object} AppRoute
 * @property {string} key
 * @property {string} path
 * @property {string} label
 */

/** @type {Record<string, AppRoute>} */
export const RoutesMap = {
  home: { key: "home", path: "/", label: "Home" },
  login: { key: "login", path: "/login", label: "Login" },
  register: { key: "register", path: "/register", label: "Register" },
  adminDashboard: { key: "adminDashboard", path: "/dashboard/admin", label: "Admin" },
  playerDashboard: {
    key: "playerDashboard",
    path: "/dashboard/player",
    label: "Player"
  },
  publicationDashboard: {
    key: "publicationDashboard",
    path: "/dashboard/publication",
    label: "Publication"
  },
  blogDashboard: { key: "blogDashboard", path: "/dashboard/blog", label: "Blog" }
};
