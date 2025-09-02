import { Request, Response } from "express";
import { InvalidInputParameters, UnauthorizedAccessError } from "../lib/customErrors";
import { profileService } from "../services/profileService";
import { errorHandler } from "../lib/utils";
import { tweetService } from "../services/tweetService";
export const getMyProfileController = async (req: Request, res: Response) => {
    try {
        const payload = (req as any).user || null;
        const userid = payload?.iss || null;
        if (!userid) throw new UnauthorizedAccessError("Server couldn't validate your identity, Please try to login again!");
        const user = await profileService.getProfile(userid);
        return res.status(200).json({ message: "User profile fetched successfully", payload: user });
    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}
export const getMyTweetsController = async (req: Request, res: Response) => {
    try {
        const payload = (req as any).user || null;
        const userid = payload?.iss || null;
        if (!userid) throw new UnauthorizedAccessError("Server couldn't validate your identity, Please try to login again!");
        const tweets = await tweetService.getTweetsOfUser(userid);
        return res.status(200).json({ message: "User profile fetched successfully", payload: tweets });
    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}
export const getUserProfileController = async (req: Request, res: Response) => {
    try {
        const userid = parseInt(req.params.id ?? "", 10);
        if (!userid) throw new InvalidInputParameters("No User of the given id exists");
        const user = await profileService.getProfile(userid);
        return res.status(200).json({ message: "User profile fetched successfully", payload: user });
    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}
export const getUserTweetsController = async (req: Request, res: Response) => {
    try {
        const userid = parseInt(req.params.id ?? "", 10);
        if (!userid) throw new InvalidInputParameters("No User of the given id exists");
        const tweets = await tweetService.getTweetsOfUser(userid);
        return res.status(200).json({ message: "User profile fetched successfully", payload: tweets });
    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}
export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = profileService.getAllProfiles();
        return res.status(200).json({ message: "User profiles fetched successfully", payload: users });
    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}