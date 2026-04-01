import { pool } from "../config/db";
import { hashPassword } from "../utils/hash";

export const seedSuperAdmin = async () => {
  const email = "admin@gmail.com";

  const [rows]: any = await pool.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  if (rows.length === 0) {
    const hashed = await hashPassword("admin");

    await pool.query(
      "INSERT INTO users (name, email, password, role,isActive) VALUES (?, ?, ?, ?)",
      ["Super Admin", email, hashed, "superadmin",true]
    );

    console.log("SuperAdmin created");
  } else {
    console.log("SuperAdmin already exists");
  }
};