import React from 'react';
import MovieRow from '../organisms/MovieRow';

const MovieRows = ({ categories, onMovieClick }) => (
  <main style={{ paddingTop: '40px', paddingBottom: '40px' }}>
    <MovieRow 
      title="Trending Now" 
      movies={categories.trending} 
      onMovieClick={onMovieClick} 
    />
    <MovieRow 
      title="Popular on Netflix" 
      movies={categories.popular} 
      onMovieClick={onMovieClick} 
    />
    <MovieRow 
      title="New Releases" 
      movies={categories.newReleases} 
      onMovieClick={onMovieClick} 
    />
  </main>
);

export default MovieRows;