import { useState, useCallback, useEffect } from 'react';
import { WeatherData, WeatherState } from '@/types/weather';

const API_KEY = 'your_api_key_here'; // Users will need to add their OpenWeatherMap API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const useWeather = () => {
  const [state, setState] = useState<WeatherState>({
    data: null,
    loading: false,
    error: null
  });

  const [lastSearchedCity, setLastSearchedCity] = useState<string>('');

  // Load last searched city from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('lastWeatherCity');
    if (saved) {
      setLastSearchedCity(saved);
      fetchWeather(saved);
    }
  }, []);

  const fetchWeather = useCallback(async (city: string) => {
    if (!city.trim()) {
      setState(prev => ({ ...prev, error: 'Please enter a city name' }));
      return;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      // For demo purposes, we'll use mock data if no API key is provided
      if (API_KEY === 'your_api_key_here') {
        // Mock data for demonstration
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
        
        const mockData: WeatherData = {
          name: city,
          main: {
            temp: Math.round(Math.random() * 30 + 5), // Random temp between 5-35°C
            humidity: Math.round(Math.random() * 40 + 40), // Random humidity 40-80%
            feels_like: Math.round(Math.random() * 30 + 5)
          },
          weather: [{
            main: ['Clear', 'Clouds', 'Rain', 'Snow'][Math.floor(Math.random() * 4)],
            description: 'Partly cloudy',
            icon: '01d'
          }],
          wind: {
            speed: Math.round(Math.random() * 20 + 5) // Random wind speed 5-25 km/h
          },
          visibility: Math.round(Math.random() * 5000 + 5000) // Random visibility 5-10km
        };

        setState({ data: mockData, loading: false, error: null });
        localStorage.setItem('lastWeatherCity', city);
        setLastSearchedCity(city);
        return;
      }

      const response = await fetch(
        `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('City not found. Please check the spelling and try again.');
        }
        throw new Error('Failed to fetch weather data. Please try again later.');
      }

      const data: WeatherData = await response.json();
      setState({ data, loading: false, error: null });
      
      // Save to localStorage
      localStorage.setItem('lastWeatherCity', city);
      setLastSearchedCity(city);
      
    } catch (error) {
      setState(prev => ({ 
        ...prev, 
        loading: false, 
        error: error instanceof Error ? error.message : 'Something went wrong' 
      }));
    }
  }, []);

  return {
    ...state,
    lastSearchedCity,
    fetchWeather
  };
};