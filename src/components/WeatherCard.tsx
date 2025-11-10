import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { WeatherData } from '../types/weather';
import { getWeatherDescription, getWeatherEmoji } from '../services/weatherApi';

interface WeatherCardProps {
  data: WeatherData;
  onAddFavorite?: () => void;
  onRemoveFavorite?: () => void;
  isFavorite: boolean;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({
  data,
  onAddFavorite,
  onRemoveFavorite,
  isFavorite,
}) => {
  return (
    <View className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl p-6 shadow-lg mb-4">
      <View className="flex-row justify-between items-start mb-4">
        <View>
          <Text className="text-white text-3xl font-bold">
            {data.city.name}, {data.city.country}
          </Text>
          <Text className="text-blue-100 text-base mt-1">
            {new Date(data.current.time).toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'short',
              day: 'numeric',
            })}
          </Text>
        </View>
        <TouchableOpacity
          onPress={isFavorite ? onRemoveFavorite : onAddFavorite}
          className="bg-white/20 rounded-full px-4 py-2"
        >
          <Text className="text-white text-lg">
            {isFavorite ? '★' : '☆'}
          </Text>
        </TouchableOpacity>
      </View>

      <View className="flex-row items-center justify-between">
        <View>
          <Text className="text-white text-7xl font-bold">
            {Math.round(data.current.temperature_2m)}°
          </Text>
          <Text className="text-blue-100 text-lg mt-2">
            Feels like {Math.round(data.current.apparent_temperature)}°
          </Text>
        </View>
        <View className="items-center">
          <Text className="text-6xl mb-2">
            {getWeatherEmoji(data.current.weather_code)}
          </Text>
          <Text className="text-white text-xl font-semibold capitalize">
            {getWeatherDescription(data.current.weather_code)}
          </Text>
        </View>
      </View>

      <View className="flex-row justify-between mt-6 pt-6 border-t border-white/20">
        <View className="items-center">
          <Text className="text-blue-100 text-sm">Humidity</Text>
          <Text className="text-white text-xl font-bold mt-1">
            {data.current.relative_humidity_2m}%
          </Text>
        </View>
        <View className="items-center">
          <Text className="text-blue-100 text-sm">Wind</Text>
          <Text className="text-white text-xl font-bold mt-1">
            {Math.round(data.current.wind_speed_10m)} {data.current_units.wind_speed_10m}
          </Text>
        </View>
        <View className="items-center">
          <Text className="text-blue-100 text-sm">Pressure</Text>
          <Text className="text-white text-xl font-bold mt-1">
            {Math.round(data.current.pressure_msl)} hPa
          </Text>
        </View>
      </View>
    </View>
  );
};