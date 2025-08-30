import React, { useState } from 'react';
import Header from './components/templates/Header';
import HeroSection from './components/templates/HeroSection';
import MovieRows from './components/templates/MovieRows';
import Footer from './components/templates/Footer';
import MovieModal from './components/templates/MovieModal';
import { useKeyboardEvents } from './hooks/useKeyboardEvents';
import { mockData } from './data/mockData';

const NetflixClone = () => {
  // State Management
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentUser] = useState('John Doe');

  // Event Handlers
  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleModalClose = () => {
    setSelectedMovie(null);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  // Keyboard Events
  useKeyboardEvents({
    Escape: handleModalClose
  });

  // Render
  return (
    <div style={{ 
      backgroundColor: '#141414', 
      minHeight: '100vh', 
      color: 'white', 
      fontFamily: 'Arial, sans-serif' 
    }}>
      <Header 
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        currentUser={currentUser}
      />
      
      <HeroSection movie={mockData.featuredMovie} />
      
      <MovieRows 
        categories={mockData.movieCategories}
        onMovieClick={handleMovieClick}
      />
      
      <Footer />

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleModalClose} />
      )}
    </div>
  );
};

export default NetflixClone;
