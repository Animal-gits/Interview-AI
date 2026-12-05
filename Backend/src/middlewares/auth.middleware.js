import env from "../config/env.js";
import { ApiError } from "../helpers/ApiError.js";
import { asyncHandler } from "../helpers/asyncHandler.js";
import jwt from "jsonwebtoken"
import { User } from "../models/user.model.js";


const protect = asyncHandler(async (req , res , next) => {
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer " , "")

    if(!token){
        throw new ApiError(401 , "Not Authorized . Token not found!")
    }

    let decoded
    try {
        decoded = jwt.verify(token , env.ACCESS_TOKEN_SECRET)
    } catch (error) {
        throw new ApiError(401 , "Not Authorized . Invalid or expired token")
    }

    const user = await User.findById(decoded._id).select("-password -refreshToken")

    if(!user){
        throw new ApiError(401 , "Not Authorized . User not found")
    }

    req.user = user
    next()
})

export {protect}
