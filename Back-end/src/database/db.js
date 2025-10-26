const mongoose = require("mongoose")

const connectDb = async ()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log("Mongoose Database Connected.",conn.connection.host)
    }
    catch(error){
        console.error("error in mongoDb connection",error)
        process.exit(1)
    }
}
module.exports = {connectDb}