import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { GlassCard } from '../ui/GlassCard';
import { useWeather } from '../../context/WeatherContext';
import L from 'leaflet';

// Fix leafet default icon issue in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to dynamically update map center
const MapUpdater = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
};

export const WeatherMap = () => {
  const { weatherData } = useWeather();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!weatherData || !mounted) return null;

  const center = [weatherData.coord.lat, weatherData.coord.lon];

  return (
    <GlassCard className="p-2 h-[400px] overflow-hidden">
      <MapContainer center={center} zoom={10} style={{ height: '100%', width: '100%', borderRadius: '12px' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <MapUpdater center={center} />
        <Marker position={center}>
          <Popup>
            {weatherData.name} - {Math.round(weatherData.main.temp)}°
          </Popup>
        </Marker>
      </MapContainer>
    </GlassCard>
  );
};
