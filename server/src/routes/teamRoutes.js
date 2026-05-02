import { Router } from "express";
import { listTeams } from "../controllers/teamController.js";

// Team endpoints placeholder.
const router = Router();

router.get("/", listTeams);

export default router;
