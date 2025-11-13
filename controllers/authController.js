import mongoose from "mongoose";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


const registerUser = async (req, res) => {
  try {
    const { username, email, password,role } = req.body;
    const User = mongoose.model("User");

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ sucess : false , message: "User already exists with same Email Or Username" });
    }   
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    // Create new user
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role: role || 'user',
    });
    await newUser.save();
    res.status(201).json({ sucess : true , message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ sucess : false , message: "Server error", error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { username , password } = req.body;
    const User = mongoose.model("User");
    // Find user by email
    const user = await User.findOne({$or: [{ email: username }, { username: username }] });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign(
      { userId: user._id, username:user.username, email:user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );  

    res.status(200).json({ sucess: true , message: "Login successful" , token });
  } catch (error) {
    res.status(500).json({ sucess:false, message: "Server error", error: error.message });
  }
};

const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const userId = req.user.userId; 
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ sucess:false, message: "User not found" });
    }
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ sucess:false, message: "Old password is incorrect" });
    }
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedNewPassword;
    await user.save();
    res.status(200).json({ sucess:true, message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ sucess:false, message: "Server error", error: error.message });
  } 
};


export { registerUser, loginUser , changePassword };