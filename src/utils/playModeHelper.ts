// utils/playModeHelper.ts
import { PlayMode } from '../components/shared/weather';

export function getDefaultPlayMode(productType?: string): PlayMode {
  if (!productType) {
    return { type: 'hpa', currentIndex: 0, isPlaying: false };
  }

  if (productType.includes('hpa')) {
    return {
      type: 'hpa',
      currentIndex: 0,
      isPlaying: false,
      selectedHpa: undefined,
    };
  }

  if (productType.includes('fcst')) {
    return {
      type: 'forecast',
      currentIndex: 0,
      isPlaying: false,
      selectedForecast: undefined,
    };
  }

  if (productType.includes('city')) {
    return {
      type: 'city',
      currentIndex: 4,
      isPlaying: false,
      selectedCityName: undefined,
    };
  }

  // fallback
  return { type: 'hpa', currentIndex: 0, isPlaying: false };
}
