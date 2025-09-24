import { useState, useCallback, useEffect } from 'react';
import { 
    fetchWeatherData, 
    fetchWeatherForecast, 
    ERROR_TYPES 
} from '../services/weatherService';
import { isValidWeatherData, isValidForecastData } from '../utils/weatherUtils';

export const useWeatherData = () => {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [lastFetchedCity, setLastFetchedCity] = useState('');

    const fetchWeatherForCity = useCallback(async (cityName) => {
        if (!cityName || cityName.trim() === '' || cityName === lastFetchedCity) {
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const [weatherData, forecastData] = await Promise.all([
                fetchWeatherData(cityName),
                fetchWeatherForecast(cityName)
            ]);

            if (isValidWeatherData(weatherData) && isValidForecastData(forecastData)) {
                setWeather(weatherData);
                setForecast(forecastData);
                setLastFetchedCity(weatherData.name);
                
                // Save to localStorage for persistence
                localStorage.setItem('lastSearchedCity', weatherData.name);
                
                return { success: true, data: { weather: weatherData, forecast: forecastData } };
            } else {
                throw new Error(JSON.stringify({ 
                    type: ERROR_TYPES.API_ERROR, 
                    message: 'Invalid weather data received' 
                }));
            }
        } catch (err) {
            console.error('Weather fetch error:', err);
            let errorMessage = 'Unable to fetch weather data';
            
            try {
                const errorData = JSON.parse(err.message);
                errorMessage = errorData.message || errorMessage;
            } catch {
                errorMessage = err.message || errorMessage;
            }
            
            setError(errorMessage);
            setWeather(null);
            setForecast(null);
            
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }, [lastFetchedCity]);

    const clearError = useCallback(() => {
        setError(null);
    }, []);

    const retry = useCallback(() => {
        if (lastFetchedCity) {
            return fetchWeatherForCity(lastFetchedCity);
        }
        return Promise.resolve({ success: false, error: 'No city to retry' });
    }, [lastFetchedCity, fetchWeatherForCity]);

    // Load persisted city on mount
    useEffect(() => {
        const savedCity = localStorage.getItem('lastSearchedCity');
        if (savedCity) {
            fetchWeatherForCity(savedCity);
        }
    }, [fetchWeatherForCity]);

    return {
        weather,
        forecast,
        loading,
        error,
        lastFetchedCity,
        fetchWeatherForCity,
        clearError,
        retry
    };
};

export default useWeatherData;
