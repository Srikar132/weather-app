import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { 
    fetchWeatherData, 
    fetchWeatherForecast, 
    getCurrentLocation, 
    fetchWeatherByCoords,
    ERROR_TYPES 
} from '../services/weatherService';
import { filterCities } from '../data/cities';
import { 
    getWeatherIcon, 
    formatTemperature, 
    formatWindSpeed, 
    formatPressure, 
    formatVisibility, 
    formatHumidity,
    getWindDirection,
    isValidWeatherData,
    isValidForecastData,
    debounce
} from '../utils/weatherUtils';

// Component imports
import LoadingSpinner from './LoadingSpinner';
import ErrorAlert from './ErrorAlert';
import SearchInput from './SearchInput';
import WeatherInfoCard from './WeatherInfoCard';
import ForecastCard from './ForecastCard';
import ClockCard from './ClockCard';

// Asset imports
import tempIcon from '../assets/low-temperature.png';
import windIcon from '../assets/windy_286625.png';
import dropIcon from '../assets/waterdrop.png';
import uvIcon from '../assets/weather.png';

const Weather = () => {
    // State management
    const [location, setLocation] = useState('');
    const [currentCity, setCurrentCity] = useState('Delhi');
    const [loading, setLoading] = useState(false);
    const [locationLoading, setLocationLoading] = useState(false);
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [error, setError] = useState(null);
    const [suggestions, setSuggestions] = useState([]);
    const [lastFetchedCity, setLastFetchedCity] = useState('');

    // Debounced search function
    const debouncedSearch = useCallback(
        debounce((searchTerm) => {
            if (searchTerm && searchTerm.length > 0) {
                const filteredCities = filterCities(searchTerm);
                setSuggestions(filteredCities);
            } else {
                setSuggestions([]);
            }
        }, 300),
        []
    );

    // Fetch weather data with comprehensive error handling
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
                setCurrentCity(weatherData.name);
                setLastFetchedCity(weatherData.name);
                
                // Save to localStorage for persistence
                localStorage.setItem('lastSearchedCity', weatherData.name);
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
        } finally {
            setLoading(false);
        }
    }, [lastFetchedCity]);

    // Get user's current location
    const handleCurrentLocation = useCallback(async () => {
        try {
            setLocationLoading(true);
            setError(null);

            const coords = await getCurrentLocation();
            const weatherData = await fetchWeatherByCoords(coords.lat, coords.lon);
            
            if (isValidWeatherData(weatherData)) {
                const cityName = weatherData.name;
                setLocation(cityName);
                await fetchWeatherForCity(cityName);
            }
        } catch (err) {
            console.error('Location error:', err);
            setError(err.message || 'Unable to get your location');
        } finally {
            setLocationLoading(false);
        }
    }, [fetchWeatherForCity]);

    // Handle search input changes
    const handleInputChange = useCallback((value) => {
        setLocation(value);
        debouncedSearch(value);
    }, [debouncedSearch]);

    // Handle search submission
    const handleSearch = useCallback(async () => {
        if (location.trim()) {
            await fetchWeatherForCity(location.trim());
            setSuggestions([]);
        }
    }, [location, fetchWeatherForCity]);

    // Handle suggestion click
    const handleSuggestionClick = useCallback((suggestion) => {
        setLocation(suggestion);
        setSuggestions([]);
        fetchWeatherForCity(suggestion);
    }, [fetchWeatherForCity]);

    // Handle error retry
    const handleRetry = useCallback(() => {
        if (currentCity) {
            fetchWeatherForCity(currentCity);
        } else if (location) {
            fetchWeatherForCity(location);
        } else {
            fetchWeatherForCity('Delhi');
        }
    }, [currentCity, location, fetchWeatherForCity]);

    // Handle error dismiss
    const handleErrorDismiss = useCallback(() => {
        setError(null);
    }, []);

    // Initialize with default city or last searched city
    useEffect(() => {
        const lastCity = localStorage.getItem('lastSearchedCity') || 'Delhi';
        setLocation(lastCity);
        fetchWeatherForCity(lastCity);
    }, [fetchWeatherForCity]);

    // Memoized weather info data
    const weatherInfoData = useMemo(() => {
        if (!weather) return [];

        return [
            {
                icon: tempIcon,
                label: 'Pressure',
                value: formatPressure(weather.main.pressure),
                unit: 'hPa'
            },
            {
                icon: dropIcon,
                label: 'Sea Level',
                value: weather.main.sea_level ? formatPressure(weather.main.sea_level) : 'N/A',
                unit: weather.main.sea_level ? 'hPa' : ''
            },
            {
                icon: uvIcon,
                label: 'Visibility',
                value: formatVisibility(weather.visibility),
                unit: 'km'
            },
            {
                icon: windIcon,
                label: 'Wind Direction',
                value: getWindDirection(weather.wind.deg),
                unit: `${Math.round(weather.wind.deg)}°`
            }
        ];
    }, [weather]);

    // Memoized air conditions data
    const airConditionsData = useMemo(() => {
        if (!weather || !forecast) return [];

        return [
            {
                icon: tempIcon,
                label: 'Feels Like',
                value: formatTemperature(weather.main.feels_like),
                unit: '°C'
            },
            {
                icon: windIcon,
                label: 'Wind Speed',
                value: formatWindSpeed(weather.wind.speed),
                unit: 'km/h'
            },
            {
                icon: dropIcon,
                label: 'Rain Chance',
                value: Math.round((forecast.list[0]?.pop || 0) * 100),
                unit: '%'
            },
            {
                icon: uvIcon,
                label: 'Humidity',
                value: formatHumidity(weather.main.humidity),
                unit: '%'
            }
        ];
    }, [weather, forecast]);

    return (
        <div className="weather grid grid-cols-1 lg:grid-cols-3 h-full gap-5 p-1">
            {/* Loading Spinner */}
            {loading && <LoadingSpinner />}

            {/* Error Alert */}
            <ErrorAlert 
                error={error}
                onRetry={handleRetry}
                onDismiss={handleErrorDismiss}
            />

            {/* Main Content */}
            <div className="section1 lg:col-span-2 grid gap-5">
                {/* Search Section */}
                <SearchInput
                    value={location}
                    onChange={handleInputChange}
                    onSubmit={handleSearch}
                    suggestions={suggestions}
                    onSuggestionClick={handleSuggestionClick}
                    onCurrentLocation={handleCurrentLocation}
                    isLoadingLocation={locationLoading}
                    disabled={loading}
                    placeholder="Search for a city..."
                />

                {/* Current Weather Display */}
                {weather && (
                    <div className="bg-box rounded-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col justify-between space-y-4">
                            <div>
                                <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
                                    {weather.name}
                                </h1>
                                <p className="text-sm text-gray-400">
                                    {weather.sys.country && `${weather.sys.country} • `}
                                    {forecast && forecast.list.length > 0 && (
                                        <>Chance of rain: {Math.round(forecast.list[0].pop * 100)}%</>
                                    )}
                                </p>
                            </div>
                            <div className="flex items-baseline space-x-2">
                                <span className="text-4xl md:text-6xl font-bold text-white">
                                    {formatTemperature(weather.main.temp)}°
                                </span>
                                <span className="text-lg text-gray-400">C</span>
                            </div>
                            <div className="text-sm text-gray-300 capitalize">
                                {weather.weather[0].description}
                            </div>
                        </div>
                        <div className="flex items-center justify-center">
                            <div className="relative">
                                <img 
                                    src={getWeatherIcon(weather.weather[0].icon)}
                                    alt={weather.weather[0].description}
                                    className="w-32 h-32 md:w-40 md:h-40 object-contain"
                                />
                                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-center">
                                    <div className="text-xs text-gray-400">
                                        H: {formatTemperature(weather.main.temp_max)}° 
                                        L: {formatTemperature(weather.main.temp_min)}°
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Weather Information Cards */}
                {weather && (
                    <>
                        <WeatherInfoCard
                            title="Weather Information"
                            items={weatherInfoData}
                        />
                        <WeatherInfoCard
                            title="Air Conditions"
                            items={airConditionsData}
                        />
                    </>
                )}

                {/* No Data State */}
                {!loading && !weather && !error && (
                    <div className="bg-box rounded-lg p-8 text-center">
                        <div className="text-gray-400 mb-4">
                            <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.002 4.002 0 003 15z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">No Weather Data</h3>
                        <p className="text-gray-400 mb-6">Search for a city to view weather information</p>
                        <button
                            onClick={() => fetchWeatherForCity('Delhi')}
                            className="px-6 py-2 bg-custumBlue hover:bg-blue-600 text-white rounded-lg transition-colors"
                        >
                            Load Default (Delhi)
                        </button>
                    </div>
                )}
            </div>

            {/* Sidebar */}
            <div className="section2 flex flex-col gap-5">
                {/* Clock Card - Hidden on mobile, visible on desktop */}
                <ClockCard className="hidden lg:block" />

                {/* Forecast Card */}
                <ForecastCard 
                    forecast={forecast}
                    getWeatherIcon={getWeatherIcon}
                    className="flex-1"
                />
            </div>
        </div>
    );
};

export default Weather;
