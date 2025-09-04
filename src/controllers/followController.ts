import { Request, Response } from "express";
import { followService } from "../services/followService";
import { errorHandler } from "../lib/utils";
import { NotFoundError, UnauthorizedAccessError } from "../lib/customErrors";


export const followUserController = async (req: Request, res: Response) => {
    try {
        const payload = (req as any).user || null;
        const userid = payload?.iss || null;
        if (!userid) throw new UnauthorizedAccessError("Server couldn't validate your identity, Please try to login again!");
        const targetID = parseInt(req.params.id ?? "", 10);
        if (!targetID) throw new NotFoundError("The user with the given id cannot be found");
        const ok = await followService.followUser(userid, targetID);
        if (!ok) throw new Error("Some error occurred during the follow process, please try again!")
        return res.status(201).json({ message: "User followed successfully" });
    }
    catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}

export const unfollowUserController = async (req: Request, res: Response) => {
    try {
        const payload = (req as any).user || null;
        const userid = payload?.iss || null;
        if (!userid) throw new UnauthorizedAccessError("Server couldn't validate your identity, Please try to login again!");
        const targetID = parseInt(req.params.id ?? "", 10);
        if (!targetID) throw new NotFoundError("The user with the given id cannot be found");
        const ok = await followService.unfollowUser(userid, targetID);
        if (!ok) throw new Error("Some error occurred during the unfollow process, please try again!")
        return res.status(200).json({ message: "User unfollowed successfully" });
    }
    catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}

export const listFollowersController = async (req: Request, res: Response) => {
    try {
        const payload = (req as any).user || null;
        const userid = payload?.iss || null;
        if (!userid) throw new UnauthorizedAccessError("Server couldn't validate your identity, Please try to login again!");
        const followers = await followService.listFollowers(userid);
        return res.status(200).json({ message: "Followers fetched successfully", payload: followers });
    }
    catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}

export const listFollowingController = async (req: Request, res: Response) => {
    try {
        const payload = (req as any).user || null;
        const userid = payload?.iss || null;
        if (!userid) throw new UnauthorizedAccessError("Server couldn't validate your identity, Please try to login again!");
        const following = await followService.listFollowing(userid);
        return res.status(200).json({ message: "Following fetched successfully", payload: following });
    }
    catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}