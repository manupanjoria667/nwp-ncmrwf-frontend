import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { WeatherFilters, PlayMode } from '../components/shared/weather';
import { WeatherImagePlayer } from '../components/core/WeatherDashboard/WeatherImagePlayer';
import { Button } from '../components/ui/button';

import { ArrowLeft, Menu, X } from 'lucide-react';
import { fetchWeatherDashboardProductById } from '../services/operations/weatherDashboardAPI';
import { WeatherDashboardDetailedProduct } from '../components/shared/weather';
import { mapUrlsToWeatherImages } from '../utils/weatherImageMapper';
import { paramBuilders } from '../utils/paramBuilders';
import { FetchParams } from '../utils/paramBuilders';
import { WeatherImage } from '../components/shared/weather';
import { ProductSidebar } from '../components/core/WeatherDashboard/ProductSidebar';
import { getDefaultPlayMode } from '../utils/playModeHelper';
// --- MAIN PAGE COMPONENT ---

export default function ProductDetail() {
  const { productId, productType } = useParams<{
    productId: string;
    productType: string;
  }>();
  const navigate = useNavigate();
  const [product, setProduct] =
    useState<WeatherDashboardDetailedProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<WeatherFilters>({
    date: new Date().toISOString().split('T')[0],
    utcTime: '00',
  });
  const [playMode, setPlayMode] = useState<PlayMode>(
    getDefaultPlayMode(productType)
  );
  // const [playMode, setPlayMode] = useState<PlayMode>({
  //   type: 'hpa',
  //   currentIndex: 0,
  //   isPlaying: false,
  //   selectedHpa: undefined,
  //   selectedForecast: undefined,
  //   selectedCityName: undefined,
  // });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (!productId || !productType) return;

    const loadProduct = async () => {
      try {
        setLoading(true);

        const mergedFilters: WeatherFilters = {
          ...filters,
          hpa: playMode.selectedHpa,
          forecastHour: playMode.selectedForecast,
          cityName: playMode.selectedCityName,
        };

        const buildParams =
          paramBuilders[productType] ||
          ((id: string, f: WeatherFilters): FetchParams => ({
            productId: Number(id),
            date: f.date,
            utc: f.utcTime,
            hpa: f.hpa !== undefined ? String(f.hpa) : undefined,
            forecastHour:
              f.forecastHour !== undefined ? String(f.forecastHour) : undefined,
            cityName: f.cityName !== undefined ? String(f.cityName) : undefined,
          }));

        const params = buildParams(productId, mergedFilters);
        const result = await fetchWeatherDashboardProductById(params);
        setProduct(result);
      } catch (error) {
        console.error('Error fetching product:', error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [
    productId,
    productType,
    filters,
    playMode.type,
    playMode.selectedHpa,
    playMode.selectedForecast,
    playMode.selectedCityName,
  ]);

  const handleDateChange = useCallback((date: string) => {
    setFilters((prev) => ({ ...prev, date }));
  }, []);

  const handleTimeChange = useCallback((utcTime: string) => {
    setFilters((prev) => ({ ...prev, utcTime }));
  }, []);

  const handlePlayModeChange = useCallback((newPlayMode: PlayMode) => {
    setPlayMode(newPlayMode);
  }, []);

  const handleHpaChange = useCallback((hpa: string) => {
    const hpaValue = parseInt(hpa);
    setPlayMode((prev) => ({
      ...prev,
      selectedHpa: hpaValue,
      currentIndex: 0,
      isPlaying: false,
    }));
  }, []);

  const handleForecastChange = useCallback((forecast: string) => {
    setPlayMode((prev) => ({
      ...prev,
      selectedForecast: forecast,
      currentIndex: 0,
      isPlaying: false,
    }));
  }, []);

  const handleCityChange = useCallback((city: string) => {
    setPlayMode((prev) => ({
      ...prev,
      selectedCityName: city,
      currentIndex: 0,
      isPlaying: false,
    }));
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const weatherImages: WeatherImage[] = useMemo(() => {
    if (!product?.urls) return [];
    return mapUrlsToWeatherImages({
      filteredUrls: product.urls,
      baseUrl: product.base_url,
      date: filters.date,
      utc: filters.utcTime,
      hpaLevels: product.params?.hpa || [],
    });
  }, [product, filters.date, filters.utcTime]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-600">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-semibold text-slate-900">
            Product Not Found
          </h1>
          <p className="mb-6 text-slate-600">
            The requested weather product could not be found.
          </p>
          <Link to="/" className="text-blue-600 underline hover:text-blue-700">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-slate-50">
      <div className="flex items-center justify-between bg-orange-500 px-4 py-3 lg:hidden">
        <div className="flex items-center text-sm text-white">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/')}
            className="mr-2 p-1 text-white hover:bg-white/10"
          >
            <ArrowLeft className="size-4" />
          </Button>
          <span className="font-medium">Product Detail</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleSidebar}
          className="p-1 text-white hover:bg-white/10"
        >
          {isSidebarOpen ? (
            <X className="size-5" />
          ) : (
            <Menu className="size-5" />
          )}
        </Button>
      </div>

      <div className="relative flex flex-1 overflow-hidden">
        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <div className="h-full flex-1">
          <WeatherImagePlayer
            images={weatherImages}
            playMode={playMode}
            onPlayModeChange={handlePlayModeChange}
            baseUrl={product.base_url}
            product={product}
          />
        </div>

        <ProductSidebar
          product={product}
          filters={filters}
          // playMode={playMode}
          isSidebarOpen={isSidebarOpen}
          onDateChange={handleDateChange}
          onTimeChange={handleTimeChange}
          onPlayModeChange={handlePlayModeChange}
          onHpaChange={handleHpaChange}
          onForecastChange={handleForecastChange}
          onCityChange={handleCityChange}
          playModeType={playMode.type}
          selectedHpa={playMode.selectedHpa}
          selectedForecast={playMode.selectedForecast}
          selectedCityName={playMode.selectedCityName}
        />
      </div>
    </div>
  );
}
