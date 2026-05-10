import { Request, Response } from "express";
import { signupService } from "./auth.service";
import { loginService } from "./auth.service";
import {
  sendConfirmEmailService,
  confirmEmailService,
} from "./auth.service";
import {
  forgetPasswordService,
  resetPasswordService,
} from "./auth.service";


// NEW: Signup Controller
export const signup = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // NEW: Get data from body
    const { userName, email, password } = req.body;

    // NEW: Create user
    const user = await signupService(userName, email, password);

    // NEW: Success response
    res.status(201).json({
      message: "User created successfully",
      user,
    });
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};



// NEW: Login Controller
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    const result = await loginService(email, password);

    res.status(200).json(result);
  } catch (error: any) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// ........................


// NEW: Send Email Controller
export const sendConfirmEmail = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    const result = await sendConfirmEmailService(email);

    res.json({ message: result });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// NEW: Confirm Email Controller
export const confirmEmail = async (req: Request, res: Response) => {
  try {
    const { email, code } = req.body;

    const result = await confirmEmailService(email, code);

    res.json({ message: result });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// .....................................................

// NEW: Forget Password Controller
export const forgetPassword = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    const result = await forgetPasswordService(email);

    res.json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// NEW: Reset Password Controller
export const resetPassword = async (req: Request, res: Response) => {
  try {
    const { email, code, newPassword } = req.body;

    const result = await resetPasswordService(email, code, newPassword);

    res.json({ message: result });
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

// NEW: Logout Controller
export const logout = async (req: Request, res: Response) => {
  try {
    res.json({
      message: "Logged out successfully",
    });
  } catch (err: any) {
    res.status(400).json({
      message: err.message,
    });
  }
};