import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch, isLoading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() && !isLoading) {
      onSearch(city.trim());
      setCity('');
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      style={{ display: 'flex', gap: '1rem', width: '100%', maxWidth: '600px', margin: '0 auto 2rem auto' }}
      className="animate-fade-in"
    >
      <input
        type="text"
        className="glass-input"
        placeholder="Search for a city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        disabled={isLoading}
        style={{ flex: 1 }}
      />
      <button 
        type="submit" 
        className="glass-button" 
        disabled={isLoading || !city.trim()}
        style={{ width: '56px', height: '56px', borderRadius: '12px' }}
      >
        <Search size={24} />
      </button>
    </form>
  );
};

export default SearchBar;
