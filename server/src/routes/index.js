import { Router } from "express";
import authRoutes from "./authRoutes.js";
import tournamentRoutes from "./tournamentRoutes.js";
import teamRoutes from "./teamRoutes.js";
import publicRoutes from "./publicRoutes.js";

// Central router registry.
const router = Router();

router.use("/auth", authRoutes);
router.use("/tournaments", tournamentRoutes);
router.use("/teams", teamRoutes);
router.use("/public", publicRoutes);

export default router;
