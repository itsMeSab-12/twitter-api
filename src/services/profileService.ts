import { CreateUserDTO, UserDAO } from "../dao/UserDAO"
import { TweetDAO } from "../dao/TweetDAO";
import { AuthDAO } from "../dao/AuthDAO";

export const profileService = {
    async getProfile(userid: number) {
        return UserDAO.find(userid);
    },
    async getAllProfiles() {
        return UserDAO.fetchAll();
    },
    async updateProfile(userid: number, data: Partial<CreateUserDTO>) {
        return UserDAO.update(userid, data);
    },
    async deleteProfile(userid: number) {
        //delete All tweets 
        TweetDAO.deleteOfUser(userid);
        //delete All likes, comments 
        //delete auth 
        AuthDAO.delete(userid);
        //delete profile 
        UserDAO.delete(userid);

        return true;

    }
}