import React from 'react';
import { Cloud, Droplets, Wind, Eye, Thermometer } from 'lucide-react';
import { WeatherData } from '@/types/weather';
import { Card, CardContent } from '@/components/ui/card';

interface WeatherDisplayProps {
  data: WeatherData;
}

export const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ data }) => {
  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'clear':
        return '☀️';
      case 'clouds':
        return '☁️';
      case 'rain':
        return '🌧️';
      case 'snow':
        return '❄️';
      case 'thunderstorm':
        return '⛈️';
      case 'drizzle':
        return '🌦️';
      case 'mist':
      case 'fog':
        return '🌫️';
      default:
        return '🌤️';
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-slide-up">
      {/* Main Weather Card */}
      <Card className="glass weather-card-shadow border-0 mb-6">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-foreground mb-2">{data.name}</h2>
            <div className="text-6xl mb-4">{getWeatherIcon(data.weather[0].main)}</div>
            <div className="text-5xl font-light text-foreground mb-2">
              {Math.round(data.main.temp)}°C
            </div>
            <p className="text-xl text-muted-foreground capitalize">
              {data.weather[0].description}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Feels like {Math.round(data.main.feels_like)}°C
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass weather-card-shadow border-0">
          <CardContent className="p-6 text-center">
            <Droplets className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-semibold text-foreground mb-1">
              {data.main.humidity}%
            </div>
            <p className="text-sm text-muted-foreground">Humidity</p>
          </CardContent>
        </Card>

        <Card className="glass weather-card-shadow border-0">
          <CardContent className="p-6 text-center">
            <Wind className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-semibold text-foreground mb-1">
              {Math.round(data.wind.speed)} km/h
            </div>
            <p className="text-sm text-muted-foreground">Wind Speed</p>
          </CardContent>
        </Card>

        <Card className="glass weather-card-shadow border-0">
          <CardContent className="p-6 text-center">
            <Eye className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-semibold text-foreground mb-1">
              {Math.round(data.visibility / 1000)} km
            </div>
            <p className="text-sm text-muted-foreground">Visibility</p>
          </CardContent>
        </Card>

        <Card className="glass weather-card-shadow border-0">
          <CardContent className="p-6 text-center">
            <Thermometer className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-semibold text-foreground mb-1">
              {Math.round(data.main.feels_like)}°C
            </div>
            <p className="text-sm text-muted-foreground">Feels Like</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};