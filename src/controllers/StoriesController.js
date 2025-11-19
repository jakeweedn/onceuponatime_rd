import { Auth0Provider } from "@bcwdev/auth0provider";
import { dbContext } from "../db/DbContext.js";
import { storiesService } from "../services/StoriesService.js";
import BaseController from "../utils/BaseController.js";


export class StoriesController extends BaseController {

    constructor() {
        super('api/stories')
        this.router

            .get('', this.getAllStories)
            .get('/:storyId', this.getSingleStory)

            .use(Auth0Provider.getAuthorizedUserInfo) //middleware, before-don't need to be logged in, after, do 
            .post('', this.createStory)
            .put('/:storyId', this.updateStory)
            .delete('/:storyId', this.deleteStory)


    }


    async createStory(request, response, next) {



        // Uncommented above two lines because it looks like postman test requires it!


        try {


            const storyData = request.body;


            const userId = request.userInfo.id;   //middleware
            storyData.authorId = userId;


            const createdStory = await storiesService.createStory(storyData)
            console.log('Whats up?')

            response.send(createdStory)


        }

        catch (error) {
            next(error)


        }


    }


    async getAllStories(request, response, next) {

        try {
            console.log('Getting all stories')
            const stories = await storiesService.getAllStories()

            response.send(stories)




        }
        catch (error) {
            next(error)


        }
    }

    async getSingleStory(request, response, next) {

        try {
            console.log('Yo')
            const storyId = request.params.storyId

            console.log('Getting this specific story')
            const storyToGet = await storiesService.getSingleStory(storyId)

            response.send(storyToGet)


        }
        catch (error) {
            next(error)


        }
    }

    async updateStory(request, response, next) {

        try {
            const storyId = request.params.storyId
            console.log('updating this story')

            const storyToUpdate = await storiesService.updateStory(storyId)

            response.send(storyToUpdate)



        }
        catch (error) {
            next(error)


        }
    }

    async deleteStory(request, response, next) {

        try {
            const storyId = request.params.storyId
            console.log('Deleting this story')
            const storyToDelete = await storiesService.deleteStory(storyId)

            response.send(storyToDelete)


        }

        catch (error) {
            next(error)


        }
    }



}