import type { Request, Response, NextFunction } from "express";
import type { DatabaseUser } from "../models/userModel";

export const forwardAuthenticated = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (!req.isAuthenticated()) {
    return next();
  }
  res.redirect("/dashboard");
};

export const ensureAuthenticated = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect("/auth/login");
};

export const isAdmin = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const user = req.user as DatabaseUser | undefined;

  if (!user) {
    res.redirect("/auth/login");
    return;
  }

  if (user.role !== "admin") {
    res.status(403).send("Admins only");
    return;
  }

  next();
};
