const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function getAllMovies() {
  try {
    const response = await fetch(`${API_BASE_URL}/movies`);
    if (!response.ok) throw new Error('Failed to fetch movies');
    return await response.json();
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
}

export async function getMovieById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/movies/${id}`);
    if (!response.ok) throw new Error('Failed to fetch movie');
    return await response.json();
  } catch (error) {
    console.error('Error fetching movie:', error);
    return null;
  }
}

export async function createMovie(movieData) {
  try {
    const response = await fetch(`${API_BASE_URL}/movies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(movieData),
    });
    if (!response.ok) throw new Error('Failed to create movie');
    return await response.json();
  } catch (error) {
    console.error('Error creating movie:', error);
    throw error;
  }
}

export async function updateMovie(id, movieData) {
  try {
    const response = await fetch(`${API_BASE_URL}/movies/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(movieData),
    });
    if (!response.ok) throw new Error('Failed to update movie');
    return await response.json();
  } catch (error) {
    console.error('Error updating movie:', error);
    throw error;
  }
}

export async function deleteMovie(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/movies/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete movie');
    return await response.json();
  } catch (error) {
    console.error('Error deleting movie:', error);
    throw error;
  }
}

export async function searchMovies(query) {
  const movies = await getAllMovies();
  return movies.filter(movie => 
    movie.title.toLowerCase().includes(query.toLowerCase()) ||
    movie.director.toLowerCase().includes(query.toLowerCase())
  );
}

export async function getPopularMovies() {
  const movies = await getAllMovies();
  return movies.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
}

export async function discoverMoviesByGenre(genre) {
  const movies = await getAllMovies();
  return movies.filter(movie => 
    movie.genre.toLowerCase() === genre.toLowerCase()
  );
}

export async function getGenres() {
  const movies = await getAllMovies();
  const genres = [...new Set(movies.map(m => m.genre))];
  return genres.map((name, id) => ({ id, name }));
}

export function getImageUrl(title) {
  // Use placehold.co which is more reliable
  return `https://placehold.co/500x750/1a1a1a/white?text=${encodeURIComponent(title || 'Movie')}`;
}