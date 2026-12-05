import {ApiError} from "../helpers/ApiError.js"
import { User } from "../models/user.model.js";

const generateAccessToken = async (userId) => {
    const user = await User.findById(userId)
    if(!user){
        throw new ApiError(404 , "User not found")
    }
    return await user.generateAccessToken()
}

const generateRefreshToken = async (userId) => {
    const user = await User.findById(userId)
    if(!user){
        throw new ApiError(404 , "User not found")
    }
    return await user.generateRefreshToken()
}

export {generateAccessToken , generateRefreshToken}
