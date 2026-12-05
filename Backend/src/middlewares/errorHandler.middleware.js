import multer from "multer"
import env from "../config/env.js"

const errorHandler = (err , req , res , next) => {
    let statusCode = err.statusCode || 500
    let message = err.message || "Internal Server Error"

    if(err instanceof multer.MulterError){
        statusCode = 400
    }
    if(err.name === "JsonWebTokenError" || err.name === "TokenExpiredError"){
        statusCode = 401
        message = "Not Authorized . Invalid or expired token"
    }

    if(statusCode >= 500){
        console.error(err)
    }

    return res.status(statusCode).json({
        success : false,
        statusCode,
        message,
        errors : err.error || [],
        ...(env.NODE_ENV !== "production" && statusCode >= 500 ? { stack : err.stack } : {})
    })
}

export {errorHandler}
