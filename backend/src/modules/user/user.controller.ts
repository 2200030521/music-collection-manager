import { Request, Response, NextFunction } from "express";
import * as userService from "./user.service";


export const createAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = await userService.createAdminService(req.body);

    res.status(201).json({
      success: true,
      message: "Admin created",
      id,
    });
  } catch (error) {
    next(error);
  }
};


export const getAdmins = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await userService.getAdminsService();

    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};


export const toggleAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await userService.toggleAdminService(Number(req.params.id));

    res.json({
      success: true,
      message: "Admin status updated",
    });
  } catch (error) {
    next(error);
  }
};


export const deleteAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await userService.deleteAdminService(Number(req.params.id));

    res.json({
      success: true,
      message: "Admin deleted",
    });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req: any, res: any, next: any) => {
  try {
    const { id } = req.params;

    await userService.updateUserService(Number(id), req.body);

    res.json({
      success: true,
      message: "User updated successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req:any, res:any) => {
  try {
    const id = Number(req.params.id);

    const user = await userService.getUserById(id);

    res.json({ data: user });
  } catch (err) {
    res.status(500).json({ message: "Error fetching user" });
  }
};