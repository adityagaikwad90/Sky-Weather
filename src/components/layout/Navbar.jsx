import React, { useState, useEffect } from 'react';
import { Search, Sun, Moon, MapPin, Bookmark, Command, CloudRain } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useWeather } from '../../context/WeatherContext';
import { useDebounce } from '../../hooks/useDebounce';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const { theme, toggleTheme, unit, toggleUnit } = useTheme();
  const { fetchWeather, fetchWeatherByCoords, bookmarks } = useWeather();
  const [query, setQuery] = useState('');
  const [showBookmarks, setShowBookmarks] = useState(false);
  const debouncedQuery = useDebounce(query, 1000);

  useEffect(() => {
    if (debouncedQuery.trim().length > 2) {
      fetchWeather(debouncedQuery);
    }
  }, [debouncedQuery, fetchWeather]);

  const handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        setQuery('');
      });
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      fetchWeather(query);
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/10 dark:bg-black/20 border-b border-white/20 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-accent/20 p-2 rounded-xl backdrop-blur-md">
              <CloudRain className="w-8 h-8 text-accent" />
            </div>
            <span className="text-xl sm:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 hidden sm:block">
              SkyCast
            </span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-4 lg:mx-8">
            <form onSubmit={handleSearchSubmit} className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-500 dark:text-gray-400 group-focus-within:text-accent transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-12 py-3 rounded-2xl bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:bg-white/60 dark:focus:bg-white/10 transition-all duration-300"
                placeholder="Search city..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                onClick={handleLocation}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400 hover:text-accent transition-colors"
                title="Use Current Location"
              >
                <MapPin className="h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Bookmarks Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setShowBookmarks(!showBookmarks)}
                className="p-3 rounded-xl bg-white/20 dark:bg-white/5 border border-white/30 dark:border-white/10 hover:bg-white/30 dark:hover:bg-white/10 transition-all duration-300"
              >
                <Bookmark className="w-5 h-5" />
              </button>
              
              <AnimatePresence>
                {showBookmarks && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-56 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-2xl overflow-hidden"
                  >
                    <div className="p-4 border-b border-white/10">
                      <h3 className="font-semibold text-sm">Saved Locations</h3>
                    </div>
                    <div className="max-h-60 overflow-y-auto p-2">
                      {bookmarks.length === 0 ? (
                        <p className="text-sm text-center text-gray-500 py-4">No bookmarks yet</p>
                      ) : (
                        bookmarks.map(city => (
                          <button
                            key={city}
                            onClick={() => {
                              fetchWeather(city);
                              setShowBookmarks(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                          >
                            {city}
                          </button>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={toggleUnit}
              className="p-3 rounded-xl font-bold bg-white/20 dark:bg-white/5 border border-white/30 dark:border-white/10 hover:bg-white/30 dark:hover:bg-white/10 transition-all duration-300 w-12"
            >
              °{unit === 'metric' ? 'C' : 'F'}
            </button>
            <button
              onClick={toggleTheme}
              className="p-3 rounded-xl bg-white/20 dark:bg-white/5 border border-white/30 dark:border-white/10 hover:bg-white/30 dark:hover:bg-white/10 transition-all duration-300"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};
