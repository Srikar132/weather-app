import React from 'react';

const WeatherInfoCard = ({ title, items, className = "" }) => {
    return (
        <div className={`bg-box rounded-lg p-4 ${className}`}>
            <h2 className="text-xs text-gray-400 uppercase tracking-wide mb-4 font-medium">
                {title}
            </h2>
            <div className="grid grid-cols-2 gap-4">
                {items.map((item, index) => (
                    <div key={index} className="flex flex-col items-center text-center space-y-2">
                        <div className="flex items-center space-x-2 text-gray-300">
                            <img 
                                src={item.icon} 
                                alt={item.label} 
                                className="w-5 h-5"
                            />
                            <span className="text-sm font-medium">{item.label}</span>
                        </div>
                        <div className="text-lg font-bold text-white">
                            {item.value}
                            {item.unit && (
                                <span className="text-sm font-normal text-gray-400 ml-1">
                                    {item.unit}
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WeatherInfoCard;
