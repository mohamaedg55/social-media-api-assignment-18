import { Router } from "express";
import { signup, login } from "./auth.controller";
import {
  sendConfirmEmail,
  confirmEmail,
} from "./auth.controller";
import {
  forgetPassword,
  resetPassword,
} from "./auth.controller";
import { logout } from "./auth.controller";


const authRouter: Router = Router();

// NEW: Signup route
authRouter.post("/signup", signup);

// NEW: Login route
authRouter.post("/login", login);

export default authRouter;
// ..........
// NEW: routes
authRouter.post("/send-confirm-email", sendConfirmEmail);
authRouter.post("/confirm-email", confirmEmail);




// NEW routes
authRouter.post("/forget-password", forgetPassword);
authRouter.post("/reset-password", resetPassword);



// NEW route
authRouter.post("/logout", logout);