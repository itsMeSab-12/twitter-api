import { FollowDAO } from "../dao/FollowDAO";
import { FollowRepository } from "../repository/FollowRepository";
import { DatabaseError, DuplicateError, InvalidInputParameters, NotFoundError } from "../lib/customErrors";
import { SqliteError } from "better-sqlite3";
export const followService = {
    async followUser(userid: number, targetID: number) {
        if (userid === targetID) throw new InvalidInputParameters("Follower and Followee id cannot be the same");
        try {
            return FollowDAO.create({
                followeeID: targetID,
                followerID: userid
            });
        } catch (err) {
            if (err instanceof SqliteError) {
                if (err.code === "SQLITE_CONSTRAINT_FOREIGNKEY")
                    throw new NotFoundError("Either followee or follower does not exist");
                else if (err.code === "SQLITE_CONSTRAINT_PRIMARYKEY")
                    throw new DuplicateError("The User is already following the given Followee");
                else throw new DatabaseError("Internal Error");
            } else {
                throw err;
            }
        }


    },
    async unfollowUser(userid: number, targetID: number) {
        if (userid === targetID) throw new InvalidInputParameters("Follower and Followee id cannot be the same");
        return FollowDAO.delete({
            followeeID: targetID,
            followerID: userid
        });
    },
    async listFollowers(userid: number) {
        return FollowRepository.fetchFollowersWithProfile(userid);
    },
    async listFollowing(userid: number) {
        return FollowRepository.fetchFollowingWithProfile(userid);
    }
}