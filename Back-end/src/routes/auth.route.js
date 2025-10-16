const express = require("express")
const Router = express()

Router.get("/signin",(req,res)=>{
    res.send("sing in ")
})
module.exports = Router