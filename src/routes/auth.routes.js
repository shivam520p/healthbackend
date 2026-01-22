import { Router } from "express";
import { registerUser, userLoginWithEmail } from "../controllers/user.controller.js";

export const authRoutes = Router();

authRoutes.post("/register", registerUser);
authRoutes.post("/login-with-email", userLoginWithEmail);

