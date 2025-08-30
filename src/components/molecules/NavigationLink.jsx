import React from 'react';

const NavigationLink = ({ label, isActive = false }) => (
  <a 
    href="#" 
    style={{ 
      color: isActive ? 'white' : '#ccc', 
      textDecoration: 'none', 
      fontSize: '14px',
      transition: 'color 0.3s ease',
      fontWeight: isActive ? 'bold' : 'normal'
    }}
    onMouseEnter={(e) => e.target.style.color = 'white'}
    onMouseLeave={(e) => e.target.style.color = isActive ? 'white' : '#ccc'}
  >
    {label}
  </a>
);

export default NavigationLink;