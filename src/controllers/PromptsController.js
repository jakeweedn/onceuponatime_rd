import { promptsService } from "../services/PromptsService.js";
import BaseController from "../utils/BaseController.js";


export class PromptsController extends BaseController {

    constructor() {
        super('api/prompts')
        this.router
            .get('', this.getAllPrompts)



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




}