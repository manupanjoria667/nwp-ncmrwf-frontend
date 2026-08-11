import { apiConnector } from '../apiConnector_v2';
import { weatherDashboardEndpoints } from '../apis_v2';
import {
  WeatherDashboardProduct,
  WeatherDashboardResponse,
  WeatherDashboardDetailedProduct,
  WeatherDashboardDetailedProductResponse,
  WeatherDashboardProductSuggestion,
} from '../../components/shared/weather';
const {
  GET_ALL_WEATHER_DASHBOARD_PRODUCTS,
  GET_WEATHER_DASHBOARD_PRODUCT_BY_ID,
  GET_WEATHER_DASHBOARD_PRODUCT_SUGGESTIONS,
  GET_WEATHER_DASHBOARD_POPULAR_PRODUCT,
} = weatherDashboardEndpoints;

/**
 * Fetches all weather dashboard products from the API
 * @returns Promise<Array<WeatherDashboardProduct>> - Array of weather dashboard products or empty array on error
 * @throws Error when API request fails
 */
export const fetchAllWeatherDashboardProducts = async (): Promise<
  WeatherDashboardProduct[]
> => {
  try {
    const response = await apiConnector<WeatherDashboardResponse>(
      'GET',
      GET_ALL_WEATHER_DASHBOARD_PRODUCTS
    );

    // Validate response structure
    if (!response?.data?.products) {
      console.warn(
        'Weather dashboard API response missing expected data structure:',
        response
      );
      return [];
    }

    return response.data.products;
  } catch (error: any) {
    console.error('Error fetching weather dashboard products:', error);

    // Log additional error details for debugging
    if (error.response) {
      console.error('API Error Response:', {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
      });
    }

    return [];
  }
};

/**
 * Fetches a single weather dashboard product by ID
 * @param params { productId, date, utc, hpa, forecastHour, cityName? }
 * @returns Promise<WeatherDashboardProduct | null>
 */
export const fetchWeatherDashboardProductById = async (params: {
  productId: number;
  date: string;
  utc?: string;
  hpa?: string;
  forecastHour?: string;
  cityName?: string | null;
}): Promise<WeatherDashboardDetailedProduct | null> => {
  try {
    const response =
      await apiConnector<WeatherDashboardDetailedProductResponse>(
        'POST',
        GET_WEATHER_DASHBOARD_PRODUCT_BY_ID,
        params
      );

    if (!response?.data?.success || !response.data.product) {
      console.warn('Weather dashboard product not found:', response);
      return null;
    }

    return response.data.product;
  } catch (error: any) {
    console.error('Error fetching weather dashboard product by ID:', error);
    if (error.response) {
      console.error('API Error Response:', {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
      });
    }
    return null;
  }
};

/**
 * Fetches product suggestions based on search query
 * @param query - search term entered by user
 * @returns Promise<Array<WeatherDashboardProduct>> - Array of suggested products or empty array
 */
type SuggestionResponse =
  | WeatherDashboardProductSuggestion[]
  | { products: WeatherDashboardProductSuggestion[] };

export const fetchWeatherDashboardProductSuggestions = async (
  query: string
): Promise<WeatherDashboardProductSuggestion[]> => {
  try {
    let endpoint;

    endpoint = `${GET_WEATHER_DASHBOARD_PRODUCT_SUGGESTIONS}?q=${encodeURIComponent(query)}`;

    const response = await apiConnector<SuggestionResponse>('GET', endpoint);

    if (!response?.data) {
      console.warn('Suggestion API response missing expected data:', response);
      return [];
    }

    // ✅ Normalize
    if (Array.isArray(response.data)) {
      return response.data;
    } else {
      return response.data.products ?? [];
    }
  } catch (error: any) {
    console.error('Error fetching product suggestions:', error);

    if (error.response) {
      console.error('API Error Response:', {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
      });
    }

    return [];
  }
};

export const fetchWeatherDashboardPopularProduct = async (): Promise<
  WeatherDashboardProductSuggestion[]
> => {
  try {
    let endpoint;

    endpoint = GET_WEATHER_DASHBOARD_POPULAR_PRODUCT;

    const response = await apiConnector<SuggestionResponse>('GET', endpoint);

    if (!response?.data) {
      console.warn('Suggestion API response missing expected data:', response);
      return [];
    }

    // ✅ Normalize
    if (Array.isArray(response.data)) {
      return response.data;
    } else {
      return response.data.products ?? [];
    }
  } catch (error: any) {
    console.error('Error fetching product suggestions:', error);

    if (error.response) {
      console.error('API Error Response:', {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
      });
    }

    return [];
  }
};
