import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { Navbar } from '../components/layout/Navbar';
import { CurrentWeather } from '../components/weather/CurrentWeather';
import { HourlyForecast } from '../components/weather/HourlyForecast';
import { DailyForecast } from '../components/weather/DailyForecast';
import { WeatherHighlights } from '../components/weather/WeatherHighlights';
import { WeatherMap } from '../components/weather/WeatherMap';
import { TemperatureChart } from '../components/charts/TemperatureChart';
import { WeatherSkeleton } from '../components/ui/Skeleton';
import { BackgroundWrapper } from '../animations/BackgroundWrapper';
import { motion, AnimatePresence } from 'framer-motion';

export const Dashboard = () => {
  const { weatherData, loading, error } = useWeather();

  return (
    <BackgroundWrapper>
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-80px)]">
        <AnimatePresence mode="wait">
          {loading && !weatherData && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <WeatherSkeleton />
            </motion.div>
          )}

          {error && !loading && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center h-[60vh]"
            >
              <div className="glass-panel p-8 text-center max-w-md">
                <h2 className="text-2xl font-bold text-red-500 mb-2">Oops!</h2>
                <p className="text-secondary">{error}</p>
              </div>
            </motion.div>
          )}

          {!loading && weatherData && (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, staggerChildren: 0.1 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Left Column */}
              <div className="lg:col-span-1 flex flex-col gap-6">
                <CurrentWeather />
                <DailyForecast />
              </div>

              {/* Right Column */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                <HourlyForecast />
                <WeatherHighlights />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <TemperatureChart />
                  <WeatherMap />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </BackgroundWrapper>
  );
};
