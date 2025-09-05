import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { me } from "../controllers/user.js";

const router = Router();

router.use(authenticate);

router.get("/me", me);

export default router;
