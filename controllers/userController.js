import userModel from '../models/userModel.js'
import validator from 'validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import cloudinary from '../config/cloudinary.js'
import fs from "fs";

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET); 
}

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      // Clean up uploaded file if validation fails
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ success: false, message: "Name, email, and password are required" });
    }

    if (!validator.isEmail(email)) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ success: false, message: "Please enter a valid email" });
    }

    if (password.length < 6) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
    }

    // Check if user exists
    const existedUser = await userModel.findOne({ email });
    if (existedUser) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Handle profile image upload
    let profileImage = { url: "", public_id: "" };
    if (req.file) {
      const uploaded = await cloudinary.uploader.upload(req.file.path, {
        folder: "user_profiles",
        width: 200,
        height: 200,
        crop: "fill"
      });
      profileImage = { url: uploaded.secure_url, public_id: uploaded.public_id };

      // Remove file from local storage
      fs.unlinkSync(req.file.path);
    }

    // Create new user
    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
    });

    const user = await newUser.save();
    const token = createToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
      message: "User registered successfully"
    });

  } catch (error) {
    // Clean up uploaded file if error occurs
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};




export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: "User doesn't exist" });
    }

    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    // Optional: Uncomment if you want to enforce email verification
    // if (!user.isEmailVerified) {
    //   return res.status(403).json({ success: false, message: "Please verify your email to login" });
    // }

   
    const token = createToken(user._id);

 
    res.status(200).json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        isEmailVerified: user.isEmailVerified,
      },
      message: "User logged in successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};


// Get user profile
export const getUserProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id).select('-password');
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};


// Update user profile
export const updateUserProfile = async (req, res) => {
  try {
    const { name } = req.body;
    const user = await userModel.findById(req.user._id);

    if (!user) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Update name if provided
    if (name && name.trim()) {
      user.name = name.trim();
    }

    // Handle profile image upload
    if (req.file) {
      // Delete old image from cloudinary if exists
      if (user.profileImage?.public_id) {
        await cloudinary.uploader.destroy(user.profileImage.public_id);
      }

      const uploaded = await cloudinary.uploader.upload(req.file.path, {
        folder: "user_profiles",
        width: 200,
        height: 200,
        crop: "fill"
      });

      user.profileImage = { 
        url: uploaded.secure_url, 
        public_id: uploaded.public_id 
      };

      // Remove file from local storage
      fs.unlinkSync(req.file.path);
    }

    await user.save();

    res.status(200).json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        isEmailVerified: user.isEmailVerified,
      },
      message: "Profile updated successfully"
    });

  } catch (error) {
    // Clean up uploaded file if error occurs
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
