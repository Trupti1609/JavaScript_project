import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { listStores, rateStore } from "../controllers/stores.js";
import { validate, ratingSchema } from "../validators/index.js";

const router = Router();

router.get("/", listStores);
router.post("/:id/rate", authenticate, validate(ratingSchema), rateStore);

export default router;
