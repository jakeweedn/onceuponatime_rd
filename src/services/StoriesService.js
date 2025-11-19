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

    async getAllStories() {
        const stories = await dbContext.Stories.find()

            .populate('author')

        return stories



    }
    async getSingleStory(storyId) {


        const storyToGet = await dbContext.Stories.findById(storyId)

        if (!storyToGet) {
            throw new Error("There is no story there. Bad id")
        }

        return storyToGet

    }

    async updateStory(storyId) {

        const storyToUpdate = await dbContext.Stories.findById(storyId)

        if (!storyToUpdate) {

            throw new Error("There is no story here. Bad id.")
        }

        storyToUpdate.published = true
        await storyToUpdate.save()
        return storyToUpdate


    }

    async deleteStory(storyId) {

        const storyToDelete = await dbContext.Stories.findById(storyId)

        if (!storyToDelete) {

            throw new Error("There is no story there. Bad id")
        }

        await storyToDelete.deleteOne()
        return (`${storyToDelete} was deleted`)


    }

    async getStoriesByPrompt(promptId) {

        const storiesByPrompt = await dbContext.Stories.find({ promptId: promptId })

        return storiesByPrompt


    }


}

export const storiesService = new StoriesService()