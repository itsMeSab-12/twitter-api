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
import {
    followUserController,
    unfollowUserController,
    listFollowersController,
    listFollowingController,
} from "../controllers/followController";

const router = Router();
router.get("/", getAllUsersController);
router.get("/me", authMiddleware, getMyProfileController);
router.get("/me/tweets", authMiddleware, getMyTweetsController);
router.get("/:id", getUserProfileController);
router.get("/:id/tweets", getUserTweetsController);
router.patch("/me", authMiddleware, updateUserProfileController);
router.delete("/me", authMiddleware, deleteUserProfileController);
router.post("/:id/follow", authMiddleware, followUserController);
router.delete("/:id/follow", authMiddleware, unfollowUserController);
router.get("/me/followers", authMiddleware, listFollowersController);
router.get("/me/following", authMiddleware, listFollowingController);


export default router;