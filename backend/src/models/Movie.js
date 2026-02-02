const pool = require('../config/database');

class Movie {
  static async findAll() {
    const result = await pool.query(
      'SELECT * FROM movies ORDER BY created_at DESC'
    );
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query(
      'SELECT * FROM movies WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async create(movieData) {
    const { title, director, year, genre, rating, description } = movieData;
    const result = await pool.query(
      `INSERT INTO movies (title, director, year, genre, rating, description)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [title, director, year, genre, rating, description]
    );
    return result.rows[0];
  }

  static async update(id, movieData) {
    const { title, director, year, genre, rating, description } = movieData;
    const result = await pool.query(
      `UPDATE movies 
       SET title = COALESCE($1, title),
           director = COALESCE($2, director),
           year = COALESCE($3, year),
           genre = COALESCE($4, genre),
           rating = COALESCE($5, rating),
           description = COALESCE($6, description),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $7
       RETURNING *`,
      [title, director, year, genre, rating, description, id]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query(
      'DELETE FROM movies WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }
}

module.exports = Movie;