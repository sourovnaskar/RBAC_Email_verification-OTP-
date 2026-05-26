const User = require("../models/userModel");
const otpModel = require("../models/otpModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const sendEmail = require("../utils/sendEmail");

class AuthController {
  async register(req, res) {
    try {
      const { name, phone, email, password } = req.body;
      if (!name || !phone || !email || !password) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }
      const existUser = await User.findOne({ email: email });
      if (existUser) {
        return res.status(400).json({
          success: false,
          message: "Email id already exists",
        });
      }
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const user = new User({
        name,
        phone,
        email,
        password: hashedPassword,
      });
      await user.save();
      await sendEmail(req, user);
      if (user) {
        res.status(201).json({
          success: true,
          message: "User Registered Succsessfully and otp send to mail address",
          data: user,
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }
      const existingUser = await User.findOne({ email: email });
      if (!existingUser) {
        return res.status(400).json({
          success: false,
          message: "User Doesn't exist",
        });
      }
      const isMatched = await bcrypt.compare(password, existingUser.password);
      if (!isMatched) {
        return res.status(400).json({
          success: false,
          message: "Invalid Password",
        });
      }
      if (!existingUser.isVerified) {
        return res.status(400).json({
          success: false,
          message: "User not verifed , Verify your account then login again",
        });
      }
      const token = jwt.sign(
        {
          id: existingUser._id,
          name: existingUser.name,
          email: existingUser.email,
          role: existingUser.role,
        },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "30m" },
      );
      res.status(200).json({
        success: true,
        message: "Login Succsessfully",
        token: token,
        data: {
          id: existingUser._id,
          name: existingUser.name,
          email: existingUser.email,
          role: existingUser.role,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async verifyEmail(req, res) {
    try {
      const { email, otp } = req.body;
      if (!email || !otp) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }
      const existingUser = await User.findOne({ email: email });
      if (!existingUser) {
        return res.status(400).json({
          success: false,
          message: "User Doesn't exist",
        });
      }
      if (existingUser.isVerified) {
        return res.status(400).json({
          success: false,
          message: "User Already Verified",
        });
      }
      const emailVerify = await otpModel.findOne({
        userId: existingUser._id,
        otp,
      });
      if (!emailVerify) {
   
        return res.status(400).json({
          success: false,
          message: "Invalid OTP , please enter valid otp again !",
        });
      }
      const currentTime = new Date();
      const expireTime = new Date(
        emailVerify.createdAt.getTime() + 15 * 60 * 1000,
      );

      if (currentTime > expireTime) {
        await sendEmail(req, existingUser);
        return res.status(400).json({
          success: false,
          message: "OTp has been expired new otp send to your mail id",
        });
      }

      existingUser.isVerified = true;
      await existingUser.save();

      await otpModel.deleteMany({ userId: existingUser._id });

      res.status(200).json({
        success: true,
        message: "OTP verified",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  
}

module.exports = new AuthController();
