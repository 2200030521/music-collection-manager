import { pool } from "../../config/db";

export const createTrack = async (data: any, userId: number) => {
  const { title, artist, album, genre, duration, releaseYear } = data;

  const [result]: any = await pool.query(
    `INSERT INTO tracks 
    (title, artist, album, genre, duration, releaseYear, createdBy)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [title, artist, album, genre, duration, releaseYear, userId]
  );

  return result.insertId;
};

export const getTracks = async (filters: any) => {
  let query = "SELECT * FROM tracks WHERE 1=1";
  const values: any[] = [];

  if (filters.genre) {
    query += " AND genre = ?";
    values.push(filters.genre);
  }

  if (filters.artist) {
    query += " AND artist = ?";
    values.push(filters.artist);
  }

  if (filters.favourite) {
    query += " AND isFavourite = ?";
    values.push(filters.favourite === "true");
  }

  const [rows] = await pool.query(query, values);
  return rows;
};

export const getTrackById = async (id: number) => {
  const [rows]: any = await pool.query(
    "SELECT * FROM tracks WHERE id = ?",
    [id]
  );

  return rows[0];
};

export const updateTrack = async (id: number, data: any) => {
  const { title, artist, album, genre, duration, releaseYear } = data;

  await pool.query(
    `UPDATE tracks SET 
      title=?, artist=?, album=?, genre=?, duration=?, releaseYear=?
     WHERE id=?`,
    [title, artist, album, genre, duration, releaseYear, id]
  );
};


export const deleteTrack = async (id: number) => {
  await pool.query("DELETE FROM tracks WHERE id = ?", [id]);
};

export const toggleFavourite = async (id: number) => {
  await pool.query(
    "UPDATE tracks SET isFavourite = NOT isFavourite WHERE id = ?",
    [id]
  );
};