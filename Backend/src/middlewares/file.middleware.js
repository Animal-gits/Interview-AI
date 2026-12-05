import multer from "multer"
import { ApiError } from "../helpers/ApiError.js"

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    },
    fileFilter: (req, file, cb) => {

        if (file.mimetype !== "application/pdf") {
            return cb(new ApiError(400, "Only PDF files are allowed"))
        }

        cb(null, true)
    }
})


export {upload}
