import { Request, Response } from "express";
import { errorHandler } from "../lib/utils";
import { timelineService } from "../services/timelineService";
import { UnauthorizedAccessError } from "../lib/customErrors";

export const getTimelineController = async (req: Request, res: Response) => {
    try {
        const payload = (req as any).user || null;
        const userid = payload?.iss || null;
        if (!userid) throw new UnauthorizedAccessError("Server couldn't validate your identity, Please try to login again!");
        const timelineTweets = await timelineService.getTimeline(userid);
        return res.status(200).json({ message: "Timeline fetched successfully", payload: timelineTweets });
    } catch (err) {
        const { status, message } = errorHandler(err);
        console.error(err);
        return res.status(status).json({ message });
    }
}