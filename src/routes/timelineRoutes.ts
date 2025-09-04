import { Router } from "express";
import { authMiddleware } from "../lib/customMiddlewares";
import { getTimelineController } from "../controllers/timelineController";

const router = Router();
router.get("/", authMiddleware, getTimelineController);

export default router;