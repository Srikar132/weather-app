# 🌤️ Modern Weather App

A beautiful, responsive weather application built with React, Tailwind CSS, and the OpenWeatherMap API. Features real-time weather data, 7-day forecasts, and a clean, modern interface optimized for all devices.

## ✨ Features

- **Real-time Weather Data**: Current weather conditions with detailed metrics
- **7-Day Forecast**: Extended weather predictions
- **Location Services**: Auto-detect user location or search for any city worldwide
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Error Handling**: Comprehensive error handling and user feedback
- **Search Suggestions**: Smart city search with autocomplete
- **Data Persistence**: Remembers your last searched city
- **Production Ready**: Optimized build with proper error boundaries

## 🚀 Quick Start

### Prerequisites

- Node.js 16.0 or higher
- npm 8.0 or higher
- OpenWeatherMap API key (free)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weather-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get your API key**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate your API key

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your API key:
   ```env
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically

## 📱 Features in Detail

### Weather Information
- Current temperature with feels-like temperature
- Weather conditions with descriptive icons
- Humidity, pressure, and visibility
- Wind speed and direction
- Chance of precipitation

### Search & Location
- Search for cities worldwide with autocomplete
- Current location detection with GPS
- Persistent search history
- Smart city suggestions

### User Experience
- Loading states with spinners
- Error handling with retry options
- Toast notifications for feedback
- Responsive design for all screen sizes
- Keyboard navigation support

## 🎨 Technology Stack

- **Frontend**: React 18, JavaScript ES6+
- **Styling**: Tailwind CSS, Custom CSS
- **API**: OpenWeatherMap API
- **Build Tool**: Vite
- **Icons**: Custom weather icons
- **Fonts**: Inter (Google Fonts)

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── weather.jsx     # Main weather component
│   ├── SearchInput.jsx # Search with suggestions
│   ├── LoadingSpinner.jsx
│   ├── ErrorAlert.jsx
│   ├── WeatherInfoCard.jsx
│   ├── ForecastCard.jsx
│   ├── ClockCard.jsx
│   └── NotificationProvider.jsx
├── services/           # API services
│   └── weatherService.jsx
├── utils/              # Utility functions
│   └── weatherUtils.js
├── data/               # Static data
│   └── cities.js
├── hooks/              # Custom React hooks
│   └── useWeatherData.js
├── assets/             # Images and icons
└── styles/             # CSS files
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_WEATHER_API_KEY` | OpenWeatherMap API key | Required |
| `VITE_DEFAULT_CITY` | Default city to load | Delhi |
| `VITE_DEBUG_MODE` | Enable debug logging | false |
| `VITE_API_TIMEOUT` | API request timeout (ms) | 10000 |

### API Configuration

The app uses the OpenWeatherMap API with the following endpoints:
- Current Weather: `/weather`
- 5-Day Forecast: `/forecast`
- Geocoding: `/geo/1.0/direct`

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The `dist` folder will contain the production-ready files.

### Deployment Options

- **Vercel**: Connect your GitHub repo for automatic deployments
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use GitHub Actions for automated deployment
- **Firebase Hosting**: Use Firebase CLI

## 🐛 Error Handling

The app includes comprehensive error handling for:
- Network connectivity issues
- API rate limiting
- Invalid city names
- Geolocation permissions
- Data validation errors

## 🔒 Security Features

- API key protection through environment variables
- Input sanitization for search queries
- Request timeout protection
- HTTPS-only API calls

## 📈 Performance Optimizations

- Code splitting with dynamic imports
- Image optimization
- Debounced search input
- Efficient re-rendering with React hooks
- Optimized bundle size

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for the weather API
- [Tailwind CSS](https://tailwindcss.com/) for the styling framework
- [React](https://reactjs.org/) for the UI library
- [Vite](https://vitejs.dev/) for the build tool

## 📞 Support

If you have any questions or issues, please:
1. Check the existing issues on GitHub
2. Create a new issue with detailed information
3. Include screenshots if applicable

---

Made with ❤️ by [Your Name]
