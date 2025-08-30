import React from 'react';
import { Search } from 'lucide-react';
import Input from '../atoms/Input';

const SearchBar = ({ value, onChange }) => (
  <Input
    placeholder="Search titles, people, genres"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    icon={<Search size={20} />}
    style={{ width: '250px' }}
  />
);

export default SearchBar;