import React, { useState, useEffect } from 'react';

const ClockCard = ({ className = "" }) => {
    const [time, setTime] = useState({
        hours: "00",
        minutes: "00",
        day: "",
        date: null,
        year: null,
        month: "",
        period: "AM"
    });

    useEffect(() => {
        const updateClock = () => {
            const date = new Date();
            const h = date.getHours();
            const m = date.getMinutes().toString().padStart(2, "0");
            const dateNum = date.getDate();
            const year = date.getFullYear();
            const monthNames = [
                "Jan", "Feb", "Mar", "Apr", "May", "Jun",
                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
            ];
            const dayNames = [
                "Sunday", "Monday", "Tuesday", "Wednesday", 
                "Thursday", "Friday", "Saturday"
            ];
            
            const month = monthNames[date.getMonth()];
            const day = dayNames[date.getDay()];
            
            // Convert to 12-hour format
            const displayHours = h === 0 ? 12 : h > 12 ? h - 12 : h;
            const period = h >= 12 ? "PM" : "AM";

            setTime({
                hours: displayHours.toString().padStart(2, "0"),
                minutes: m,
                day,
                date: dateNum,
                year,
                month,
                period
            });
        };

        updateClock(); // Update immediately
        const timer = setInterval(updateClock, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className={`bg-box rounded-lg p-6 ${className}`}>
            <div className="text-center">
                {/* Digital Clock */}
                <div className="flex items-center justify-center space-x-1 mb-4">
                    <span className="text-4xl font-bold text-white tabular-nums">
                        {time.hours}
                    </span>
                    <span className="text-4xl font-bold text-white animate-pulse">
                        :
                    </span>
                    <span className="text-4xl font-bold text-white tabular-nums">
                        {time.minutes}
                    </span>
                    <span className="text-lg font-medium text-gray-400 self-start mt-1">
                        {time.period}
                    </span>
                </div>

                {/* Date */}
                <div className="bg-gray-700 rounded-lg p-3">
                    <div className="text-sm text-gray-300 mb-1">
                        {time.day}
                    </div>
                    <div className="text-lg font-semibold text-white">
                        {time.date} {time.month} {time.year}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClockCard;
