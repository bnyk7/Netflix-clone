import React from 'react';
import NavigationLink from '../molecules/NavigationLink';
import { mockData } from '../../data/mockData';

const Navigation = ({ activeLink = 'Home' }) => (
  <nav style={{ display: 'flex', gap: '20px' }}>
    {mockData.navigationLinks.map((item) => (
      <NavigationLink key={item} label={item} isActive={item === activeLink} />
    ))}
  </nav>
);

export default Navigation;