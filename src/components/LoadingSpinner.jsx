import React from 'react';

const LoadingSpinner = () => {
    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-box rounded-lg p-8 flex flex-col items-center space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
                <p className="text-white font-medium">Loading weather data...</p>
            </div>
        </div>
    );
};

export default LoadingSpinner;
