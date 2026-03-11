import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { authenticate, requireRole } from "../middlewares/auth.middleware";

const router = Router();
const ctrl = new UserController();

router.get("/", authenticate, requireRole("admin"), ctrl.getAll);
router.get("/:id", authenticate, ctrl.getById);
router.patch("/:id/block", authenticate, ctrl.block);

export default router;
