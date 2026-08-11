// Define the shape of a product (adjust according to your API response)
// export interface WeatherDashboardProduct {
//   id: string;
//   name: string;
//   description?: string;
//   [key: string]: any; // fallback for extra fields
// }

export interface WeatherDashboardProductSuggestion {
  product_id: number;
  product_name: string;
  product_alias: string | null;
  product_type: string;
  thumbnail_url: string;
  // tags: string[];
  // description: string;
  // score?: number;
}

export interface WeatherDashboardProduct {
  product_id: number;
  product_name: string;
  product_alias: string | null;
  product_type: string;
  base_url: string;
  description: string;
  thumbnail: string;
  tags: string[];
  static_links: string[];
  static_redirect: boolean;
  weather_model: string;
}

// Define API response type
export interface WeatherDashboardResponse {
  products: WeatherDashboardProduct[];
}

// Core product type
export interface WeatherDashboardDetailedProduct {
  product_id: number;
  product_name: string;
  product_alias: string;
  description: string;
  product_type: string;
  base_url: string;
  date_rule: {
    rule?: string;
    offset?: number;
    weekday?: string;
    include_time?: boolean;
    use_compact_date?: boolean;
    [key: string]: any; // allow flexible extra fields
  };
  params: {
    hpa?: number[];
    utc?: string[];
    forecast_hours?: {
      mode: string;
      step: number;
      values: number[];
    };
    cities?: string[];
    city_url?: string[];
    [key: string]: any; // allow flexible extra fields
  };
  static_links: string[];
  tags: string[];
  static_redirect?: boolean;
  urls: string[];
  weather_model: string;
}

// Response type
export interface WeatherDashboardDetailedProductResponse {
  success: boolean;
  product: WeatherDashboardDetailedProduct;
}

export interface WeatherProduct {
  id: string;
  name: string;
  type: string;
  description: string;
  thumbnail: string;
  images: WeatherImage[];
}

export interface WeatherImage {
  id: string;
  url: string;
  forecastTime: string;
  hpaLevel: number;
  timestamp: string;
  metadata: {
    precipitation?: number;
    temperature?: number;
    humidity?: number;
    pressure?: number;
    windSpeed?: number;
  };
}

export interface PlayMode {
  type: 'forecast' | 'hpa' | 'city';
  currentIndex: number;
  isPlaying: boolean;
  selectedHpa?: number; // Selected HPA level when type is 'forecast'
  selectedForecast?: string; // Selected forecast time when type is 'hpa'
  selectedCityName?: string;
}

export interface WeatherFilters {
  date: string;
  utcTime: string;
  [key: string]: string | number | undefined;
}

