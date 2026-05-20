import React from 'react';
import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import { useTheme } from '../context/ThemeContext';

export const BackgroundWrapper = ({ children }) => {
  const { weatherData } = useWeather();
  const { theme } = useTheme();

  let backgroundClass = "bg-gradient-to-br from-blue-400 to-blue-200 dark:from-slate-900 dark:to-slate-800";
  let particles = null;

  if (weatherData) {
    const code = weatherData.weather[0].id;
    const isDay = weatherData.dt > weatherData.sys.sunrise && weatherData.dt < weatherData.sys.sunset;

    if (code >= 200 && code < 600) {
      // Rain/Thunderstorm
      backgroundClass = "bg-gradient-to-br from-gray-700 to-gray-900";
      particles = (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-50">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[2px] h-[20px] bg-blue-300"
              initial={{ y: -20, x: Math.random() * window.innerWidth }}
              animate={{ y: window.innerHeight + 20, x: (Math.random() - 0.5) * 50 + (Math.random() * window.innerWidth) }}
              transition={{ duration: 0.5 + Math.random() * 0.5, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>
      );
    } else if (code >= 600 && code < 700) {
      // Snow
      backgroundClass = "bg-gradient-to-br from-blue-100 to-white dark:from-slate-800 dark:to-slate-600";
      particles = (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[6px] h-[6px] bg-white rounded-full opacity-80 shadow-[0_0_5px_rgba(255,255,255,0.8)]"
              initial={{ y: -20, x: Math.random() * window.innerWidth }}
              animate={{ y: window.innerHeight + 20, x: Math.random() * window.innerWidth }}
              transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </div>
      );
    } else if (code === 800) {
      // Clear
      if (isDay) {
        backgroundClass = "bg-gradient-to-br from-sky-400 to-blue-200 dark:from-sky-900 dark:to-slate-800";
        particles = (
          <motion.div
            className="absolute top-20 right-20 w-32 h-32 bg-yellow-300 rounded-full blur-[50px] opacity-60 pointer-events-none"
            animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.8, 0.6] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        );
      } else {
        backgroundClass = "bg-gradient-to-br from-indigo-900 to-slate-900";
        particles = (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(100)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute bg-white rounded-full"
                style={{
                  width: Math.random() * 2 + 1 + 'px',
                  height: Math.random() * 2 + 1 + 'px',
                  top: Math.random() * 100 + '%',
                  left: Math.random() * 100 + '%',
                }}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1 + Math.random() * 3, repeat: Infinity }}
              />
            ))}
          </div>
        );
      }
    } else {
      // Clouds
      backgroundClass = isDay 
        ? "bg-gradient-to-br from-gray-300 to-gray-100 dark:from-slate-700 dark:to-slate-800"
        : "bg-gradient-to-br from-gray-800 to-slate-900";
    }
  }

  return (
    <div className={`relative min-h-screen transition-colors duration-1000 ${backgroundClass}`}>
      {particles}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
