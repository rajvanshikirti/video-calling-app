import express from "express";
const Router = express.Router();
import { signup,login,logout, onboard } from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
Router.post("/signup", signup);
Router.post("/login", login);

Router.post("/logout",logout);
Router.post("/onboarding",protectRoute,onboard);
Router.get("/me", protectRoute, (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});

export default Router;
