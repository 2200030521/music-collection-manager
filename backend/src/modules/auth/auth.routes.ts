import express from "express";
import { login } from "./auth.controller";
import { register } from "./auth.controller";


const router = express.Router();

router.post("/login", login);
router.post("/register",register);

export default router;