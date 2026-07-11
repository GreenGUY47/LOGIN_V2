import mongoose from "mongoose"


const registerSchema = mongoose.Schema({
    avater:{
        type: String,
        required: true,
    },
    userName: {
        type: String,
        required: true,
        lowercase: true,
        minlength: 3,
        maxlength: 12,
    },
    email: {
        type: String,
        trim: true,
        required: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    }
},{timestamps: true})


const register = mongoose.model("register", registerSchema)


export default register