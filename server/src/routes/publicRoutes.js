import { Router } from "express";
import { getPublicDashboard } from "../controllers/publicController.js";

// Public endpoints placeholder.
const router = Router();

router.get("/dashboard", getPublicDashboard);

export default router;
