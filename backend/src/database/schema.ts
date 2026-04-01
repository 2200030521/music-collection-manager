export const createDatabaseQuery = (dbName: string) =>
  `CREATE DATABASE IF NOT EXISTS ${dbName}`;

export const useDatabaseQuery = (dbName: string) =>
  `USE ${dbName}`;

export const createUsersTable = `
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role ENUM('superadmin','admin'),
  isActive BOOLEAN DEFAULT FALSE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
`;

export const createTracksTable = `
CREATE TABLE IF NOT EXISTS tracks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255),
  artist VARCHAR(255),
  album VARCHAR(255),
  genre VARCHAR(100),
  duration VARCHAR(10),
  releaseYear INT,
  isFavourite BOOLEAN DEFAULT FALSE,
  addedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  createdBy INT,
  FOREIGN KEY (createdBy) REFERENCES users(id)
)
`;