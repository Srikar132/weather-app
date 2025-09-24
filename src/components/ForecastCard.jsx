import React from 'react';

const ForecastCard = ({ forecast, getWeatherIcon, className = "" }) => {
    if (!forecast || !forecast.list || forecast.list.length === 0) {
        return (
            <div className={`bg-box rounded-lg p-4 ${className}`}>
                <h2 className="text-xs text-gray-400 uppercase tracking-wide mb-4 font-medium">
                    7 Day Forecast
                </h2>
                <div className="text-center text-gray-400 py-8">
                    <p>No forecast data available</p>
                </div>
            </div>
        );
    }

    const formatForecastDay = (index) => {
        if (index === 0) return "Today";
        if (index === 1) return "Tomorrow";
        
        const date = new Date();
        date.setDate(date.getDate() + index);
        return date.toLocaleDateString('en-US', { weekday: 'short' });
    };

    return (
        <div className={`bg-box rounded-lg p-4 ${className}`}>
            <h2 className="text-xs text-gray-400 uppercase tracking-wide mb-4 font-medium">
                7 Day Forecast
            </h2>
            <div className="space-y-3">
                {forecast.list.slice(0, 8).map((item, index) => (
                    <div 
                        key={index} 
                        className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0"
                    >
                        <div className="flex items-center space-x-3">
                            <span className="text-sm font-medium text-white min-w-[70px]">
                                {formatForecastDay(index)}
                            </span>
                            <div className="flex items-center space-x-2">
                                <img 
                                    src={getWeatherIcon(item.weather[0].icon)} 
                                    alt={item.weather[0].description}
                                    className="w-8 h-8"
                                />
                                <span className="text-xs text-gray-400 capitalize">
                                    {item.weather[0].description}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            {item.pop > 0 && (
                                <span className="text-xs text-blue-400">
                                    {Math.round(item.pop * 100)}%
                                </span>
                            )}
                            <span className="text-lg font-bold text-white min-w-[40px] text-right">
                                {Math.round(item.main.temp)}°
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ForecastCard;
