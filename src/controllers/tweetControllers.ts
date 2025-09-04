import { Request, Response } from "express";
import { tweetService } from "../services/tweetService";
import { errorHandler } from "../lib/utils";
import {
    InvalidInputParameters,
    TweetContentInvalidError,
    UnauthorizedAccessError
} from "../lib/customErrors";


export const postTweetController = async (req: Request, res: Response) => {
    try {
        const payload = (req as any).user || null;
        const { content } = req.body || null;
        if (!content) throw new TweetContentInvalidError("Tweet cannot be empty")
        const userid = payload?.iss || null;
        if (!userid) throw new UnauthorizedAccessError("Server couldn't validate your identity, Please try to login again!");
        const tweetid = await tweetService.createTweet(userid, content);
        return res.status(201).json({ message: "Tweet posted successfully", payload: tweetid });
    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}

export const getAllTweetsController = async (req: Request, res: Response) => {
    try {
        const tweets = await tweetService.getAllTweets();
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
        if (!tweetid) throw new InvalidInputParameters("Tweet id is invalid");
        const tweet = await tweetService.getTweetWithUserInfo(tweetid);
        return res.status(200).json({ message: "Tweet fetched successfully", payload: tweet });
    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}

export const updateTweetController = async (req: Request, res: Response) => {
    try {
        const payload = (req as any).user || null;
        const userid = payload?.iss || null;
        if (!userid) throw new UnauthorizedAccessError("Server couldn't validate your identity, Please login and try again!");
        const tweetid = parseInt(req.params.id ?? "", 10);
        if (!tweetid) throw new InvalidInputParameters("Tweet id is invalid");
        const { content: newContent } = req.body || null;
        if (!newContent) throw new TweetContentInvalidError("Tweet cannot be empty");

        const { author } = await tweetService.getTweetWithUserInfo(tweetid);
        if (author.id != userid) throw new UnauthorizedAccessError("Only the author of the tweet can update");
        const ok = tweetService.updateTweet(tweetid, { content: newContent });
        if (!ok) throw new Error("Update Failed");
        return res.status(200).json({ message: "Tweet Updated successfully" });

    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}

export const deleteTweetController = async (req: Request, res: Response) => {
    try {
        const payload = (req as any).user || null;
        const userid = payload?.iss || null;
        if (!userid) throw new UnauthorizedAccessError("Server couldn't validate your identity, Please login and try again!");
        const tweetid = parseInt(req.params.id ?? "", 10);
        if (!tweetid) throw new InvalidInputParameters("Tweet id is invalid");

        const { author } = await tweetService.getTweetWithUserInfo(tweetid);
        if (author.id != userid) throw new UnauthorizedAccessError("Only the author of the tweet can delete");
        const ok = await tweetService.deleteTweet(tweetid);
        if (!ok) throw new Error("Delete Failed");
        return res.status(200).json({ message: "Tweet Deleted successfully" });
    } catch (err) {
        const { status, message } = errorHandler(err);
        return res.status(status).json({ message });
    }
}


//TODO: tweet interactions : like tweet, retweet, comment on tweet 

