import { Router } from "express";
import { authenticate, requireRole } from "../middleware/auth.js";
import { dashboard } from "../controllers/owner.js";

const router = Router();

router.use(authenticate, requireRole("OWNER"));

router.get("/dashboard", dashboard);

export default router;
