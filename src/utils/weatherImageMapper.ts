import { WeatherImage } from '../components/shared/weather';

interface WeatherImageParams {
  filteredUrls: string[];
  baseUrl: string;
  date: string;
  utc: string;
  hpaLevels?: number[];
}

export const mapUrlsToWeatherImages = ({
  filteredUrls,
  baseUrl,
  date,
  utc,
  hpaLevels = [],
}: WeatherImageParams): WeatherImage[] => {
  return filteredUrls.map((url, index) => {
    const forecastMatch = url.match(/rf(\d+)/);
    const forecastTime = forecastMatch ? `day${forecastMatch[1]}` : 'unknown';

    let hpaLevel = hpaLevels.length > 0 ? hpaLevels[0] : 0;
    if (hpaLevels.length > 0) {
      const matchedHpa = hpaLevels.find((hpa) => url.includes(hpa.toString()));
      if (matchedHpa !== undefined) hpaLevel = matchedHpa;
    }

    const timestamp = new Date(`${date}T${utc}:00Z`).toISOString();

    return {
      id: `${index}-${forecastTime}-${hpaLevel}`,
      url,
      forecastTime,
      hpaLevel,
      timestamp,
      metadata: {},
    };
  });
};
