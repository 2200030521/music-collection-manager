import { pool } from "../../config/db";


export const createUser = async (data: any) => {
  const { name, email, password, role } = data;

  const [result]: any = await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, password, role]
  );

  return result.insertId;
};

export const getAllUsers = async () => {
  const [rows] = await pool.query(
    "SELECT id, name, email, role, isActive FROM users WHERE role='admin'"
  );

  return rows;
};

export const toggleUserStatus = async (id: number) => {
  await pool.query(
    "UPDATE users SET isActive = NOT isActive WHERE id = ?",
    [id]
  );
};

export const deleteUser = async (id: number) => {
  await pool.query("DELETE FROM users WHERE id = ?", [id]);
};

export const updateUser = async (id: number, data: any) => {
  const { name, email } = data;

  await pool.query(
    `UPDATE users SET name=?, email=? WHERE id=?`,
    [name, email, id]
  );
};

export const getUserById = async (id: number) => {
  const [rows]: any = await pool.query(
    "SELECT id, name, email FROM users WHERE id = ?",
    [id]
  );

  return rows[0];
};