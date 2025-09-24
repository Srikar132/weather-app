// Weather icon imports
import sunicon from '../assets/sun.png';
import clearNight from '../assets/clear-night.png';
import partlyIcon from '../assets/partly-cloudy.png';
import cloudyIcon from '../assets/cloudy.png';
import rainIcon from '../assets/rain.png';
import thunder from '../assets/thunderstorm.png';
import snowflake from '../assets/snowflake.png';
import windIcon from '../assets/windy_286625.png';

export const getWeatherIcon = (iconCode) => {
    const iconMap = {
        '01d': sunicon,        // clear sky day
        '01n': clearNight,     // clear sky night
        '02d': partlyIcon,     // few clouds day
        '02n': partlyIcon,     // few clouds night
        '03d': cloudyIcon,     // scattered clouds day
        '03n': cloudyIcon,     // scattered clouds night
        '04d': cloudyIcon,     // broken clouds day
        '04n': cloudyIcon,     // broken clouds night
        '09d': rainIcon,       // shower rain day
        '09n': rainIcon,       // shower rain night
        '10d': rainIcon,       // rain day
        '10n': rainIcon,       // rain night
        '11d': thunder,        // thunderstorm day
        '11n': thunder,        // thunderstorm night
        '13d': snowflake,      // snow day
        '13n': snowflake,      // snow night
        '50d': cloudyIcon,     // mist day
        '50n': cloudyIcon,     // mist night
    };
    
    return iconMap[iconCode] || windIcon;
};

export const getWeatherDescription = (weatherCode) => {
    const descriptions = {
        '01d': 'Clear Sky',
        '01n': 'Clear Night',
        '02d': 'Few Clouds',
        '02n': 'Few Clouds',
        '03d': 'Scattered Clouds',
        '03n': 'Scattered Clouds',
        '04d': 'Broken Clouds',
        '04n': 'Broken Clouds',
        '09d': 'Shower Rain',
        '09n': 'Shower Rain',
        '10d': 'Rain',
        '10n': 'Rain',
        '11d': 'Thunderstorm',
        '11n': 'Thunderstorm',
        '13d': 'Snow',
        '13n': 'Snow',
        '50d': 'Mist',
        '50n': 'Mist',
    };
    
    return descriptions[weatherCode] || 'Unknown';
};

export const formatTemperature = (temp) => {
    return Math.round(temp);
};

export const formatWindSpeed = (speed) => {
    return Math.round(speed * 3.6); // Convert m/s to km/h
};

export const formatPressure = (pressure) => {
    return Math.round(pressure);
};

export const formatVisibility = (visibility) => {
    return Math.round(visibility / 1000); // Convert meters to kilometers
};

export const formatHumidity = (humidity) => {
    return Math.round(humidity);
};

export const getWindDirection = (degrees) => {
    const directions = [
        'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
        'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'
    ];
    const index = Math.round(degrees / 22.5) % 16;
    return directions[index];
};

export const getUVIndexLevel = (uvIndex) => {
    if (uvIndex <= 2) return { level: 'Low', color: 'text-green-400' };
    if (uvIndex <= 5) return { level: 'Moderate', color: 'text-yellow-400' };
    if (uvIndex <= 7) return { level: 'High', color: 'text-orange-400' };
    if (uvIndex <= 10) return { level: 'Very High', color: 'text-red-400' };
    return { level: 'Extreme', color: 'text-purple-400' };
};

export const getAirQualityLevel = (aqi) => {
    if (aqi <= 50) return { level: 'Good', color: 'text-green-400' };
    if (aqi <= 100) return { level: 'Moderate', color: 'text-yellow-400' };
    if (aqi <= 150) return { level: 'Unhealthy for Sensitive Groups', color: 'text-orange-400' };
    if (aqi <= 200) return { level: 'Unhealthy', color: 'text-red-400' };
    if (aqi <= 300) return { level: 'Very Unhealthy', color: 'text-purple-400' };
    return { level: 'Hazardous', color: 'text-red-600' };
};

export const isValidWeatherData = (data) => {
    return data && 
           data.main && 
           data.weather && 
           Array.isArray(data.weather) && 
           data.weather.length > 0 &&
           data.name;
};

export const isValidForecastData = (data) => {
    return data && 
           data.list && 
           Array.isArray(data.list) && 
           data.list.length > 0;
};

export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};
