import db from "../db/init";
import { DatabaseError, NotFoundError } from "../lib/customErrors";
import { Follow } from "../types/entities";

export interface CreateFollowDTO {
    followeeID: number;
    followerID: number;
}

export interface FollowRecord {
    followee_id: number;
    follower_id: number;
    created_at: string;
}

export class FollowDAO {
    static create(data: CreateFollowDTO) {
        const stmt = db.prepare("INSERT INTO follows (followee_id, follower_id) VALUES(?,?)");
        const info = stmt.run(data.followeeID, data.followerID);
        const ok = info.changes === 1;
        if (!ok) throw new DatabaseError("There was an error during user creation.");
        return info.lastInsertRowid as number;
    }
    static fetchFollowers(userID: number): Follow[] {
        const stmt = db.prepare("SELECT * FROM follows WHERE followee_id = (?)");
        const rows = stmt.all(userID) as FollowRecord[] | null;
        if (!rows) return [];
        const data: Follow[] = [];
        for (const row of rows) {
            data.push(FollowDAO.processFollowRowData(row));
        }
        return data;
    }
    static fetchFollowing(userID: number): Follow[] {
        const stmt = db.prepare("SELECT * FROM follows WHERE follower_id = (?)");
        const rows = stmt.all(userID) as FollowRecord[] | null;
        if (!rows) return [];
        const data: Follow[] = [];
        for (const row of rows) {
            data.push(FollowDAO.processFollowRowData(row));
        }
        return data;
    }
    static processFollowRowData(row: FollowRecord): Follow {
        return {
            followeeID: row.followee_id,
            followerID: row.follower_id,
            createdAt: row.created_at
        }
    }
    static delete(data: CreateFollowDTO) {
        const stmt = db.prepare("DELETE FROM follows WHERE followee_id = ? AND follower_id = ?");
        const info = stmt.run(data.followeeID, data.followerID);
        if (info.changes === 0) throw new NotFoundError("Follow record for the given followee & follower id not found");
        return true;
    }
}