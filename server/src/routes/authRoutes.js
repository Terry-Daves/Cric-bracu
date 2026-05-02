import { Router } from "express";
import { login, register } from "../controllers/authController.js";
import { getSession } from "../controllers/sessionController.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

// Auth endpoints placeholder.
const router = Router();

router.post("/login", login);
router.post("/register", register);
router.get("/session", requireAuth, getSession);

export default router;
