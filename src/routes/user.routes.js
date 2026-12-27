import{Router} from "express";
import { registerUser } from "../controllers/user.controller.js";
import {upload} from "../middlewares/multer.middleware.js"

const router=Router()

router.route("/register").post(
    upload.fields([
        {
        name:"avatar",
        maxCount:1
    },
    {
    name:"coverImage",
    maxCount:1
    }
]),
    registerUser)


export default router   //yeh yaha default export kar rahe ho mtlb waha app.js me manchaha import varaible name like iss case me userRouter kara rahe ho