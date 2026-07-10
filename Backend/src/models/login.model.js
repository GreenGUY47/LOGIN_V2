import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config()
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const loginSchema = new mongoose.Schema(
  {
    avatar: {
      type: String,
      required: true,
        default: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8Ko1YCURBO1IUZuN6dyMpxrshbMtwhjQr0noR0_0XDg&s=10"
    },
    userName: {
      type: String,
      required: true,
      lowercase: true,
      maxlength: 15,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    },
    password: {
      type: String,
      required: true,
      maxlength: 20,
      minlength: 8,
      select: false
    },
  },
  {
    timestamps: true,
  }
);


loginSchema.pre("save", async function (next) {
  if(!this.isModified("password")) return next()

    this.password = bcrypt.hash(this.password, 12)
    next()
})
loginSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.password)
}

loginSchema.methods.genrateAccessToken = function () {
   return jwt.sign({
      _id = this._id,
      email = this.email,
      userName = this.userName
  },
  process.env.JWT_ACCESS_TOKEN,
  {
    expiresIn: process.env.JWT_ACCESS_EXPIRY
  }
)
}
loginSchema.methods.genrateRefreshToken = function () {
  return jwt.sign({
      _id = this._id,
  },
  process.env.JWT_REFRESH_TOKEN,
  {
    expiresIn: process.env.JWT_REFRESH_EXPIRY
  }
)
}


const User = mongoose.model("User", loginSchema);

export default User;