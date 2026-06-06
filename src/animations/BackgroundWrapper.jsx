import React from 'react';
import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import { useTheme } from '../context/ThemeContext';

export const BackgroundWrapper = ({ children }) => {
  const { weatherData } = useWeather();
  const { theme } = useTheme();

  // Default theme background details
  let meshColors = theme === 'dark' 
    ? ["bg-indigo-950/40", "bg-purple-950/30", "bg-slate-950"]
    : ["bg-blue-200/50", "bg-indigo-100/50", "bg-slate-50"];
  let particles = null;
  let dynamicBackground = null;

  if (weatherData) {
    const code = weatherData.weather[0].id;
    const isDay = weatherData.dt > weatherData.sys.sunrise && weatherData.dt < weatherData.sys.sunset;

    if (code >= 200 && code < 600) {
      // Rain/Thunderstorm: Dark gray/slate colors
      meshColors = theme === 'dark'
        ? ["bg-slate-900/60", "bg-zinc-800/40", "bg-stone-950"]
        : ["bg-slate-300/60", "bg-blue-300/40", "bg-slate-100"];
      
      // Rain drops falling down
      particles = (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[1px] h-[30px] bg-blue-400/80 dark:bg-blue-300/50"
              initial={{ y: -50, x: Math.random() * 100 + "%" }}
              animate={{ y: "110vh" }}
              transition={{ 
                duration: 0.8 + Math.random() * 0.5, 
                repeat: Infinity, 
                ease: 'linear',
                delay: Math.random() * 2 
              }}
            />
          ))}
        </div>
      );
    } else if (code >= 600 && code < 700) {
      // Snow: Soft cold whites and ice blues
      meshColors = theme === 'dark'
        ? ["bg-slate-800/50", "bg-indigo-950/40", "bg-zinc-900"]
        : ["bg-blue-100/70", "bg-sky-50/70", "bg-white"];
      
      // Drifting snow particles
      particles = (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {[...Array(30)].map((_, i) => {
            const size = 3 + Math.random() * 5;
            return (
              <motion.div
                key={i}
                className="absolute bg-white rounded-full opacity-70 shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                style={{ width: size, height: size }}
                initial={{ y: -20, x: Math.random() * 100 + "%" }}
                animate={{ 
                  y: "110vh",
                  x: [Math.random() * 100 + "%", (Math.random() * 100 - 10) + "%"]
                }}
                transition={{ 
                  duration: 4 + Math.random() * 4, 
                  repeat: Infinity, 
                  ease: 'linear',
                  delay: Math.random() * 4
                }}
              />
            );
          })}
        </div>
      );
    } else if (code === 800) {
      // Clear Weather
      if (isDay) {
        meshColors = theme === 'dark'
          ? ["bg-sky-950/30", "bg-indigo-950/40", "bg-slate-950"]
          : ["bg-sky-200/80", "bg-amber-100/60", "bg-blue-50"];
        
        dynamicBackground = (
          <motion.div
            className="absolute -top-20 -right-20 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-amber-300/30 rounded-full blur-[100px] pointer-events-none z-0"
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        );
      } else {
        meshColors = ["bg-indigo-950/50", "bg-purple-950/40", "bg-slate-950"];
        
        // Twinkling stars for clear night
        particles = (
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {[...Array(60)].map((_, i) => {
              const size = Math.random() * 2 + 1;
              return (
                <motion.div
                  key={i}
                  className="absolute bg-white rounded-full"
                  style={{
                    width: size,
                    height: size,
                    top: Math.random() * 80 + '%',
                    left: Math.random() * 100 + '%',
                  }}
                  animate={{ opacity: [0.1, 0.9, 0.1] }}
                  transition={{ 
                    duration: 2 + Math.random() * 4, 
                    repeat: Infinity,
                    delay: Math.random() * 3
                  }}
                />
              );
            })}
          </div>
        );
      }
    } else {
      // Cloudy / Mist
      meshColors = theme === 'dark'
        ? ["bg-slate-800/40", "bg-zinc-800/30", "bg-slate-950"]
        : ["bg-zinc-200/70", "bg-slate-200/70", "bg-neutral-100"];
      
      // Floating abstract cloud blobs in background
      dynamicBackground = (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40 dark:opacity-20">
          <motion.div 
            className="absolute top-[20%] left-[-10%] w-[350px] h-[200px] bg-white rounded-full filter blur-[60px]"
            animate={{ x: [0, 80, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute bottom-[30%] right-[-10%] w-[400px] h-[250px] bg-slate-300 dark:bg-slate-700 rounded-full filter blur-[70px]"
            animate={{ x: [0, -70, 0] }}
            transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      );
    }
  }

  return (
    <div className={`relative min-h-screen transition-colors duration-1000 ${theme === 'dark' ? 'bg-[#090d16]' : 'bg-[#f8fafc]'} overflow-hidden`}>
      {/* Background Mesh Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full filter blur-[120px] animate-mesh-1 ${meshColors[0]}`} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full filter blur-[120px] animate-mesh-2 ${meshColors[1]}`} />
      </div>

      {dynamicBackground}
      {particles}

      {/* Foreground Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
