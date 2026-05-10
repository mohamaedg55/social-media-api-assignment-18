import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
import dbConnection from "./database/dbConnection";
import authRouter from "./modules/auth/auth.routes";
import { authMiddleware } from "./middleware/auth.middleware";
import { authorization } from "./middleware/authorization.middleware";

// NEW: Load environment variables
dotenv.config();

// NEW: Connect to MongoDB
dbConnection();

// NEW: Create express application
const app: Application = express();

// NEW: Middleware
app.use(cors());
app.use(express.json());

// NEW: Test Route
app.get("/", (req, res) => {
  res.send("Social Media App Running...");
});

// NEW: Auth Routes
app.use("/auth", authRouter);

export default app;


// NEW: Protected Route
app.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected Data Accessed",
    user: (req as any).user,
  });
});


// NEW: Admin Only Route
app.get(
  "/admin",
  authMiddleware,
  authorization("admin"),
  (req, res) => {
    res.json({
      message: "Welcome Admin ",
    });
  }
);