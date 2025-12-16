

import express from 'express'
import { loginUser, paymentRazorpay, registerUser, userCredits, verifyRazorpay } from '../controllers/userController.js';
import authUser from '../middlewares/auth.js';


const userRouter = express.Router();

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.get('/credits',authUser, userCredits)    //GET isliye use hota hai kyunki hum sirf data “read” kar rahe hain, change nahi.
// userRouter.post('/pay-razor',authUser, paymentRazorpay)
// userRouter.post('/verify-razor',verifyRazorpay)

export default userRouter






// Q: How does the /credits route return user data without request body?
// A: The user ID is extracted from the JWT in the authorization header by the authentication middleware and attached to the request before reaching the controller.Q: How does the /credits route return user data without request body?