import { registerService } from "./auth.service";
import { Request, Response, NextFunction } from "express";
import { loginService } from "./auth.service";

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      });
    }

    const data = await loginService(email, password);

    res.status(200).json({
      success: true,
      message: "Login successful",data,
    });
  } catch (error) {
    next(error);
  }
};


export const register = async (req: any, res: any, next: any)=>{
  try {
    const id = await registerService(req.body);

    res.status(201).json({
      message: "Admin registered successfully",id,
    });
  } catch (error) {
    next(error);
  }
};

export const logout= (req:any,res:any)=>{
  res.json({
    messgae:"Logged out successfully!!!",
  });
};