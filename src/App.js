import React, { useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovie from './components/AddMovie';
import './styles/App.css';

// Films initiaux par défaut
const initialMovies = [
  {
    id: 1,
    title: "Inception",
    description: "Dom Cobb est un voleur expérimenté, le meilleur dans l'art dangereux de l'extraction : sa spécialité est de s'approprier les secrets les plus précieux d'un individu, enfouis au plus profond de son subconscient, pendant qu'il rêve.",
    posterURL: "https://via.placeholder.com/300x450/3498db/ffffff?text=Inception",
    rating: 9
  },
  {
    id: 2,
    title: "The Dark Knight",
    description: "Batman est plus que jamais déterminé à éradiquer le crime organisé qui sème la terreur en ville. Avec l'appui du lieutenant de police Jim Gordon et du procureur de district Harvey Dent, Batman entreprend de démanteler les dernières organisations criminelles qui infestent les rues.",
    posterURL: "https://via.placeholder.com/300x450/2c3e50/ffffff?text=The+Dark+Knight",
    rating: 10
  },
  {
    id: 3,
    title: "Pulp Fiction",
    description: "L'odyssée sanglante et burlesque de petits malfrats dans la jungle de Hollywood à travers trois histoires qui s'entremêlent.",
    posterURL: "https://via.placeholder.com/300x450/e74c3c/ffffff?text=Pulp+Fiction",
    rating: 9
  },
  {
    id: 4,
    title: "Forrest Gump",
    description: "Quelques décennies d'histoire américaine, des années 1940 à la fin du XXème siècle, à travers le regard et l'étrange odyssée d'un homme simple et pur, Forrest Gump.",
    posterURL: "https://via.placeholder.com/300x450/27ae60/ffffff?text=Forrest+Gump",
    rating: 8
  }
];

function App() {
  const [movies, setMovies] = useLocalStorage('movies', initialMovies);
  const [filters, setFilters] = useLocalStorage('movieFilters', {
    title: '',
    rating: ''
  });

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesTitle = movie.title.toLowerCase().includes(filters.title.toLowerCase());
      const matchesRating = filters.rating ? movie.rating >= parseInt(filters.rating) : true;
      
      return matchesTitle && matchesRating;
    });
  }, [movies, filters]);

  const addMovie = (newMovie) => {
    setMovies(prevMovies => [...prevMovies, newMovie]);
  };

  const deleteMovie = (movieId) => {
    setMovies(prevMovies => prevMovies.filter(movie => movie.id !== movieId));
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">
            <i className="fas fa-film"></i>
            Movie Collection
          </h1>
          <p className="app-subtitle">
            Gérez et découvrez votre collection de films préférés
          </p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <AddMovie onAddMovie={addMovie} />
          
          <Filter 
            filters={filters} 
            onFilterChange={setFilters} 
          />
          
          <div className="movies-stats">
            <p>
              {filteredMovies.length} film{filteredMovies.length > 1 ? 's' : ''} 
              {filters.title || filters.rating ? ' correspondant aux filtres' : ' dans la collection'}
            </p>
          </div>
          
          <MovieList 
            movies={filteredMovies} 
            onDeleteMovie={deleteMovie}
          />
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>&copy; 2024 Movie App - Créé avec React</p>
        </div>
      </footer>
    </div>
  );
}

export default App;