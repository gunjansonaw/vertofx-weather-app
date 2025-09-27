import React from 'react';
import { Cloud } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { WeatherDisplay } from './WeatherDisplay';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';
import { useWeather } from '@/hooks/useWeather';

export const WeatherApp: React.FC = () => {
  const { data, loading, error, lastSearchedCity, fetchWeather } = useWeather();

  const handleRetry = () => {
    if (lastSearchedCity) {
      fetchWeather(lastSearchedCity);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Cloud className="w-12 h-12 text-primary" />
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground">
              Weather Now
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-md mx-auto">
            Get real-time weather information for any city worldwide
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar
            onSearch={fetchWeather}
            loading={loading}
            placeholder={lastSearchedCity ? `Last searched: ${lastSearchedCity}` : "Enter city name..."}
          />
        </div>

        {/* Content Area */}
        <div className="flex justify-center">
          {loading && <LoadingSpinner />}
          
          {error && !loading && (
            <ErrorMessage 
              message={error} 
              onRetry={lastSearchedCity ? handleRetry : undefined}
            />
          )}
          
          {data && !loading && !error && (
            <WeatherDisplay data={data} />
          )}
          
          {!data && !loading && !error && (
            <div className="text-center animate-fade-in">
              <div className="glass rounded-2xl p-12 weather-card-shadow max-w-md mx-auto">
                <div className="text-6xl mb-4">🌤️</div>
                <h3 className="text-2xl font-semibold text-foreground mb-2">
                  Welcome to Weather Now
                </h3>
                <p className="text-muted-foreground">
                  Search for a city above to get started with real-time weather information
                </p>
                {lastSearchedCity && (
                  <p className="text-sm text-muted-foreground mt-4">
                    Your last search: <strong>{lastSearchedCity}</strong>
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            Weather data powered by OpenWeatherMap API
          </p>
        </footer>
      </div>
    </div>
  );
};