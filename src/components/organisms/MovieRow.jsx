import React from 'react';
import MovieThumbnail from '../molecules/MovieThumbnail';

const MovieRow = ({ title, movies, onMovieClick }) => (
  <div style={{ marginBottom: '40px' }}>
    <h3 style={{ 
      color: 'white', 
      fontSize: '20px', 
      marginBottom: '16px', 
      paddingLeft: '60px',
      fontWeight: 'bold'
    }}>
      {title}
    </h3>
    <div style={{ 
      display: 'flex', 
      gap: '8px', 
      overflowX: 'auto', 
      paddingLeft: '60px',
      paddingRight: '60px',
      paddingBottom: '10px',
      scrollbarWidth: 'thin'
    }}>
      {movies.map((movie) => (
        <MovieThumbnail key={movie.id} movie={movie} onClick={onMovieClick} />
      ))}
    </div>
  </div>
);

export default MovieRow;