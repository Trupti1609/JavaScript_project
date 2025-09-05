import { Router } from "express";
import { signup, login } from "../controllers/auth.js";
import { validate, signupSchema, loginSchema } from "../validators/index.js";

const router = Router();

router.post("/signup", validate(signupSchema), signup);
router.post("/login", validate(loginSchema), login);

export default router;
