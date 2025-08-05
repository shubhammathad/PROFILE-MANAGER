import mongoose from "mongoose";
mongoose.connect("mongodb+srv://learnme292:Mongopass2025@cluster0.w95yaz1.mongodb.net")
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        lowercase:true,
        required:[true,"NAME FIELD IS MANDATORY"]
    },
    email:{
        type:String,
        lowercase:true,
        required:[true,"EMAIL FIELD IS MANDATORY"]

    },
    image:{
        type:String,
        lowercase:true,
        required:[true,"IMAGE-URL FIELD IS MANDATORY"]

    }
})
export const User=mongoose.model("User",userSchema)