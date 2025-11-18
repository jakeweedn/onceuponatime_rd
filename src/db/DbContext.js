import mongoose from 'mongoose'
import { AccountSchema } from '../models/Account.js'
import { ValueSchema } from '../models/Value.js'
import { PromptSchema } from '../models/Prompt.js';

class DbContext {
  Values = mongoose.model('Value', ValueSchema);
  Account = mongoose.model('Account', AccountSchema);


  Prompts = mongoose.model('Prompt', PromptSchema)
}

export const dbContext = new DbContext()
