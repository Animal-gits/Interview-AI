import express from "express"
import {protect} from "../middlewares/auth.middleware.js"
import {registerUser , loginUser , logoutUser , refreshAccessToken , getCurrentUser} from "../controllers/auth.controller.js"

const router = express.Router()

router.post("/register" , registerUser)
router.post("/login" , loginUser)
router.post("/logout" , protect , logoutUser)
router.post("/refreshToken" , refreshAccessToken)
router.get("/me" , protect , getCurrentUser)
export default router
