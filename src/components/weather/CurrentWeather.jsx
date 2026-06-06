import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { getWeatherIcon, generateSmartRecommendation } from '../../utils/helpers';
import { MapPin, Navigation, Sparkles, Bookmark } from 'lucide-react';
import { useWeather } from '../../context/WeatherContext';

export const CurrentWeather = () => {
  const { weatherData, unit, bookmarks, toggleBookmark } = useWeather();
  
  if (!weatherData) return null;

  const { name, sys, main, weather, wind } = weatherData;
  const isDay = weatherData.dt > sys.sunrise && weatherData.dt < sys.sunset;
  const tempUnit = unit === 'metric' ? 'C' : 'F';
  const isBookmarked = bookmarks.includes(name);

  return (
    <GlassCard className="p-8 h-full flex flex-col justify-between relative overflow-hidden group">
      {/* Dynamic atmospheric back-glow based on temp */}
      <div className={`absolute -right-16 -top-16 w-40 h-40 rounded-full blur-[60px] pointer-events-none transition-all duration-1000 ${
        main.temp > 25 ? 'bg-orange-400/20' : main.temp < 10 ? 'bg-blue-400/20' : 'bg-indigo-400/20'
      }`} />

      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
            <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight">{name}, {sys.country}</h2>
          </div>
          <button
            onClick={() => toggleBookmark(name)}
            className={`p-2.5 rounded-xl border transition-all duration-300 ${
              isBookmarked 
                ? 'bg-amber-400/25 border-amber-400/40 text-amber-500 scale-105' 
                : 'bg-white/10 border-white/20 hover:bg-white/20 hover:scale-105 active:scale-95'
            }`}
            title={isBookmarked ? "Remove Bookmark" : "Bookmark City"}
          >
            <Bookmark className="w-4 h-4 fill-current" />
          </button>
        </div>
        <p className="text-secondary text-sm font-medium tracking-wide uppercase mt-1">
          {weather[0].description}
        </p>
      </div>

      <div className="flex items-center justify-between my-8 sm:my-10">
        <div className="flex items-start">
          <span className="text-7xl sm:text-[6.5rem] font-bold font-display leading-none tracking-tighter">
            {Math.round(main.temp)}
          </span>
          <span className="text-2xl sm:text-3xl font-semibold text-accent/80 ml-1 mt-2">
            °{tempUnit}
          </span>
        </div>
        <div className="animate-float filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_15px_15px_rgba(255,255,255,0.05)]">
          {getWeatherIcon(weather[0].id, isDay, "w-24 h-24 sm:w-28 sm:h-28")}
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-4 text-xs font-semibold tracking-wider text-secondary uppercase bg-black/5 dark:bg-white/5 py-2 px-4 rounded-xl w-fit">
          <span>Feels like {Math.round(main.feels_like)}°</span>
          <span className="opacity-30">•</span>
          <div className="flex items-center gap-1.5">
            <Navigation className="w-3.5 h-3.5 transform rotate-[45deg]" />
            <span>{wind.speed} {unit === 'metric' ? 'm/s' : 'mph'}</span>
          </div>
        </div>
        
        {/* Sparkles / AI Assistant Section */}
        <div className="relative p-4 rounded-2xl bg-gradient-to-r from-accent/15 to-purple-600/10 border border-accent/20 dark:border-accent/10 shadow-sm overflow-hidden group/ai">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-purple-600/5 opacity-0 group-hover/ai:opacity-100 transition-opacity duration-500" />
          <div className="relative flex gap-2.5 items-start">
            <div className="bg-accent/20 p-1.5 rounded-lg text-accent animate-pulse-soft">
              <Sparkles className="w-4 h-4 fill-accent" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-accent/80 dark:text-accent">AI Smart Recommendation</p>
              <p className="text-sm text-secondary font-medium mt-1 leading-relaxed">
                {generateSmartRecommendation(weather[0].id, main.temp)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};
