import { Request, Response } from "express";
import { tweetService } from "../services/tweetService";
import { errorHandler } from "../lib/utils";
import { InvalidInputParameters } from "../lib/customErrors";


export const postTweetController = async (req: Request, res: Response) => {
    try {
        const payload = (req as any).user || null;
        const { content } = req.body || null;
        const userid = payload?.iss || null;
        const tweet = tweetService.createTweet(userid, content);
        return res.status(201).json({ message: "Tweet posted successfully", payload: tweet });
    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}
export const getAllTweetsController = async (req: Request, res: Response) => {
    try {
        const tweets = tweetService.getAllTweets();
        //TODO: limit & sort & filter & pagination functionalities 
        return res.status(200).json({ message: "Tweets fetched successfully", payload: tweets });
    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}
export const getTweetController = async (req: Request, res: Response) => {
    try {
        const tweetid = parseInt(req.params.id ?? "", 10);
        if (!tweetid) throw new InvalidInputParameters("No Tweet of the given id found");
        const tweet = tweetService.getTweetWithUserInfo(tweetid);
        return res.status(200).json({ message: "Tweet fetched successfully", payload: tweet });
    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}

//TODO: delete tweet, like tweet, retweet, comment on tweet 

