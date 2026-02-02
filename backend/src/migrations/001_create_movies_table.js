require('dotenv').config();
const pool = require('../config/database');

const createMoviesTable = async () => {
  const client = await pool.connect();
  
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS movies (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        director VARCHAR(255) NOT NULL,
        year INTEGER NOT NULL CHECK (year >= 1888 AND year <= ${new Date().getFullYear() + 5}),
        genre VARCHAR(100) NOT NULL,
        rating DECIMAL(3,1) CHECK (rating >= 0 AND rating <= 10),
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    
    console.log('Movies table created successfully');
  } catch (error) {
    console.error('Error creating movies table:', error);
    throw error;
  } finally {
    client.release();
  }
};

// Run migration if called directly
if (require.main === module) {
  createMoviesTable()
    .then(() => {
      console.log('Migration completed');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Migration failed:', err);
      process.exit(1);
    });
}

module.exports = createMoviesTable;