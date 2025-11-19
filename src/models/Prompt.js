import { Schema } from "mongoose";


export const PromptSchema = new Schema(

    {
        prompt: { type: String, minLength: 3, maxLength: 200, required: true },
        emojis: { type: String, minLength: 0, maxLength: 200, required: true }

    }, { timestamps: true, toJSON: { virtuals: true } }




)