import { dbContext } from "../db/DbContext.js"


class PromptsService {

    async getAllPrompts() {

        const prompts = await dbContext.Prompts.find()

        return prompts



    }

}

export const promptsService = new PromptsService()