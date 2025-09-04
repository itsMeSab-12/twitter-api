import db from "../db/init";
import { DatabaseError } from "../lib/customErrors";

export interface Follower {
    id: number;
    firstName: string;
    lastName: string;
    followedAt: string;
}

export class FollowRepository {
    static fetchFollowersWithProfile(userID: number): Follower[] {
        try {
            const stmt = db.prepare(`
            SELECT 
                u.user_id AS id,
                u.first_name AS firstName,
                u.last_name AS lastName,
                f.created_at AS followedAt
            FROM follows f
            JOIN users u ON f.follower_id = u.user_id
            WHERE f.followee_id = ?
            `);
            const rows = stmt.all(userID) as Follower[];
            return rows;
        } catch (err) {
            throw new DatabaseError("Error fetching followers information.");
        }
    }
    static fetchFollowingWithProfile(userID: number): Follower[] {
        try {
            const stmt = db.prepare(`
            SELECT 
                u.user_id AS id,
                u.first_name AS firstName,
                u.last_name AS lastName,
                f.created_at AS followedAt
            FROM follows f
            JOIN users u ON f.followee_id = u.user_id
            WHERE f.follower_id = ?
            `);
            const rows = stmt.all(userID) as Follower[];
            return rows;
        } catch (err) {
            throw new DatabaseError("Error fetching following information.");
        }
    }
}
