import { Router } from "express";
import { authMiddleware } from "../lib/customMiddlewares";
import {
    deleteUserProfileController,
    getAllUsersController,
    getMyProfileController,
    getMyTweetsController,
    getUserProfileController,
    getUserTweetsController,
    updateUserProfileController
} from "../controllers/profileControllers";

const router = Router();
router.get("/", getAllUsersController);
router.get("/me", authMiddleware, getMyProfileController);
router.get("/me/tweets", authMiddleware, getMyTweetsController);
router.get("/:id", getUserProfileController);
router.get("/:id/tweets", getUserTweetsController);
router.patch("/me", authMiddleware, updateUserProfileController);
router.delete("/me", authMiddleware, deleteUserProfileController);
//TODO: update user profile, follow user, unfollow user, delete user/account


export default router;