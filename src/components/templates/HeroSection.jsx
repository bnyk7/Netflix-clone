import React from 'react';
import HeroActions from '../organisms/HeroActions';

const HeroSection = ({ movie }) => (
  <section style={{
    height: '80vh',
    backgroundImage: `linear-gradient(77deg, rgba(0, 0, 0, 0.6) 0%, transparent 85%), url(${movie.backdrop})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    alignItems: 'center',
    paddingLeft: '60px',
    paddingTop: '100px'
  }}>
    <div style={{ maxWidth: '500px' }}>
      <h2 style={{ 
        fontSize: '3rem', 
        fontWeight: 'bold', 
        marginBottom: '16px',
        textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
        color: 'white'
      }}>
        {movie.title}
      </h2>
      <p style={{ 
        fontSize: '18px', 
        lineHeight: 1.4, 
        marginBottom: '24px',
        textShadow: '1px 1px 2px rgba(0, 0, 0, 0.7)',
        color: 'white'
      }}>
        {movie.description}
      </p>
      <HeroActions />
    </div>
  </section>
);

export default HeroSection;