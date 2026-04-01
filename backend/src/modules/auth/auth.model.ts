import { pool } from "../../config/db";

export const findUserByEmail = async (email: string) => {
  const [rows]: any = await pool.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  return rows[0];
};

export const createAdminUser = async (data: any) => {
  const { name, email, password } = data;

  const [result]: any = await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, password, "admin"]
  );

  return result.insertId;
};