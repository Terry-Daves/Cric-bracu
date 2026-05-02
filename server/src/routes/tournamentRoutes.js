import { Router } from "express";
import { listTournaments } from "../controllers/tournamentController.js";

// Tournament endpoints placeholder.
const router = Router();

router.get("/", listTournaments);

export default router;
