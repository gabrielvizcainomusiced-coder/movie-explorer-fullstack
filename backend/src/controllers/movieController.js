const Movie = require('../models/Movie');

exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.findAll();
    res.json(movies);
  } catch (error) {
    console.error('Error getting movies:', error);
    res.status(500).json({ message: 'Error retrieving movies' });
  }
};

exports.getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(movie);
  } catch (error) {
    console.error('Error getting movie:', error);
    res.status(500).json({ message: 'Error retrieving movie' });
  }
};

exports.createMovie = async (req, res) => {
  try {
    const { title, director, year, genre, rating, description } = req.body;
    
    // Basic validation
    if (!title || !director || !year || !genre) {
      return res.status(400).json({ 
        message: 'Title, director, year, and genre are required' 
      });
    }

    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (error) {
    console.error('Error creating movie:', error);
    res.status(400).json({ message: 'Error creating movie' });
  }
};

exports.updateMovie = async (req, res) => {
  try {
    const movie = await Movie.update(req.params.id, req.body);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(movie);
  } catch (error) {
    console.error('Error updating movie:', error);
    res.status(400).json({ message: 'Error updating movie' });
  }
};

exports.deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.delete(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json({ message: 'Movie deleted successfully', movie });
  } catch (error) {
    console.error('Error deleting movie:', error);
    res.status(500).json({ message: 'Error deleting movie' });
  }
};