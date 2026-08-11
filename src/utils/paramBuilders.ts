import { WeatherFilters } from '../components/shared/weather';
import { fetchWeatherDashboardProductById } from '../services/operations/weatherDashboardAPI';

export type FetchParams = Parameters<
  typeof fetchWeatherDashboardProductById
>[0];

export const paramBuilders: Record<
  string,
  (productId: string, filters: WeatherFilters) => FetchParams
> = {
  date_hpa_utc_fcst: (id, filters) => ({
    productId: Number(id),
    date: filters.date,
    utc: filters.utcTime,
    hpa: filters.hpa !== undefined ? String(filters.hpa) : undefined,
    forecastHour:
      filters.forecastHour !== undefined
        ? String(filters.forecastHour)
        : undefined,
  }),

  date_city: (id, filters) => ({
    productId: Number(id),
    date: filters.date,
    cityName:
      filters.cityName !== undefined && filters.cityName !== null
        ? String(filters.cityName)
        : null,
  }),

  date_only: (id, filters) => ({
    productId: Number(id),
    date: filters.date,
  }),

  static_links: (id, filters) => ({
    productId: Number(id),
    date: filters.date,
  }),

  date_hpa_fcst: (id, filters) => ({
    productId: Number(id),
    date: filters.date,
    hpa: filters.hpa !== undefined ? String(filters.hpa) : undefined,
    forecastHour:
      filters.forecastHour !== undefined
        ? String(filters.forecastHour)
        : undefined,
  }),

  date_utc_fcst: (id, filters) => ({
    productId: Number(id),
    date: filters.date,
    utc: filters.utcTime,
    forecastHour:
      filters.forecastHour !== undefined
        ? String(filters.forecastHour)
        : undefined,
  }),

  date_fcst: (id, filters) => ({
    productId: Number(id),
    date: filters.date,
    forecastHour:
      filters.forecastHour !== undefined
        ? String(filters.forecastHour)
        : undefined,
  }),

  date_hpa: (id, filters) => ({
    productId: Number(id),
    date: filters.date,
    hpa: filters.hpa !== undefined ? String(filters.hpa) : undefined,
  }),
};
