import React from 'react';

const MovieThumbnail = ({ movie, onClick }) => (
  <div
    onClick={() => onClick(movie)}
    style={{
      minWidth: '200px',
      height: '300px',
      backgroundImage: `url(${movie.image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      borderRadius: '4px',
      cursor: 'pointer',
      transition: 'transform 0.3s ease',
      position: 'relative',
      overflow: 'hidden'
    }}
    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
  >
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
      padding: '20px 12px 12px',
      color: 'white'
    }}>
      <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '4px' }}>
        {movie.title}
      </div>
      <div style={{ fontSize: '12px', color: '#ccc' }}>
        {movie.genre}
      </div>
    </div>
  </div>
);

export default MovieThumbnail;