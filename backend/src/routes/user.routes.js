import { Router } from "express";
import { signup, login } from "../controllers/user.controller.js";

const router = Router();

// NO validators, NO auth, keep it super simple for now
router.post("/signup", signup);
router.post("/login", login);

export default router;
