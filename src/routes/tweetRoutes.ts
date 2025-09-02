import { Router } from "express";
import { authMiddleware } from "../lib/customMiddlewares";
import { getAllTweetsController, getTweetController, postTweetController } from "../controllers/tweetControllers";

const router = Router();
router.post("/", authMiddleware, postTweetController);
router.get("/", authMiddleware, getAllTweetsController);
router.get("/:id", authMiddleware, getTweetController);


export default router;