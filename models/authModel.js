const mongoose= require("mongoose")
const {Schema} = mongoose;

const authSchema = new Schema({
    username: String,
    email: String,
   password: String 
})
module.exports= mongoose.model("User",authSchema)