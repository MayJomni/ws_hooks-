import React from 'react';
import MovieCard from './MovieCard';
import './MovieList.css';

const MovieList = ({ movies, onDeleteMovie }) => {
  if (movies.length === 0) {
    return (
      <div className="no-movies">
        <i className="fas fa-film"></i>
        <h3>Aucun film trouvé</h3>
        <p>Essayez de modifier vos filtres ou ajoutez un nouveau film !</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      <div className="movie-grid">
        {movies.map(movie => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            onDelete={onDeleteMovie}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieList;