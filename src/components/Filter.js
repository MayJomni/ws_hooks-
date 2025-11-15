import React from 'react';
import './Filter.css';

const Filter = ({ filters, onFilterChange }) => {
  const handleTitleChange = (e) => {
    onFilterChange({
      ...filters,
      title: e.target.value
    });
  };

  const handleRatingChange = (e) => {
    onFilterChange({
      ...filters,
      rating: e.target.value ? parseInt(e.target.value) : ''
    });
  };

  const clearFilters = () => {
    onFilterChange({
      title: '',
      rating: ''
    });
  };

  const hasActiveFilters = filters.title || filters.rating;

  return (
    <div className="filter-container">
      <h3 className="filter-title">
        <i className="fas fa-filter"></i>
        Filtres
      </h3>
      
      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="title-filter">
            <i className="fas fa-search"></i>
            Titre
          </label>
          <input
            id="title-filter"
            type="text"
            placeholder="Rechercher par titre..."
            value={filters.title}
            onChange={handleTitleChange}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="rating-filter">
            <i className="fas fa-star"></i>
            Note minimale
          </label>
          <select
            id="rating-filter"
            value={filters.rating}
            onChange={handleRatingChange}
            className="filter-select"
          >
            <option value="">Toutes les notes</option>
            <option value="6">6/10 et plus</option>
            <option value="7">7/10 et plus</option>
            <option value="8">8/10 et plus</option>
            <option value="9">9/10 et plus</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button 
            className="clear-filters-btn"
            onClick={clearFilters}
          >
            <i className="fas fa-times"></i>
            Effacer les filtres
          </button>
        )}
      </div>
    </div>
  );
};

export default Filter;