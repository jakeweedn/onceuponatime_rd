import { dbContext } from "../db/DbContext.js"


class PromptsService {

    async getAllPrompts() {

        const prompts = await dbContext.Prompts.find()

        return prompts



    }

    async getRandomPrompt() {
        const countOfPrompts = await dbContext.Prompts.countDocuments()
        const randomNumber = Math.floor(Math.random() * countOfPrompts)
        const prompt = await dbContext.Prompts.findOne().skip(randomNumber)
        return prompt


    }

}

export const promptsService = new PromptsService()