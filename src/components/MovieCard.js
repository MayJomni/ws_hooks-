import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie, onDelete }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating / 2);
    const halfStar = rating % 2 >= 1;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<i key={i} className="fas fa-star"></i>);
      } else if (i === fullStars && halfStar) {
        stars.push(<i key={i} className="fas fa-star-half-alt"></i>);
      } else {
        stars.push(<i key={i} className="far fa-star"></i>);
      }
    }
    return stars;
  };

  return (
    <div className="movie-card">
      <div className="movie-card-header">
        <img src={movie.posterURL} alt={movie.title} className="movie-poster" />
        <button 
          className="delete-btn"
          onClick={() => onDelete(movie.id)}
          aria-label="Supprimer le film"
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
      
      <div className="movie-card-body">
        <h3 className="movie-title">{movie.title}</h3>
        
        <div className="movie-rating">
          <div className="stars">
            {renderStars(movie.rating)}
          </div>
          <span className="rating-value">{movie.rating}/10</span>
        </div>
        
        <p className="movie-description">
          {movie.description.length > 150 
            ? `${movie.description.substring(0, 150)}...` 
            : movie.description
          }
        </p>
      </div>
    </div>
  );
};

export default MovieCard;