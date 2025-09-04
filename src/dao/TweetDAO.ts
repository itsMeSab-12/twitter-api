import type { Tweet, User } from "../types/entities";
import db from "../db/init";
import { NotFoundError, DuplicateError, DatabaseError } from "../lib/customErrors";

export interface CreateTweetDTO {
    userid: number;
    content: string;
    retweetOf: number | null;
}

export interface TweetRecord {
    tweet_id: number;
    user_id: number;
    tweet_content: string;
    retweet_of: number | null;
    created_at: string;
}

export class TweetDAO {
    static processTweetRowData(row: TweetRecord): Tweet {
        return {
            id: row.tweet_id,
            userID: row.user_id,
            content: row.tweet_content,
            retweetOf: row.retweet_of,
            createdAt: row.created_at
        }
    }

    static find(id: number): Tweet {
        const stmt = db.prepare("SELECT * FROM tweets WHERE tweet_id = (?)");
        const row = stmt.get(id) as TweetRecord | null;
        if (!row) throw new NotFoundError("No tweet with the given id found");
        return TweetDAO.processTweetRowData(row);
    }

    static fetchAll(): Tweet[] {
        const stmt = db.prepare("SELECT * FROM tweets");
        const rows = stmt.all() as TweetRecord[];
        if (!rows || rows.length === 0) return [];
        const data = [];
        for (const row of rows) {
            data.push(TweetDAO.processTweetRowData(row));
        }
        return data;
    }

    static fetchOfUser(userid: number, tweetid?: number): Tweet[] {
        if (tweetid == undefined) {
            const stmt = db.prepare("SELECT * FROM tweets WHERE tweets.user_id = ?");
            const rows = stmt.all(userid) as TweetRecord[];
            if (!rows || rows.length === 0) return [];
            const data = [];
            for (const row of rows) {
                data.push(TweetDAO.processTweetRowData(row));
            }
            return data;
        } else {
            const stmt = db.prepare("SELECT * FROM tweets WHERE tweet_id = (?) AND user_id = (?)");
            const row = stmt.get(tweetid, userid) as TweetRecord | null;
            if (!row) return [];
            return [TweetDAO.processTweetRowData(row)];
        }

    }

    static create(data: CreateTweetDTO): number {
        const { userid, content, retweetOf } = data;
        const stmt = db.prepare("INSERT INTO tweets (user_id, tweet_content, retweet_of) VALUES (?,?,?)");
        const info = stmt.run(userid, content, retweetOf);
        const ok = info.changes === 1;
        if (!ok) throw new DatabaseError("There was an error during tweet creation.");
        return info.lastInsertRowid as number;
    }

    static update(id: number, data: { content: string }): boolean {
        TweetDAO.find(id);
        const updatedContent = data.content.trim()
        if (updatedContent) {
            const stmt = db.prepare("UPDATE tweets SET tweet_content = ? WHERE tweet_id = ?");
            const info = stmt.run(updatedContent, id);
            const ok = info.changes === 1;
            if (!ok) throw new DatabaseError("There was an error during tweet update.");
            return true;
        }
        return true;

    }

    static delete(id: number): boolean {
        const stmt = db.prepare("DELETE FROM tweets WHERE tweet_id = ?");
        const info = stmt.run(id);
        if (info.changes === 0) throw new NotFoundError("Tweet record  not found");
        return true;
    }

    static deleteOfUser(userid: number): boolean {
        const stmt = db.prepare("DELETE FROM tweets WHERE user_id = ?");
        const info = stmt.run(userid);
        if (info.changes === 0) throw new NotFoundError("No Tweets found of the given user");
        return true;
    }
}