const express = require("express")
const authController = require("../controllers/auth.controller")
const Router = express()

Router.post("/signin",authController.signin)
module.exports = Router