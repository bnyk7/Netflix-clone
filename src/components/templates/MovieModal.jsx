import React from 'react';
import MovieModalHeader from '../organisms/MovieModalHeader';
import MovieModalContent from '../organisms/MovieModalContent';

const MovieModal = ({ movie, onClose }) => (
  <div 
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}
    onClick={onClose}
  >
    <div 
      style={{
        backgroundColor: '#181818',
        borderRadius: '8px',
        width: '100%',
        maxWidth: '850px',
        maxHeight: '90vh',
        overflow: 'auto',
        position: 'relative',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <MovieModalHeader movie={movie} onClose={onClose} />
      <MovieModalContent movie={movie} />
    </div>
  </div>
);

export default MovieModal;