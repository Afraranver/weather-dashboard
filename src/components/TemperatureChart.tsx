import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { ForecastData } from '../types/weather';

interface TemperatureChartProps {
  forecast: ForecastData;
}

export const TemperatureChart: React.FC<TemperatureChartProps> = ({ forecast }) => {
  const screenWidth = Dimensions.get('window').width - 32;

  // Take every 3rd hour to show 8 points (24 hours / 3)
  const temperatures = forecast.hourly.temperature_2m
    .filter((_, index) => index % 3 === 0)
    .slice(0, 8)
    .map((temp) => Math.round(temp));

  const labels = forecast.hourly.time
    .filter((_, index) => index % 3 === 0)
    .slice(0, 8)
    .map((time) => {
      const date = new Date(time);
      return date.getHours() + ':00';
    });

  const allTemperatures = forecast.hourly.temperature_2m.map((temp) => Math.round(temp));

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#4c669f',
    backgroundGradientTo: '#3b5998',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#ffa726',
    },
  };

  return (
    <View className="bg-white rounded-3xl p-4 shadow-lg mb-4">
      <Text className="text-gray-800 text-xl font-bold mb-4">
        24-Hour Forecast
      </Text>
      <LineChart
        data={{
          labels: labels,
          datasets: [
            {
              data: temperatures,
            },
          ],
        }}
        width={screenWidth - 32}
        height={220}
        chartConfig={chartConfig}
        bezier
        style={{
          borderRadius: 16,
        }}
        withInnerLines={false}
        withOuterLines={true}
        withVerticalLabels={true}
        withHorizontalLabels={true}
      />
      <View className="flex-row justify-between mt-4">
        <View className="items-center">
          <Text className="text-gray-500 text-sm">Min Temp</Text>
          <Text className="text-gray-800 text-2xl font-bold">
            {Math.min(...allTemperatures)}°
          </Text>
        </View>
        <View className="items-center">
          <Text className="text-gray-500 text-sm">Max Temp</Text>
          <Text className="text-gray-800 text-2xl font-bold">
            {Math.max(...allTemperatures)}°
          </Text>
        </View>
        <View className="items-center">
          <Text className="text-gray-500 text-sm">Avg Temp</Text>
          <Text className="text-gray-800 text-2xl font-bold">
            {Math.round(
              allTemperatures.reduce((a, b) => a + b, 0) / allTemperatures.length
            )}
            °
          </Text>
        </View>
      </View>
    </View>
  );
};