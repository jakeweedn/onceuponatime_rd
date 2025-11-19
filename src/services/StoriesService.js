import { dbContext } from "../db/DbContext.js"


class StoriesService {

    async createStory(storyData) {

        const story = await dbContext.Stories.create(storyData)

        await story.populate('author')





        return story



    }

    async getMyStories(loggedInUserId) {

        const stories = await dbContext.Stories.find({ authorId: loggedInUserId })

        return stories



    }

    async getSingleStory(storyId) {


        const storyToGet = await dbContext.Stories.findById(storyId)

        if (!storyToGet) {
            throw new Error("There is no story there. Bad id")
        }

        return storyToGet

    }



}

export const storiesService = new StoriesService()