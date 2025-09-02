import { UserDAO } from "../dao/UserDAO"

export const profileService = {
    async getProfile(userid: number) {
        try {
            const profile = UserDAO.find(userid);
            return profile;
        } catch (err) {
            throw err;
        }
    },
    async getAllProfiles() {
        try {
            const profiles = UserDAO.fetchAll();
            return profiles;
        } catch (err) {
            throw err;
        }
    }
}