import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { weatherApi } from './src/services/weatherApi';
import { useWeatherStore } from './src/store/weatherStore';
import { WeatherCard } from './src/components/WeatherCard';
import { TemperatureChart } from './src/components/TemperatureChart';

// Create a QueryClient instance
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function WeatherApp() {
  const { selectedCity, favorites, setSelectedCity, addFavorite, removeFavorite, isFavorite } =
    useWeatherStore();
  const [searchInput, setSearchInput] = useState('');

  // Fetch current weather using TanStack Query
  const {
    data: weatherData,
    isLoading: isWeatherLoading,
    error: weatherError,
    refetch: refetchWeather,
  } = useQuery({
    queryKey: ['weather', selectedCity.name],
    queryFn: () => weatherApi.getCurrentWeather(selectedCity.name),
  });

  // Fetch forecast data using TanStack Query
  const {
    data: forecastData,
    isLoading: isForecastLoading,
    error: forecastError,
  } = useQuery({
    queryKey: ['forecast', selectedCity.name],
    queryFn: () => weatherApi.getForecast(selectedCity.name),
  });

  const handleSearch = () => {
    if (searchInput.trim()) {
      setSelectedCity({ name: searchInput.trim(), country: '' });
      setSearchInput('');
    }
  };

  const handleSelectCity = (cityName: string, country: string) => {
    setSelectedCity({ name: cityName, country });
  };

  const handleAddFavorite = () => {
    if (weatherData) {
      addFavorite({ name: weatherData.name, country: weatherData.sys.country });
    }
  };

  const handleRemoveFavorite = () => {
    if (weatherData) {
      removeFavorite(weatherData.name);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e40af" />
      
      {/* Header */}
      <View className="bg-blue-700 px-4 py-6 shadow-lg">
        <Text className="text-white text-3xl font-bold mb-2">Weather Dashboard</Text>
        <Text className="text-blue-200 text-base">
          Real-time weather updates powered by OpenWeatherMap
        </Text>
      </View>

      <ScrollView className="flex-1 bg-gray-100">
        {/* Search Bar */}
        <View className="px-4 py-4 bg-white shadow-sm">
          <View className="flex-row items-center">
            <TextInput
              className="flex-1 bg-gray-100 rounded-full px-6 py-3 text-base text-gray-800"
              placeholder="Search city (e.g., London, Tokyo)..."
              placeholderTextColor="#9ca3af"
              value={searchInput}
              onChangeText={setSearchInput}
              onSubmitEditing={handleSearch}
            />
            <TouchableOpacity
              onPress={handleSearch}
              className="bg-blue-600 rounded-full px-6 py-3 ml-2"
            >
              <Text className="text-white font-semibold">Search</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Favorite Cities */}
        <View className="px-4 py-4">
          <Text className="text-gray-800 text-lg font-bold mb-3">Favorite Cities</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {favorites.map((city) => (
              <TouchableOpacity
                key={city.name}
                onPress={() => handleSelectCity(city.name, city.country)}
                className={`mr-3 px-6 py-3 rounded-full ${
                  selectedCity.name === city.name
                    ? 'bg-blue-600'
                    : 'bg-white border-2 border-gray-200'
                }`}
              >
                <Text
                  className={`font-semibold ${
                    selectedCity.name === city.name ? 'text-white' : 'text-gray-700'
                  }`}
                >
                  {city.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Main Content */}
        <View className="px-4">
          {isWeatherLoading ? (
            <View className="bg-white rounded-3xl p-12 items-center justify-center shadow-lg">
              <ActivityIndicator size="large" color="#2563eb" />
              <Text className="text-gray-600 text-base mt-4">Loading weather data...</Text>
            </View>
          ) : weatherError ? (
            <View className="bg-red-50 rounded-3xl p-6 shadow-lg">
              <Text className="text-red-800 text-xl font-bold mb-2">⚠️ Error</Text>
              <Text className="text-red-600 text-base mb-4">
                Unable to fetch weather data. Please check the city name and try again.
              </Text>
              <TouchableOpacity
                onPress={() => refetchWeather()}
                className="bg-red-600 rounded-full px-6 py-3 items-center"
              >
                <Text className="text-white font-semibold">Retry</Text>
              </TouchableOpacity>
            </View>
          ) : weatherData ? (
            <>
              <WeatherCard
                data={weatherData}
                onAddFavorite={handleAddFavorite}
                onRemoveFavorite={handleRemoveFavorite}
                isFavorite={isFavorite(weatherData.name)}
              />

              {isForecastLoading ? (
                <View className="bg-white rounded-3xl p-8 items-center justify-center shadow-lg">
                  <ActivityIndicator size="small" color="#2563eb" />
                  <Text className="text-gray-600 text-sm mt-2">Loading forecast...</Text>
                </View>
              ) : forecastError ? (
                <View className="bg-yellow-50 rounded-3xl p-4 shadow-lg">
                  <Text className="text-yellow-800 text-base">
                    Forecast data unavailable
                  </Text>
                </View>
              ) : forecastData ? (
                <TemperatureChart forecast={forecastData} />
              ) : null}
            </>
          ) : null}
        </View>

        {/* Footer */}
        <View className="px-4 py-8 items-center">
          <Text className="text-gray-500 text-sm text-center">
            Built with React Native, Expo & TypeScript
          </Text>
          <Text className="text-gray-400 text-xs text-center mt-2">
            TanStack Query • Zustand • NativeWind • Chart Kit
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WeatherApp />
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
});
