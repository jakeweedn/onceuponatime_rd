import { promptsService } from "../services/PromptsService.js";
import BaseController from "../utils/BaseController.js";


export class PromptsController extends BaseController {

    constructor() {
        super('api/prompts')
        this.router
            .get('', this.getAllPrompts)
            .get('/random', this.getRandomPrompt) //don't forget / in endpoint!!



    }

    async getAllPrompts(request, response, next) {

        try {


            const prompts = await promptsService.getAllPrompts()
            console.log('getting all prompts')

            response.send(prompts)
        }
        catch (error) {
            next(error)


        }
    }

    async getRandomPrompt(request, response, next) {

        try {
            const randomPrompt = await promptsService.getRandomPrompt()
            console.log('getting random prompt')

            response.send(randomPrompt)



        }

        catch (error) {
            next(error)


        }

    }




}