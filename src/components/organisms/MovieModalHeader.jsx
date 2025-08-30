import React from 'react';
import { X } from 'lucide-react';

const MovieModalHeader = ({ movie, onClose }) => (
  <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
    <img 
      src={movie.image} 
      alt={movie.title}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: '8px 8px 0 0'
      }}
    />
    <button
      onClick={onClose}
      style={{
        position: 'absolute',
        top: '15px',
        right: '15px',
        background: 'rgba(42, 42, 42, 0.8)',
        border: 'none',
        borderRadius: '50%',
        width: '36px',
        height: '36px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        color: 'white',
        transition: 'background-color 0.3s ease'
      }}
      onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(42, 42, 42, 1)'}
      onMouseLeave={(e) => e.target.style.backgroundColor = 'rgba(42, 42, 42, 0.8)'}
    >
      <X size={20} />
    </button>
  </div>
);

export default MovieModalHeader;