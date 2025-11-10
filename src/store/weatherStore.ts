import { create } from 'zustand';
import { City } from '../types/weather';

interface WeatherStore {
  selectedCity: City;
  favorites: City[];
  setSelectedCity: (city: City) => void;
  addFavorite: (city: City) => void;
  removeFavorite: (cityName: string) => void;
  isFavorite: (cityName: string) => boolean;
}

export const useWeatherStore = create<WeatherStore>((set, get) => ({
  selectedCity: { name: 'Colombo', country: 'LK' },
  favorites: [
    { name: 'Colombo', country: 'LK' },
    { name: 'London', country: 'GB' },
  ],
  
  setSelectedCity: (city) => set({ selectedCity: city }),
  
  addFavorite: (city) => set((state) => ({
    favorites: [...state.favorites, city]
  })),
  
  removeFavorite: (cityName) => set((state) => ({
    favorites: state.favorites.filter((city) => city.name !== cityName)
  })),
  
  isFavorite: (cityName) => {
    const state = get();
    return state.favorites.some((city) => city.name === cityName);
  },
}));