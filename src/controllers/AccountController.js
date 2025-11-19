import { Auth0Provider } from '@bcwdev/auth0provider'
import { accountService } from '../services/AccountService.js'
import BaseController from '../utils/BaseController.js'
import { storiesService } from '../services/StoriesService.js'

export class AccountController extends BaseController {
  constructor() {
    super('account')
    this.router

      .use(Auth0Provider.getAuthorizedUserInfo)
      .get('', this.getUserAccount)
      .get('/stories', this.getMyStories)
      .put('', this.editUserAccount)
  }

  async getUserAccount(req, res, next) {
    try {
      const account = await accountService.getAccount(req.userInfo)
      res.send(account)
    } catch (error) {
      next(error)
    }
  }

  async editUserAccount(req, res, next) {
    try {
      const accountId = req.userInfo.id
      req.body.id = accountId
      const account = await accountService.updateAccount(req.userInfo, req.body)
      res.send(account)
    } catch (error) {
      next(error)
    }
  }

  async getMyStories(request, response, next) {

    try {
      const loggedInUserId = request.userInfo.id
      const stories = await storiesService.getMyStories(loggedInUserId)
      console.log('Getting my stories')

      response.send(stories)


    }

    catch (error) {
      next(error)



    }

  }

}
