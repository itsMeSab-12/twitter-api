import db from "../db/init";
import { DatabaseError } from "../lib/customErrors";

export interface TimelineTweet {
    tweetID: number;
    content: string;
    tweetCreatedAt: string;
    userID: number;
    firstName: string;
    lastName: string;
}
export class TimelineRepository {
    static fetchTimelineTweets(userID: number): TimelineTweet[] {
        try {
            const stmt = db.prepare(`
                SELECT 
                    t.tweet_id AS tweetID,
                    t.tweet_content AS content,
                    t.created_at AS tweetCreatedAt,
                    u.user_id AS userID,
                    u.first_name AS firstName,
                    u.last_name AS lastName
                FROM tweets t
                JOIN follows f
                    ON t.user_id = f.followee_id
                JOIN users u
                    ON t.user_id = u.user_id  
                WHERE f.follower_id = ? 
                ORDER BY t.created_at DESC;
            `);
            const rows = stmt.all(userID) as TimelineTweet[];
            return rows;
        } catch (err) {
            console.error(err);
            throw new DatabaseError("Error fetching timeline tweets.");
        }
    }
}