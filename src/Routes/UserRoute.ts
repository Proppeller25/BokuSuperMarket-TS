const express = require('express')
const router = express.Router() //

const userController = require('../Controllers/UserController')
const auth = require('../middleware/auth')

//define the routes
router.post('/createuser', userController.createUser)
router.post('/loginuser', userController.loginUser)
router.put('/updateuser/:userId', auth, userController.updateUser)
router.delete('/deleteuser/:userId', auth, userController.deleteUser)

//export the router to be used in other files
module.exports = router
