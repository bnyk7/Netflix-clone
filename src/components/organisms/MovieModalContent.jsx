import React from 'react';
import { Play, Plus } from 'lucide-react';
import Button from '../atoms/Button';
import MovieMetadata from './MovieMetadata';
import MovieDescription from './MovieDescription';

const MovieModalContent = ({ movie }) => (
  <div style={{ padding: '40px' }}>
    <h2 style={{ 
      color: 'white', 
      fontSize: '2rem', 
      marginBottom: '16px', 
      margin: '0 0 16px 0' 
    }}>
      {movie.title}
    </h2>
    
    <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
      <Button variant="primary" icon={<Play size={20} fill="black" />}>
        Play
      </Button>
      <Button variant="icon" size="icon">
        <Plus size={20} />
      </Button>
    </div>
    
    <MovieMetadata movie={movie} />
    <MovieDescription />
  </div>
);

export default MovieModalContent;