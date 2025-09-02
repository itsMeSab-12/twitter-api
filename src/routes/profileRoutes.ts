import { Router } from "express";
import { authMiddleware } from "../lib/customMiddlewares";
import { getMyProfileController, getMyTweetsController, getUserProfileController, getUserTweetsController } from "../controllers/profileControllers";

const router = Router();
router.get("/me", authMiddleware, getMyProfileController);
router.get("/me/tweets", authMiddleware, getMyTweetsController);
router.get("/:id", authMiddleware, getUserProfileController);
router.get("/:id/tweets", authMiddleware, getUserTweetsController);

//TODO: update user profile, follow user, unfollow user, delete user/account


export default router;