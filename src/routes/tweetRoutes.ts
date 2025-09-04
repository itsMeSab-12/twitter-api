import { Router } from "express";
import { authMiddleware } from "../lib/customMiddlewares";
import { deleteTweetController, getAllTweetsController, getTweetController, postTweetController, updateTweetController } from "../controllers/tweetControllers";

const router = Router();
router.post("/", authMiddleware, postTweetController);
router.get("/:id", getTweetController);
router.get("/", getAllTweetsController);
router.patch("/:id", authMiddleware, updateTweetController);
router.delete("/:id", authMiddleware, deleteTweetController);

export default router;