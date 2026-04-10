import * as userModel from "./user.model";
import { hashPassword } from "../../utils/hash";

export const createAdminService = async (data: any) => {
  const hashedPassword = await hashPassword(data.password);

  return await userModel.createUser({
    ...data,
    password: hashedPassword,
    role: "admin",
  });
};

export const getAdminsService = async () => {
  return await userModel.getAllUsers();
};

export const toggleAdminService = async (id: number) => {
  await userModel.toggleUserStatus(id);
};

export const deleteAdminService = async (id: number) => {
  await userModel.deleteUser(id);
};

export const updateUserService = async (id: number, data: any) => {
  await userModel.updateUser(id, data);
};

export const getUserById = async (id: number) => {
  return await userModel.getUserById(id);
};