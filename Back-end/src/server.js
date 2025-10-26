const express = require("express")
const authRotes = require("./routes/auth.route.js")
const messageRotes = require("./routes/message.route.js")
const { connectDb } = require("./database/db.js")
const PORT = process.env.PORT || 80
const dotenv = require("dotenv")
dotenv.config()
const app = express()
app.use(express.json())

app.use("/api/auth",authRotes)
app.use("/api/message",messageRotes)

app.listen(PORT,()=>{
    console.log("your server is running on http://localhost:" + PORT);
    connectDb()
})