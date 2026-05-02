// Auth API contract notes for frontend devs.

/**
 * POST /auth/login
 * @typedef {Object} LoginRequest
 * @property {string} email
 * @property {string} password
 *
 * @typedef {Object} LoginResponse
 * @property {string} token
 * @property {Object} user
 */

/**
 * POST /auth/register
 * @typedef {Object} RegisterRequest
 * @property {string} name
 * @property {string} email
 * @property {string} password
 *
 * @typedef {Object} RegisterResponse
 * @property {string} token
 * @property {Object} user
 */
