import { createAdminUser } from "./auth.model";
import { hashPassword } from "../../utils/hash";
import { findUserByEmail } from "./auth.model";
import { comparePassword } from "../../utils/hash";
import { generateToken } from "../../utils/jwt";

export const loginService = async (email: string, password: string) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error("User not found");
  }

  if (!user.isActive) {
    throw new Error("User is deactivated");
  }

  const isMatch = await comparePassword(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const token = generateToken({
    id: user.id,
    role: user.role,
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};


export const registerService = async (data: any) => {
  const { email, password } = data;

  const existing = await findUserByEmail(email);

  if (existing) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hashPassword(password);

  const id = await createAdminUser({
    ...data,
    password: hashedPassword,
  });

  return { id };
};