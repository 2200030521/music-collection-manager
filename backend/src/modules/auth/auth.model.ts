import { pool } from "../../config/db";

export const findUserByEmail = async (email: string) => {
  const [rows]: any = await pool.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  return rows[0];
};