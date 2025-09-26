const express = require('express')
const UserController = require('../controllers/UserController')
const HandleValidationRequest = require("../validations/HandleValidationRequest");
const { body } = require("express-validator");
const User= require ('../models/Users.js')

const router = express.Router()

router.post('/login',
    [
        body("email").custom(async value => {
          const userData = await User.findOne({email : value}) //ok / null
          if(!userData){
            throw new Error("Email doesn't match in your record")
          }
        }).notEmpty(),
        body("password").notEmpty()
    ],
      HandleValidationRequest,
       UserController.login)

router.post('/register',
    [
        body("name").notEmpty(),
        body("email").custom(async value => {
          const userData = await User.findOne({email : value}) //ok / null
          if(userData){
            throw new Error("Email already exits. Try another email")
          }
        }).notEmpty(),
        body("password").notEmpty()
      ],
      HandleValidationRequest,
        UserController.register)
    
router.post('/logout', UserController.logout)

module.exports = router