// Mock data for professional meteorological products
export const mockWeatherProducts: WeatherProduct[] = [
  {
    id: 'wind-forecast-global',
    name: 'Wind Forecast Global',
    type: 'Wind',
    description:
      'Global wind speed and direction forecast at different pressure levels',
    thumbnail:
      'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf0_850.png',
    images: [
      // 0 hrs
      {
        id: 'wind-global-pf0-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf0_200.png',
        forecastTime: '0 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { windSpeed: 85 },
      },
      {
        id: 'wind-global-pf0-500',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf0_500.png',
        forecastTime: '0 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { windSpeed: 45 },
      },
      {
        id: 'wind-global-pf0-700',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf0_700.png',
        forecastTime: '0 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { windSpeed: 25 },
      },
      {
        id: 'wind-global-pf0-850',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf0_850.png',
        forecastTime: '0 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { windSpeed: 15 },
      },
      // 24 hrs
      {
        id: 'wind-global-pf1-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf1_200.png',
        forecastTime: '24 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { windSpeed: 87 },
      },
      {
        id: 'wind-global-pf1-500',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf1_500.png',
        forecastTime: '24 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { windSpeed: 47 },
      },
      {
        id: 'wind-global-pf1-700',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf1_700.png',
        forecastTime: '24 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { windSpeed: 27 },
      },
      {
        id: 'wind-global-pf1-850',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf1_850.png',
        forecastTime: '24 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { windSpeed: 17 },
      },
      // 48 hrs
      {
        id: 'wind-global-pf2-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf2_200.png',
        forecastTime: '48 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-09T00:00:00Z',
        metadata: { windSpeed: 90 },
      },
      {
        id: 'wind-global-pf2-500',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf2_500.png',
        forecastTime: '48 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-09T00:00:00Z',
        metadata: { windSpeed: 50 },
      },
      {
        id: 'wind-global-pf2-700',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf2_700.png',
        forecastTime: '48 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-09T00:00:00Z',
        metadata: { windSpeed: 30 },
      },
      {
        id: 'wind-global-pf2-850',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf2_850.png',
        forecastTime: '48 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-09T00:00:00Z',
        metadata: { windSpeed: 20 },
      },
      // 72 hrs
      {
        id: 'wind-global-pf3-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf3_200.png',
        forecastTime: '72 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-10T00:00:00Z',
        metadata: { windSpeed: 92 },
      },
      {
        id: 'wind-global-pf3-500',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf3_500.png',
        forecastTime: '72 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-10T00:00:00Z',
        metadata: { windSpeed: 52 },
      },
      {
        id: 'wind-global-pf3-700',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf3_700.png',
        forecastTime: '72 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-10T00:00:00Z',
        metadata: { windSpeed: 32 },
      },
      {
        id: 'wind-global-pf3-850',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf3_850.png',
        forecastTime: '72 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-10T00:00:00Z',
        metadata: { windSpeed: 22 },
      },
      // 96 hrs
      {
        id: 'wind-global-pf4-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf4_200.png',
        forecastTime: '96 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-11T00:00:00Z',
        metadata: { windSpeed: 88 },
      },
      {
        id: 'wind-global-pf4-500',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf4_500.png',
        forecastTime: '96 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-11T00:00:00Z',
        metadata: { windSpeed: 48 },
      },
      {
        id: 'wind-global-pf4-700',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf4_700.png',
        forecastTime: '96 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-11T00:00:00Z',
        metadata: { windSpeed: 28 },
      },
      {
        id: 'wind-global-pf4-850',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf4_850.png',
        forecastTime: '96 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-11T00:00:00Z',
        metadata: { windSpeed: 18 },
      },
      // 144 hrs
      {
        id: 'wind-global-pf6-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf6_200.png',
        forecastTime: '144 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-13T00:00:00Z',
        metadata: { windSpeed: 84 },
      },
      {
        id: 'wind-global-pf6-500',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf6_500.png',
        forecastTime: '144 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-13T00:00:00Z',
        metadata: { windSpeed: 44 },
      },
      {
        id: 'wind-global-pf6-700',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf6_700.png',
        forecastTime: '144 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-13T00:00:00Z',
        metadata: { windSpeed: 24 },
      },
      {
        id: 'wind-global-pf6-850',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf6_850.png',
        forecastTime: '144 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-13T00:00:00Z',
        metadata: { windSpeed: 14 },
      },
      // 168 hrs
      {
        id: 'wind-global-pf7-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf7_200.png',
        forecastTime: '168 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-14T00:00:00Z',
        metadata: { windSpeed: 80 },
      },
      {
        id: 'wind-global-pf7-500',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf7_500.png',
        forecastTime: '168 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-14T00:00:00Z',
        metadata: { windSpeed: 40 },
      },
      {
        id: 'wind-global-pf7-700',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf7_700.png',
        forecastTime: '168 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-14T00:00:00Z',
        metadata: { windSpeed: 20 },
      },
      {
        id: 'wind-global-pf7-850',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf7_850.png',
        forecastTime: '168 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-14T00:00:00Z',
        metadata: { windSpeed: 10 },
      },
    ],
  },
  {
    id: 'wind-forecast-regional',
    name: 'Wind Forecast Regional',
    type: 'Wind',
    description:
      'Regional wind analysis for local weather patterns and aviation forecasts',
    thumbnail:
      'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf0_850.png',
    images: [
      // 0 hrs
      {
        id: 'wind-regional-pf0-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf0_200.png',
        forecastTime: '0 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { windSpeed: 85 },
      },
      {
        id: 'wind-regional-pf0-500',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf0_500.png',
        forecastTime: '0 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { windSpeed: 45 },
      },
      {
        id: 'wind-regional-pf0-700',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf0_700.png',
        forecastTime: '0 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { windSpeed: 25 },
      },
      {
        id: 'wind-regional-pf0-850',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf0_850.png',
        forecastTime: '0 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { windSpeed: 15 },
      },
      // 24 hrs
      {
        id: 'wind-regional-pf1-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf1_200.png',
        forecastTime: '24 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { windSpeed: 87 },
      },
      {
        id: 'wind-regional-pf1-500',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf1_500.png',
        forecastTime: '24 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { windSpeed: 47 },
      },
      {
        id: 'wind-regional-pf1-700',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf1_700.png',
        forecastTime: '24 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { windSpeed: 27 },
      },
      {
        id: 'wind-regional-pf1-850',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf1_850.png',
        forecastTime: '24 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { windSpeed: 17 },
      },
      // 48 hrs
      {
        id: 'wind-regional-pf2-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf2_200.png',
        forecastTime: '48 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-09T00:00:00Z',
        metadata: { windSpeed: 90 },
      },
      {
        id: 'wind-regional-pf2-500',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf2_500.png',
        forecastTime: '48 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-09T00:00:00Z',
        metadata: { windSpeed: 50 },
      },
      {
        id: 'wind-regional-pf2-700',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf2_700.png',
        forecastTime: '48 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-09T00:00:00Z',
        metadata: { windSpeed: 30 },
      },
      {
        id: 'wind-regional-pf2-850',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf2_850.png',
        forecastTime: '48 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-09T00:00:00Z',
        metadata: { windSpeed: 20 },
      },
      // 72 hrs
      {
        id: 'wind-regional-pf3-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf3_200.png',
        forecastTime: '72 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-10T00:00:00Z',
        metadata: { windSpeed: 92 },
      },
      {
        id: 'wind-regional-pf3-500',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf3_500.png',
        forecastTime: '72 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-10T00:00:00Z',
        metadata: { windSpeed: 52 },
      },
      {
        id: 'wind-regional-pf3-700',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf3_700.png',
        forecastTime: '72 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-10T00:00:00Z',
        metadata: { windSpeed: 32 },
      },
      {
        id: 'wind-regional-pf3-850',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/UM-Reg4Km/Wind-Forecast/reg_pf3_850.png',
        forecastTime: '72 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-10T00:00:00Z',
        metadata: { windSpeed: 22 },
      },
    ],
  },
  {
    id: 'wind-forecast-upper-level',
    name: 'Wind Forecast Upper Level',
    type: 'Wind',
    description:
      'Upper level wind patterns for jet stream analysis and high altitude forecasts',
    thumbnail:
      'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf1_200.png',
    images: [
      {
        id: 'wind-upper-pf0-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf0_200.png',
        forecastTime: '0 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { windSpeed: 85 },
      },
      {
        id: 'wind-upper-pf1-200',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf1_200.png',
        forecastTime: '24 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { windSpeed: 90 },
      },
    ],
  },
  // Rain Products
  {
    id: 'rain-forecast-global',
    name: 'Rain Forecast Global',
    type: 'Rain',
    description:
      'Global rainfall forecast and precipitation patterns for meteorological analysis',
    thumbnail:
      'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf1.png',
    images: [
      {
        id: 'rain-global-rf0',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf0.png',
        forecastTime: '0 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { precipitation: 2.5 },
      },
      {
        id: 'rain-global-rf1',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf1.png',
        forecastTime: '24 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { precipitation: 5.2 },
      },
      {
        id: 'rain-global-rf2',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf2.png',
        forecastTime: '48 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-09T00:00:00Z',
        metadata: { precipitation: 8.1 },
      },
      {
        id: 'rain-global-rf3',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf3.png',
        forecastTime: '72 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-10T00:00:00Z',
        metadata: { precipitation: 12.4 },
      },
      {
        id: 'rain-global-rf4',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf4.png',
        forecastTime: '96 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-11T00:00:00Z',
        metadata: { precipitation: 15.0 },
      },
      {
        id: 'rain-global-rf6',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf6.png',
        forecastTime: '144 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-13T00:00:00Z',
        metadata: { precipitation: 18.5 },
      },
      {
        id: 'rain-global-rf7',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf7.png',
        forecastTime: '168 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-14T00:00:00Z',
        metadata: { precipitation: 21.2 },
      },
    ],
  },
  {
    id: 'rain-forecast-regional',
    name: 'Rain Forecast Regional',
    type: 'Rain',
    description:
      'Regional precipitation analysis and local weather patterns for agricultural and flood forecasting',
    thumbnail:
      'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf2.png',
    images: [
      {
        id: 'rain-regional-rf2',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf2.png',
        forecastTime: '24 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { precipitation: 5.2 },
      },
      {
        id: 'rain-regional-rf4',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf4.png',
        forecastTime: '72 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-10T00:00:00Z',
        metadata: { precipitation: 12.4 },
      },
    ],
  },
  {
    id: 'rain-forecast-accumulated',
    name: 'Rain Forecast Accumulated',
    type: 'Rain',
    description:
      'Accumulated rainfall totals for flood monitoring and water resource management',
    thumbnail:
      'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf3.png',
    images: [
      {
        id: 'rain-accum-rf1',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf1.png',
        forecastTime: '0 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { precipitation: 2.5 },
      },
      {
        id: 'rain-accum-rf3',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf3.png',
        forecastTime: '48 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-09T00:00:00Z',
        metadata: { precipitation: 8.1 },
      },
      {
        id: 'rain-accum-rf4',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf4.png',
        forecastTime: '72 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-10T00:00:00Z',
        metadata: { precipitation: 12.4 },
      },
    ],
  },
  {
    id: 'meteogram',
    name: 'Meteogram',
    type: 'Surface',
    description:
      'Time series weather charts showing multiple parameters at specific locations',
    thumbnail:
      'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf0_850.png',
    images: [
      {
        id: 'meteogram-1',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf0_850.png',
        forecastTime: '0 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { temperature: 22, windSpeed: 12, pressure: 1013 },
      },
      {
        id: 'meteogram-2',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf1_850.png',
        forecastTime: '24 hrs',
        hpaLevel: 850,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { temperature: 25, windSpeed: 15, pressure: 1010 },
      },
    ],
  },
  {
    id: 'extended',
    name: 'Extended Forecast',
    type: 'Extended',
    description:
      'Extended range weather forecasts up to 15 days with multiple pressure levels',
    thumbnail:
      'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf0_500.png',
    images: [
      {
        id: 'extended-1',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf0_500.png',
        forecastTime: '0 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { pressure: 1015, windSpeed: 45 },
      },
      {
        id: 'extended-2',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Wind-Forecast/pf1_500.png',
        forecastTime: '24 hrs',
        hpaLevel: 500,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { pressure: 1012, windSpeed: 50 },
      },
    ],
  },
  {
    id: 'ensemble',
    name: 'Ensemble Forecast',
    type: 'Ensemble',
    description:
      'Probabilistic weather forecasts using ensemble methods with uncertainty analysis',
    thumbnail:
      'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-08/12-km-ENSEMBLE-Outputs/Geo-potential-Height/geopht200-day0.png',
    images: [
      {
        id: 'ensemble-1',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-08/12-km-ENSEMBLE-Outputs/Geo-potential-Height/geopht200-day0.png',
        forecastTime: '0 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { pressure: 1010, windSpeed: 85 },
      },
      {
        id: 'ensemble-2',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-08/12-km-ENSEMBLE-Outputs/Geo-potential-Height/geopht200-day2.png',
        forecastTime: '24 hrs',
        hpaLevel: 200,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { pressure: 1008, windSpeed: 90 },
      },
    ],
  },
  {
    id: 'observations',
    name: 'Observations',
    type: 'Observations',
    description:
      'Real-time weather observations and measurements from surface stations',
    thumbnail:
      'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf1.png',
    images: [
      {
        id: 'obs-1',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf1.png',
        forecastTime: '0 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { precipitation: 2.5, pressure: 1005, temperature: 28 },
      },
      {
        id: 'obs-2',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-07/00/NCUM-Outputs/Rain-Forecast/rf2.png',
        forecastTime: '24 hrs',
        hpaLevel: 1000,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { precipitation: 5.2, pressure: 1002, temperature: 30 },
      },
    ],
  },
  {
    id: 'special-products',
    name: 'Service For Neighbouring Regions',
    type: 'Special',
    description:
      'Specialized meteorological products including severe weather analysis',
    thumbnail:
      'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-08/00/Afro-Asia/Wind-Forecast/aa_ana200.png',
    images: [
      {
        id: 'special-1',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-08/00/Afro-Asia/Wind-Forecast/aa_ana200.png',
        forecastTime: '0 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { windSpeed: 25, pressure: 1012 },
      },
      {
        id: 'special-2',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-08/00/Afro-Asia/Wind-Forecast/aa_1fcst200.png',
        forecastTime: '24 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { windSpeed: 30, pressure: 1009 },
      },
    ],
  },
  {
    id: 'sub-daily-charts',
    name: 'Sub Daily charts',
    type: 'Special',
    description:
      'Specialized meteorological products including severe weather analysis',
    thumbnail:
      'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-08/00/UM-Reg4Km/Severe-Weather-Warning/NCMRWFregfcst_WINDGUST_evolution24.png',
    images: [
      {
        id: 'subdaily-1',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-08/00/UM-Reg4Km/Severe-Weather-Warning/NCMRWFregfcst_WINDGUST_evolution24.png',
        forecastTime: '0 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-07T00:00:00Z',
        metadata: { windSpeed: 25, pressure: 1012 },
      },
      {
        id: 'subdaily-2',
        url: 'https://nwp.ncmrwf.gov.in/Data/mihir/2025-08-08/00/UM-Reg4Km/Severe-Weather-Warning/NCMRWFregfcst_WINDGUST_evolution48.png',
        forecastTime: '24 hrs',
        hpaLevel: 700,
        timestamp: '2025-08-08T00:00:00Z',
        metadata: { windSpeed: 30, pressure: 1009 },
      },
    ],
  },
];
