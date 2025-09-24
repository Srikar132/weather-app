import React from 'react';
import Weather from './components/weather';
import { NotificationProvider } from './components/NotificationProvider';
import windicon from './assets/icons8-wind-48.png';

export default function App() {
  return (
    <NotificationProvider>
      <div className="App min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white">
        <div className="grid grid-cols-12 p-4 gap-4 min-h-screen">
          {/* Navigation Sidebar */}
          <nav className="sm:col-span-1 hidden sm:flex justify-center bg-box rounded-xl p-4 h-fit">
            <div className="logo flex items-center justify-center bg-iconbg rounded-xl w-12 h-12 hover:bg-custumBlue transition-colors cursor-pointer group">
              <img 
                src={windicon} 
                alt="Weather App" 
                className="w-6 h-6 group-hover:scale-110 transition-transform" 
              />
            </div>
          </nav>

          {/* Main Content */}
          <main className="col-span-12 sm:col-span-11 w-full">
            <Weather />
          </main>
        </div>
      </div>
    </NotificationProvider>
  );
}
