import { UserDAO } from "../dao/UserDAO";
import { TweetDAO } from "../dao/TweetDAO";
import { InvalidInputParameters, TweetContentInvalidError } from "../lib/customErrors";
import type { CreateTweetDTO } from "../dao/TweetDAO";

export const tweetService = {

    async getAllTweets() {
        const tweets = TweetDAO.fetchAll();
        return tweets;
    },
    async getTweetsOfUser(userId: number) {
        const user = UserDAO.find(userId);
        const tweets = TweetDAO.fetchOfUser(userId);
        return {
            id: user.id,
            name: `${user.firstName} ${user.lastName}`,
            dateOfBirth: user.dateOfBirth,
            tweets
        }
    },
    async getTweetWithUserInfo(tweetId: number) {
        const tweet = TweetDAO.find(tweetId);
        const user = UserDAO.find(tweet.userID);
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
    },
    async createTweet(userId: number, content: string) {
        if (content.trim().length === 0) {
            throw new TweetContentInvalidError("Tweet cannot be empty");
        }
        else if (content.trim().length > 256) {
            throw new TweetContentInvalidError("Tweet cannot exceed 256 characters");
        }
        const input: CreateTweetDTO = { userid: userId, content, retweetOf: null }
        return TweetDAO.create(input);
    },
    async createRetweet(userId: number, tweetId: number) {
        const originalTweet = TweetDAO.find(tweetId);
        const input: CreateTweetDTO = { userid: userId, content: originalTweet.content, retweetOf: tweetId };
        return TweetDAO.create(input);
    },
    async updateTweet(tweetId: number, data: { content: string }) {
        return TweetDAO.update(tweetId, data);
    },
    async deleteTweet(tweetId: number) {
        return TweetDAO.delete(tweetId);
    },
    async deleteTweetsOfUser(userId: number) {
        return TweetDAO.deleteOfUser(userId);
    }
}