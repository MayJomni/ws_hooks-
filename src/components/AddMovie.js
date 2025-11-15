import React, { useState } from 'react';
import './AddMovie.css';

const AddMovie = ({ onAddMovie }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 5
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Le titre est requis';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'La description est requise';
    } else if (formData.description.length < 10) {
      newErrors.description = 'La description doit contenir au moins 10 caractères';
    }

    if (!formData.posterURL.trim()) {
      newErrors.posterURL = "L'URL de l'affiche est requise";
    } else if (!isValidUrl(formData.posterURL)) {
      newErrors.posterURL = "Veuillez entrer une URL valide";
    }

    if (formData.rating < 0 || formData.rating > 10) {
      newErrors.rating = 'La note doit être entre 0 et 10';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseInt(value) || 0 : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const newMovie = {
        ...formData,
        id: Date.now(), // Simple ID generation
        title: formData.title.trim(),
        description: formData.description.trim(),
        posterURL: formData.posterURL.trim()
      };

      onAddMovie(newMovie);
      resetForm();
      setIsFormOpen(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      posterURL: '',
      rating: 5
    });
    setErrors({});
  };

  const handleCancel = () => {
    resetForm();
    setIsFormOpen(false);
  };

  return (
    <div className="add-movie-container">
      {!isFormOpen ? (
        <button 
          className="add-movie-btn"
          onClick={() => setIsFormOpen(true)}
        >
          <i className="fas fa-plus"></i>
          Ajouter un film
        </button>
      ) : (
        <div className="add-movie-form-container">
          <h3 className="form-title">
            <i className="fas fa-film"></i>
            Ajouter un nouveau film
          </h3>
          
          <form onSubmit={handleSubmit} className="add-movie-form">
            <div className="form-group">
              <label htmlFor="title">Titre *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Entrez le titre du film..."
                className={errors.title ? 'error' : ''}
              />
              {errors.title && <span className="error-message">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Décrivez le film..."
                rows="4"
                className={errors.description ? 'error' : ''}
              />
              {errors.description && <span className="error-message">{errors.description}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="posterURL">URL de l'affiche *</label>
              <input
                type="url"
                id="posterURL"
                name="posterURL"
                value={formData.posterURL}
                onChange={handleInputChange}
                placeholder="https://example.com/poster.jpg"
                className={errors.posterURL ? 'error' : ''}
              />
              {errors.posterURL && <span className="error-message">{errors.posterURL}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="rating">Note (0-10) *</label>
              <input
                type="number"
                id="rating"
                name="rating"
                min="0"
                max="10"
                value={formData.rating}
                onChange={handleInputChange}
                className={errors.rating ? 'error' : ''}
              />
              {errors.rating && <span className="error-message">{errors.rating}</span>}
            </div>

            <div className="form-actions">
              <button type="button" onClick={handleCancel} className="cancel-btn">
                Annuler
              </button>
              <button type="submit" className="submit-btn">
                <i className="fas fa-save"></i>
                Ajouter le film
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AddMovie;