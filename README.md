# 🌤️ Weather Dashboard - React Native App

A modern weather application built with **React Native**, **Expo**, **TypeScript**, **TanStack Query**, **Zustand**, and **NativeWind**.

## ✨ Features

- ✅ Real-time weather data for any city worldwide
- ✅ 24-hour temperature forecast with interactive chart
- ✅ Favorite cities management
- ✅ Smart caching (5-minute staleTime)
- ✅ Error handling with retry mechanism
- ✅ Responsive design with NativeWind (Tailwind CSS)
- ✅ **FREE API** - No API key required (powered by Open-Meteo)

## 🌐 API

This app uses [Open-Meteo](https://open-meteo.com/) - a free, open-source weather API:
- ✅ No API key required
- ✅ No rate limits
- ✅ High-quality weather data
- ✅ CORS-enabled for web apps

## 🛠️ Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform
- **TypeScript** - Type-safe JavaScript
- **TanStack Query** - Data fetching & caching
- **Zustand** - State management
- **NativeWind** - Tailwind CSS for React Native
- **React Native Chart Kit** - Data visualization
- **Axios** - HTTP client

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on different platforms
npm run web      # Web browser
npm run android  # Android emulator
npm run ios      # iOS simulator (Mac only)
```

## 📁 Project Structure

```
weather-dashboard/
├── src/
│   ├── components/       # UI components
│   │   ├── WeatherCard.tsx
│   │   └── TemperatureChart.tsx
│   ├── services/        # API layer
│   │   └── weatherApi.ts
│   ├── store/           # State management
│   │   └── weatherStore.ts
│   └── types/           # TypeScript types
│       └── weather.ts
├── App.tsx              # Main app component
└── package.json
```

## 🎯 Key Implementation Details

### TanStack Query for Data Fetching
```typescript
const { data, isLoading, error } = useQuery({
  queryKey: ['weather', city],
  queryFn: () => weatherApi.getCurrentWeather(city),
  staleTime: 5 * 60 * 1000, // 5 minutes cache
});
```

### Zustand for State Management
```typescript
const { selectedCity, favorites, addFavorite } = useWeatherStore();
```

### NativeWind for Styling
```tsx
<View className="bg-blue-600 rounded-3xl p-6 shadow-lg">
  <Text className="text-white text-3xl font-bold">
    {data.name}
  </Text>
</View>
```

## 💡 Skills Demonstrated

- Component-based architecture
- Type-safe code with TypeScript
- Modern state management patterns
- API integration with error handling
- Data visualization
- Responsive UI design
- Clean code practices

## 👨‍💻 Author

**Afrar Anver**
- Email: afrar.anver@gmail.com
- LinkedIn: [linkedin.com/in/afrar-anver](https://www.linkedin.com/in/afrar-anver/)
- GitHub: [github.com/AfrarAnver](https://github.com/AfrarAnver)

## 📄 License

MIT License - Free to use for learning and portfolio purposes.