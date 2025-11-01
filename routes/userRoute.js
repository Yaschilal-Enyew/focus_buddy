import express from 'express'
import { loginUser, registerUser, getUserProfile, updateUserProfile } from '../controllers/userController.js';
import upload from '../middleware/multer.js';
import authUser from '../middleware/auth.js';


const userRouter = express.Router();

// Public routes
userRouter.post('/register', upload.single("profileImage"), registerUser)
userRouter.post('/login', loginUser)

// Protected routes
userRouter.get('/profile', authUser, getUserProfile)
userRouter.put('/profile', authUser, upload.single("profileImage"), updateUserProfile)

export default userRouter;