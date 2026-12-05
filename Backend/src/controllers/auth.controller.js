import { ApiError } from "../helpers/ApiError.js";
import {User} from "../models/user.model.js"
import {ApiResponse} from "../helpers/ApiResponse.js"
import {asyncHandler} from "../helpers/asyncHandler.js"
import {generateAccessToken , generateRefreshToken} from "../config/generateToken.js"
import jwt from "jsonwebtoken"
import env from "../config/env.js";
import cookieOptions from "../config/cookieOptions.js"

const registerUser = asyncHandler(async(req , res) => {
    const {username , email , password} = req.body

    if(!username || username.trim() === ""){
        throw new ApiError(400 , "Enter the username")
    }
    if(!email || email.trim() === ""){
        throw new ApiError(400 , "Enter the email")
    }
    if(!password || password.trim() === ""){
        throw new ApiError(400 , "Enter the password")
    }

    const isUserExists = await User.findOne({
        $or : [{username} , {email}]
    })

    if(isUserExists){
        throw new ApiError(409 , "User already exists")
    }

    const user = await User.create({
        username ,
        email,
        password,
    })

    const accessToken = await generateAccessToken(user._id)
    const refreshToken = await generateRefreshToken(user._id)

    const registeredUser = await User.findByIdAndUpdate(
        user._id,
        {
            $set: {
                refreshToken: refreshToken
            }
        },
        { new : true}
    ).select("-password -refreshToken")


    if(!registeredUser){
        throw new ApiError(500 , "Error occured in registering your account")
    }else{
        return res
            .cookie("accessToken" , accessToken , cookieOptions)
            .cookie("refreshToken", refreshToken , cookieOptions)
            .status(201)
            .json(
                new ApiResponse(201 , registeredUser , "Account created successfully" )
            )
    }

})

const loginUser = asyncHandler(async (req, res) => {
    const {email , password} = req.body

    if(!email || email.trim() === ""){
        throw new ApiError(400 , "Enter the email")
    }
    if(!password || password.trim() === ""){
        throw new ApiError(400 , "Enter the password")
    }

    const user = await User.findOne({email})

    if(!user){
        throw new ApiError(401 , "Invalid email or password")
    }

    const isPasswordCorrect = await user.matchPassword(password)

    if(!isPasswordCorrect){
        throw new ApiError(401 , "Invalid email or password")
    }

    const accessToken = await generateAccessToken(user._id)
    const refreshToken = await generateRefreshToken(user._id)

    const loggedInUser = await User.findByIdAndUpdate(
        user._id ,
        {
            $set : {
                refreshToken : refreshToken
            }
        },
        {new : true}
    ).select("-password -refreshToken")


    if(!loggedInUser){
        throw new ApiError(500 , "Failed to log in User")
    }else{
        return res
            .status(200)
            .cookie("accessToken" , accessToken , cookieOptions)
            .cookie("refreshToken", refreshToken , cookieOptions)
            .json(
                new ApiResponse(200 , loggedInUser , "User logged-in successfuly")
            )
    }
})

const logoutUser = asyncHandler(async (req, res) => {
    const loggedOutUser = await User.findByIdAndUpdate(
    req.user._id
    , {
        $unset : {
            refreshToken : 1
        }
    } , {new : true}).select("-password -refreshToken")


    if(!loggedOutUser){
        throw new ApiError(500 , "User log out process failed")
    }else{
        return res
                .clearCookie("accessToken" , cookieOptions)
                .clearCookie("refreshToken" , cookieOptions)
                .status(200)
                .json(
                    new ApiResponse(200 , loggedOutUser  , "User logged-out successfully!")
                )
    }
})

const refreshAccessToken = asyncHandler(async (req , res) => {
    const incomingRefreshToken = req.cookies?.refreshToken

    if(!incomingRefreshToken){
        throw new ApiError(401 , "Not Authorized . Refresh token not found!")
    }

    let decoded
    try {
        decoded = jwt.verify(incomingRefreshToken , env.REFRESH_TOKEN_SECRET)
    } catch (error) {
        throw new ApiError(401 , "Not Authorized . Invalid or expired refresh token")
    }

    const user = await User.findById(decoded._id)
    if(!user || incomingRefreshToken !== user.refreshToken){
        throw new ApiError(401 , "Not Authorized . Refresh token is invalid or has been used")
    }

    const accessToken = await generateAccessToken(user._id)
    const newRefreshToken = await generateRefreshToken(user._id)

    const newUser = await User.findByIdAndUpdate(
        user._id,
        {
            $set : {
                refreshToken : newRefreshToken
            }
        },
        {new : true}
    ).select("-password -refreshToken")

    return res
        .status(200)
        .cookie("accessToken" , accessToken  , cookieOptions )
        .cookie("refreshToken" , newRefreshToken  , cookieOptions )
        .json(
            new ApiResponse(200 , newUser , "Access Token refreshed successfully")
        )
})

const getCurrentUser = asyncHandler(async (req , res) => {
    return res
        .status(200)
        .json(
            new ApiResponse(200 , req.user , "Current user fetched successfully")
        )
})

export {
    loginUser,
    registerUser,
    logoutUser,
    refreshAccessToken,
    getCurrentUser
}
