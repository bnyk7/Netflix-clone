import React, { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import Logo from '../atoms/Logo';
import Navigation from '../organisms/Navigation';
import SearchBar from '../molecules/SearchBar';
import UserProfile from '../molecules/UserProfile';

const Header = ({ searchQuery, onSearchChange, currentUser }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      background: isScrolled 
        ? 'rgba(20, 20, 20, 0.9)' 
        : 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 100%)',
      padding: '20px 60px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 100,
      transition: 'all 0.4s ease',
      backdropFilter: isScrolled ? 'blur(10px)' : 'none'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
        <Logo />
        <Navigation />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <SearchBar value={searchQuery} onChange={onSearchChange} />
        <Bell size={20} style={{ cursor: 'pointer', transition: 'color 0.3s ease' }} />
        <UserProfile user={currentUser} />
      </div>
    </header>
  );
};

export default Header;