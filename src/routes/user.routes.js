import{Router} from "express";
import { registerUser } from "../controllers/user.controller.js";

const router=Router()

router.route("/register").post(registerUser)


export default router   //yeh yaha default export kar rahe ho mtlb waha app.js me manchaha import varaible name like iss case me userRouter kara rahe ho