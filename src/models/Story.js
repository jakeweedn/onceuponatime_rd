import { Schema } from "mongoose";


export const StorySchema = new Schema(
    {
        title: { type: String, minLength: 3, maxLength: 50, required: true },
        body: { type: String, minLength: 0, maxLength: 10000 },
        authorId: { type: Schema.ObjectId, ref: 'Account', required: true },
        promptId: { type: Schema.ObjectId, ref: 'Prompt', required: true },
        published: { type: Boolean, default: false, required: true } //is this line right? 



    }, { timeStamps: true, toJSON: { virtuals: true } }



)

StorySchema.virtual('author', {

    localField: 'authorId',
    foreignField: '_id',
    ref: 'Account',
    justOne: true
}



)