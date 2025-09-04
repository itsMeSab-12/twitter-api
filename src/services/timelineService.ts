import { TimelineRepository } from "../repository/timelineRepository"

export const timelineService = {
    async getTimeline(userID: number) {
        const tweets = TimelineRepository.fetchTimelineTweets(userID);
        return tweets;
    }
}