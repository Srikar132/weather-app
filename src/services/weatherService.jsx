// Consider moving API_KEY to environment variables for production
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '0d17f0382b85d15c8cca44d15502ab37'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEOCODING_URL = 'https://api.openweathermap.org/geo/1.0/direct';

// Error types for better error handling
export const ERROR_TYPES = {
    NETWORK_ERROR: 'NETWORK_ERROR',
    API_ERROR: 'API_ERROR',
    NOT_FOUND: 'NOT_FOUND',
    TOO_MANY_REQUESTS: 'TOO_MANY_REQUESTS',
    INVALID_API_KEY: 'INVALID_API_KEY'
};

// Create a more robust error handling function
const handleApiError = (response) => {
    switch (response.status) {
        case 404:
            throw new Error(JSON.stringify({ type: ERROR_TYPES.NOT_FOUND, message: 'City not found. Please check the spelling and try again.' }));
        case 401:
            throw new Error(JSON.stringify({ type: ERROR_TYPES.INVALID_API_KEY, message: 'Invalid API key. Please check your configuration.' }));
        case 429:
            throw new Error(JSON.stringify({ type: ERROR_TYPES.TOO_MANY_REQUESTS, message: 'Too many requests. Please try again later.' }));
        default:
            throw new Error(JSON.stringify({ type: ERROR_TYPES.API_ERROR, message: `Weather service error: ${response.statusText}` }));
    }
};

export const fetchWeatherData = async (location) => {
    if (!location || location.trim() === '') {
        throw new Error(JSON.stringify({ type: ERROR_TYPES.API_ERROR, message: 'Location cannot be empty' }));
    }

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        const response = await fetch(
            `${BASE_URL}/weather?q=${encodeURIComponent(location.trim())}&units=metric&appid=${API_KEY}`,
            { signal: controller.signal }
        );

        clearTimeout(timeoutId);

        if (!response.ok) {
            handleApiError(response);
        }

        const data = await response.json();
        
        // Validate response data
        if (!data || !data.main || !data.weather || data.weather.length === 0) {
            throw new Error(JSON.stringify({ type: ERROR_TYPES.API_ERROR, message: 'Invalid weather data received' }));
        }

        return data;
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error(JSON.stringify({ type: ERROR_TYPES.NETWORK_ERROR, message: 'Request timeout. Please check your internet connection.' }));
        }
        
        // If error is already formatted, re-throw it
        if (error.message.startsWith('{')) {
            throw error;
        }

        // Network or other errors
        throw new Error(JSON.stringify({ type: ERROR_TYPES.NETWORK_ERROR, message: 'Network error. Please check your internet connection.' }));
    }
};

export const fetchWeatherForecast = async (location) => {
    if (!location || location.trim() === '') {
        throw new Error(JSON.stringify({ type: ERROR_TYPES.API_ERROR, message: 'Location cannot be empty' }));
    }

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);

        const response = await fetch(
            `${BASE_URL}/forecast?q=${encodeURIComponent(location.trim())}&units=metric&appid=${API_KEY}`,
            { signal: controller.signal }
        );

        clearTimeout(timeoutId);

        if (!response.ok) {
            handleApiError(response);
        }

        const data = await response.json();
        
        if (!data || !data.list || data.list.length === 0) {
            throw new Error(JSON.stringify({ type: ERROR_TYPES.API_ERROR, message: 'Invalid forecast data received' }));
        }

        return data;
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error(JSON.stringify({ type: ERROR_TYPES.NETWORK_ERROR, message: 'Request timeout. Please check your internet connection.' }));
        }
        
        if (error.message.startsWith('{')) {
            throw error;
        }

        throw new Error(JSON.stringify({ type: ERROR_TYPES.NETWORK_ERROR, message: 'Network error. Please check your internet connection.' }));
    }
};

// Get user's current location
export const getCurrentLocation = () => {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocation is not supported by this browser'));
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    lat: position.coords.latitude,
                    lon: position.coords.longitude
                });
            },
            (error) => {
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        reject(new Error('Location access denied by user'));
                        break;
                    case error.POSITION_UNAVAILABLE:
                        reject(new Error('Location information unavailable'));
                        break;
                    case error.TIMEOUT:
                        reject(new Error('Location request timeout'));
                        break;
                    default:
                        reject(new Error('Unknown location error'));
                        break;
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000 // 5 minutes
            }
        );
    });
};

// Fetch weather by coordinates
export const fetchWeatherByCoords = async (lat, lon) => {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);

        const response = await fetch(
            `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`,
            { signal: controller.signal }
        );

        clearTimeout(timeoutId);

        if (!response.ok) {
            handleApiError(response);
        }

        const data = await response.json();
        
        if (!data || !data.main || !data.weather || data.weather.length === 0) {
            throw new Error(JSON.stringify({ type: ERROR_TYPES.API_ERROR, message: 'Invalid weather data received' }));
        }

        return data;
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error(JSON.stringify({ type: ERROR_TYPES.NETWORK_ERROR, message: 'Request timeout. Please check your internet connection.' }));
        }
        
        if (error.message.startsWith('{')) {
            throw error;
        }

        throw new Error(JSON.stringify({ type: ERROR_TYPES.NETWORK_ERROR, message: 'Network error. Please check your internet connection.' }));
    }
};

