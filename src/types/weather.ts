export interface WeatherData {
  city: {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
    pressure_msl: number;
  };
  current_units: {
    temperature_2m: string;
    wind_speed_10m: string;
    pressure_msl: string;
  };
}

export interface ForecastData {
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
  };
  hourly_units: {
    temperature_2m: string;
  };
}

export interface City {
  name: string;
  country: string;
}

export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  country_code: string;
  admin1?: string;
}