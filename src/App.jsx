import React, { useState } from 'react';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovie from './components/AddMovie';

const INITIAL_MOVIES = [
  {
    title: "Interstellar",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    posterURL: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: 8.6
  },
  {
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    posterURL: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    rating: 9.0
  },
  {
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    posterURL: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    rating: 8.8
  }
];

function App() {
  const [movies, setMovies] = useState(INITIAL_MOVIES);
  const [filterTitle, setFilterTitle] = useState('');
  const [filterRating, setFilterRating] = useState(0);

  const handleAddMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter(movie => {
    return (
      movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      movie.rating >= filterRating
    );
  });

  return (
    <div className="app-container">
      <header className="header">
        <h1>FilmVault</h1>
        <p>Curate and discover your favorite cinematic experiences</p>
      </header>

      <main>
        <section>
          <Filter 
            filterTitle={filterTitle}
            setFilterTitle={setFilterTitle}
            filterRating={filterRating}
            setFilterRating={setFilterRating}
          />
        </section>

        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Add to Collection</h2>
          <AddMovie onAddMovie={handleAddMovie} />
        </section>

        <section>
          <h2 style={{ marginBottom: '1.5rem' }}>Your Movies</h2>
          <MovieList movies={filteredMovies} />
        </section>
      </main>
    </div>
  );
}

export default App;
