import { Auth0Provider } from "@bcwdev/auth0provider";
import { dbContext } from "../db/DbContext.js";
import { storiesService } from "../services/StoriesService.js";
import BaseController from "../utils/BaseController.js";


export class StoriesController extends BaseController {

    constructor() {
        super('api/stories')
        this.router

            .get('/:storyId', this.getSingleStory)

            .use(Auth0Provider.getAuthorizedUserInfo) //middleware, before-don't need to be logged in, after, do 
            .post('', this.createStory)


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



}