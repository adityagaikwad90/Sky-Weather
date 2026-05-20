import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { WeatherProvider } from './context/WeatherContext';
import { Dashboard } from './pages/Dashboard';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <WeatherProvider>
        <Dashboard />
      </WeatherProvider>
    </ThemeProvider>
  );
}

export default App;
