import mysql from "mysql2/promise";
import { env } from "../config/env";
import {
  createDatabaseQuery,
  useDatabaseQuery,
  createUsersTable,
  createTracksTable,
} from "./schema";

export const initializeDatabase = async () => {
 
  const connection = await mysql.createConnection({
    host: env.DB_HOST,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
  });

  await connection.query(createDatabaseQuery(env.DB_NAME));
  console.log("Database ensured");

  await connection.query(useDatabaseQuery(env.DB_NAME));


  await connection.query(createUsersTable);
  await connection.query(createTracksTable);

  console.log("Tables ensured");

  await connection.end();
};