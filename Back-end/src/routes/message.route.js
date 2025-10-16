const express = require("express")
const Router = express()

Router.get("/send",(req,res)=>{
    res.send("send message end point ")
})
module.exports = Router