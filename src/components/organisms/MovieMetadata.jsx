import React from 'react';

const MovieMetadata = ({ movie }) => (
  <div style={{ marginBottom: '20px' }}>
    <p style={{ 
      color: '#46d369', 
      fontSize: '16px', 
      fontWeight: 'bold', 
      margin: '0 0 8px 0' 
    }}>
      New Episode Available
    </p>
    
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '12px', 
      marginBottom: '20px' 
    }}>
      <span style={{ color: '#46d369', fontSize: '14px', fontWeight: 'bold' }}>
        98% Match
      </span>
      <span style={{ 
        border: '1px solid #808080', 
        color: '#808080', 
        fontSize: '12px', 
        padding: '2px 4px',
        fontWeight: 'bold'
      }}>
        HD
      </span>
      <span style={{ color: 'white', fontSize: '14px' }}>
        {movie.genre}
      </span>
    </div>
  </div>
);

export default MovieMetadata;