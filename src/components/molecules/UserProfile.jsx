import React from 'react';
import { User, ChevronDown } from 'lucide-react';

const UserProfile = ({ user }) => (
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    gap: '8px', 
    cursor: 'pointer',
    padding: '4px 8px',
    borderRadius: '4px',
    transition: 'background-color 0.3s ease'
  }}
  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
  >
    <User size={24} style={{ 
      backgroundColor: '#E50914', 
      padding: '4px', 
      borderRadius: '4px' 
    }} />
    <ChevronDown size={16} />
  </div>
);

export default UserProfile;