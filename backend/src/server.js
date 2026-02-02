require('dotenv').config();
const express = require('express');
const cors = require('cors');
const movieRoutes = require('./routes/movies');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/movies', movieRoutes);

app.get('/', (req, res) => {
  res.json({ 
    message: 'Movie Explorer API is running',
    database: 'PostgreSQL'
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});