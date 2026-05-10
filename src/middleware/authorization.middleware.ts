import { Request, Response, NextFunction } from "express";

// NEW: Authorization Middleware
export const authorization = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    // check role
    if (!roles.includes(user.role)) {
      return res.status(403).json({
        message: "Forbidden - You don't have permission",
      });
    }

    next();
  };
};