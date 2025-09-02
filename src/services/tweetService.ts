import { UserDAO } from "../dao/UserDAO";
import { TweetDAO } from "../dao/TweetDAO";
import { InvalidInputParameters } from "../lib/customErrors";
import type { CreateTweetDTO } from "../dao/TweetDAO";

export const tweetService = {

    async getAllTweets() {
        try {
            const tweets = await TweetDAO.fetchAll();
            return tweets;
        } catch (err) {
            throw err;
        }
    },
    async getTweetsOfUser(userId: number) {
        try {
            const user = await UserDAO.find(userId);
            const tweets = await TweetDAO.fetchOfUser(userId);
            return {
                id: user.id,
                name: `${user.firstName} ${user.lastName}`,
                dateOfBirth: user.dateOfBirth,
                tweets
            }
        } catch (err) {
            throw err;
        }
    },
    async getTweetWithUserInfo(tweetId: number) {
        try {
            const tweet = await TweetDAO.find(tweetId);
            const user = await UserDAO.find(tweet.userID);
            return {
                id: tweet.id,
                content: tweet.content,
                retweetOf: tweet.retweetOf,
                createdAt: tweet.createdAt,
                author: {
                    id: user.id,
                    name: `${user.firstName} ${user.lastName}`,
                    dateOfBirth: user.dateOfBirth,
                }
            }
        } catch (err) {
            throw err;
        }
    },
    async createTweet(userId: number, content: string) {
        if (content.trim().length === 0) {
            throw new InvalidInputParameters("Tweet cannot be empty");
        }
        else if (content.trim().length > 256) {
            throw new InvalidInputParameters("Tweet cannot exceed 256 characters");
        }
        const input: CreateTweetDTO = { userid: userId, content, retweetOf: null }
        return TweetDAO.createTweet(input);
    },
    async createRetweet(userId: number, tweetId: number) {
        try {
            const originalTweet = await TweetDAO.find(tweetId);
            const input: CreateTweetDTO = { userid: userId, content: originalTweet.content, retweetOf: tweetId };
            return TweetDAO.createTweet(input);
        } catch (err) {
            throw err;
        }
    },
    async updateTweet(tweetId: number, data: { content: string }) {
        return TweetDAO.update(tweetId, data);
    },
    async deleteTweet(tweetId: number) {
        return TweetDAO.delete(tweetId);
    }
}