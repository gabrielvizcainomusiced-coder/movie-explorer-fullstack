import React from 'react';
import { getImageUrl } from '../services/movieAPI';

function MovieCard({ movie, onClick }) {
  const rating = movie.rating ? Number(movie.rating) : 0;
  
  return (
    <div className="movie-card" onClick={() => onClick(movie)}>
      <img 
        src={getImageUrl(movie.title)} 
        alt={movie.title}
        className="movie-poster"
      />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-meta">
          <span className="rating">⭐ {rating > 0 ? rating.toFixed(1) : 'N/A'}</span>
          <span className="year">{movie.year || 'N/A'}</span>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;