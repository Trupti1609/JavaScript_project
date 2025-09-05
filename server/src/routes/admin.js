import { Router } from "express";
import { authenticate, requireRole } from "../middleware/auth.js";
import { stats, createUser, listUsers, createStore, listStores } from "../controllers/admin.js";
import { validate, createUserSchema, createStoreSchema } from "../validators/index.js";

const router = Router();

router.use(authenticate, requireRole("ADMIN"));

router.get("/stats", stats);
router.post("/users", validate(createUserSchema), createUser);
router.get("/users", listUsers);
router.post("/stores", validate(createStoreSchema), createStore);
router.get("/stores", listStores);

export default router;
