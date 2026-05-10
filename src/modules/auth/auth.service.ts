import bcrypt from "bcryptjs";
import User from "../../models/user.model";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { sendEmail } from "../../utils/sendEmail";
import redisClient from "../../config/redis";


// NEW: Signup Service (clean version)
export const signupService = async (
  userName: string,
  email: string,
  password: string
) => {
  // check if user exists
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // create user
  const user = await User.create({
    userName,
    email,
    password: hashedPassword,
  });

  return {
    id: user._id,
    userName: user.userName,
    email: user.email,
  };
};
// NEW: Login Service


export const loginService = async (
  email: string,
  password: string
) => {
  // check user exists
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  // check password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  // generate token
  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "1d",
    }
  );

  return {
    message: "Login successful",
    token,
  };
};


// ...............................



// NEW: store codes temporarily (simple version)
const emailCodes = new Map<string, string>();

// NEW: Send Confirm Email
export const sendConfirmEmailService = async (email: string) => {
  const code = crypto.randomInt(100000, 999999).toString();

  emailCodes.set(email, code);

  await sendEmail(
    email,
    "Confirm Your Email",
    `Your confirmation code is: ${code}`
  );

  return "Confirmation email sent";
};

// NEW: Verify Email
export const confirmEmailService = async (email: string, code: string) => {
  const savedCode = emailCodes.get(email);

  if (!savedCode || savedCode !== code) {
    throw new Error("Invalid or expired code");
  }

  await User.updateOne({ email }, { confirmed: true });

  emailCodes.delete(email);

  return "Email confirmed successfully";
};

// .................


// NEW: Forget Password
export const forgetPasswordService = async (email: string) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  const code = Math.floor(100000 + Math.random() * 900000).toString();

  // store in Redis for 5 min
  await redisClient.setEx(`reset:${email}`, 300, code);

  return {
    message: "Reset code generated",
    code, // (for testing only - normally sent via email)
  };
};