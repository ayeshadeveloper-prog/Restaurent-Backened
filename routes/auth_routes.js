const express = require('express')
const authRouter = express.Router()
const { signupController, siginController,runningController } = require('../controllers/auth_controllers')

authRouter.post('/signup', signupController)
authRouter.get('/runing', runningController)
authRouter.post('/signin', siginController)

module.exports = authRouter