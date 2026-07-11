import mongoose from 'mongoose'
import validator from 'validator'








const registerSchema = mongoose.Schema({

        userName: {
            type: String,
            required: true,
            minlength: 3,
            maxlength: 12,
            lowercase: true,
            unique: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            validator: {
                validator: validator.isEmail,
                message: `Please provide a valid email!!!`
            }},
        password: {
                type: String,
                required: true,
                unique: true
            }


},{ timestamps: true })



const register = mongoose.model('register', registerSchema);


export { register }