import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WeatherDashboardDetailedProduct } from '../../shared/weather';
import { WeatherFilters } from '../../shared/weather';
import { PlayMode } from '../../shared/weather';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../ui/select';
import { cn } from '../../lib/utils';
import { Button } from '../../ui/button';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent } from '../../ui/tooltip';

interface ProductSidebarProps {
  product: WeatherDashboardDetailedProduct;
  filters: WeatherFilters;
  playModeType: 'forecast' | 'hpa' | 'city';
  selectedHpa?: number;
  selectedForecast?: string;
  selectedCityName?: string;
  isSidebarOpen: boolean;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
  onPlayModeChange: (mode: PlayMode) => void;
  onHpaChange: (hpa: string) => void;
  onForecastChange: (forecast: string) => void;
  onCityChange: (city: string) => void;
}

export const ProductSidebar: React.FC<ProductSidebarProps> = React.memo(
  ({
    product,
    filters,
    playModeType,
    selectedHpa,
    selectedForecast,
    selectedCityName,
    isSidebarOpen,
    onDateChange,
    onTimeChange,
    onPlayModeChange,
    onHpaChange,
    onForecastChange,
    onCityChange,
  }) => {
    const navigate = useNavigate();
    const availableHpaLevels = [...new Set(product.params?.hpa || [])].sort(
      (a, b) => b - a
    );
    const availableForecastTimes = [
      ...(product.params?.forecast_hours?.values || []),
    ];
    const availableCityNames = [...(product.params?.cities || [])];

    const createDate = () => {
      const dateRule = product?.date_rule;

      // Handle null or empty object cases
      if (!dateRule || Object.keys(dateRule).length === 0) {
        console.log('No date rule found');
        return [];
      }

      const rule = dateRule?.rule?.toLowerCase();
      const offset = dateRule?.offset || 0;
      const weekday = dateRule?.weekday?.toUpperCase();

      const today = new Date();
      const results: string[] = [];

      if (rule === 'daily') {
        // Today (with offset)
        const currentDate = new Date(today);
        currentDate.setDate(today.getDate() - offset);

        // Yesterday
        const yesterday = new Date(currentDate);
        yesterday.setDate(currentDate.getDate() - 1);

        results.push(currentDate.toISOString().split('T')[0]);
        results.push(yesterday.toISOString().split('T')[0]);
      }

      if (rule === 'weekly' && weekday) {
        const targetWeekday = [
          'SUN',
          'MON',
          'TUE',
          'WED',
          'THU',
          'FRI',
          'SAT',
        ].indexOf(weekday);

        let current = new Date(today);
        current.setDate(current.getDate() - offset);

        // Move backwards to find the most recent target weekday
        while (current.getDay() !== targetWeekday) {
          current.setDate(current.getDate() - 1);
        }

        // Collect last 4 weeks
        for (let i = 0; i < 4; i++) {
          results.push(current.toISOString().split('T')[0]);
          current.setDate(current.getDate() - 7); // Go back 1 week
        }
      }

      console.log('Generated Dates -> ', results);
      return results;
    };

    const availableDates = createDate();

    // We create a partial playMode object internally for simplicity in the onClick handlers
    const partialPlayMode = {
      type: playModeType,
      selectedHpa,
      selectedForecast,
      selectedCityName,
    };

    const getProductTypeFlags = (productType: string) => {
      return {
        date: productType.includes('date'),
        forecast: productType.includes('fcst'),
        hpa: productType.includes('hpa'),
        utc: productType.includes('utc'),
        city: productType.includes('city'),
      };
    };

    return (
      <div
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex h-full w-80 transform flex-col overflow-y-auto border-l border-slate-600 bg-[#003244] transition-transform duration-300 ease-in-out lg:static lg:h-auto lg:transform-none xl:w-96',
          isSidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        )}
      >
        <div className="h-full">
          <div className="hidden border-b border-slate-600 p-6 lg:block">
            <Button
              onClick={() => navigate('/')}
              className="w-full justify-start border-slate-500 bg-transparent text-white hover:bg-slate-600"
            >
              <ArrowLeft className="mr-2 size-4" /> Back to Dashboard
            </Button>
          </div>
          <div className="border-b border-slate-600 p-6">
            <h2 className="mb-1 text-lg font-semibold capitalize text-white">
              {product?.product_alias?.replace(/-/g, ' ') || 'No Name'}
            </h2>
            <p className="text-sm capitalize text-slate-300">
              {product.description}
            </p>
          </div>
          {(getProductTypeFlags(product?.product_type).forecast ||
            getProductTypeFlags(product?.product_type).hpa ||
            getProductTypeFlags(product?.product_type).city ||
            getProductTypeFlags(product?.product_type).date ||
            getProductTypeFlags(product?.product_type).utc) && (
            <div className="border-b border-slate-600 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-white">Filters</h3>

                {/* Reset Filters Icon */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => {
                        onDateChange(new Date().toISOString().split('T')[0]);
                        onTimeChange('00');
                        onPlayModeChange({
                          ...partialPlayMode,
                          type: playModeType,
                          selectedHpa: undefined,
                          selectedForecast: undefined,
                          selectedCityName: undefined,
                          currentIndex: 0,
                          isPlaying: false,
                        });
                      }}
                      className="rounded p-1 transition hover:bg-slate-700"
                    >
                      <RotateCcw className="size-4 text-white" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent
                    side="left"
                    className="border-white bg-red-600 text-white"
                  >
                    Reset all filters
                  </TooltipContent>
                </Tooltip>
              </div>

              <div className="space-y-3">
                <div className="space-y-3">
                  {getProductTypeFlags(product?.product_type).date && (
                    <div>
                      <Label
                        htmlFor="date"
                        className="mb-1 block text-xs font-medium text-slate-300"
                      >
                        Date
                      </Label>

                      <select
                        id="date"
                        value={filters.date}
                        onChange={(e) => onDateChange(e.target.value)}
                        className="h-9 w-full rounded-lg border border-slate-500 bg-white px-2 text-sm text-slate-800 shadow-sm transition duration-200 hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      >
                        {availableDates.map((d) => (
                          <option key={d} value={d} className="text-slate-700">
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                {getProductTypeFlags(product?.product_type).utc && (
                  <div>
                    <Label
                      htmlFor="time"
                      className="mb-1 block text-xs font-medium text-white"
                    >
                      UTC Time
                    </Label>
                    <Select
                      value={filters.utcTime}
                      onValueChange={(value) => onTimeChange(value)}
                    >
                      <SelectTrigger className="h-8 w-full border-slate-500 bg-white text-sm focus:border-blue-400 focus:ring-blue-400">
                        <SelectValue placeholder="Select UTC Time" />
                      </SelectTrigger>
                      <SelectContent className="border-slate-500 bg-white">
                        <SelectItem value="00">00 UTC</SelectItem>
                        <SelectItem value="12">12 UTC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            </div>
          )}
          {(getProductTypeFlags(product?.product_type).forecast ||
            getProductTypeFlags(product?.product_type).hpa ||
            getProductTypeFlags(product?.product_type).city) && (
            <div className="border-b border-slate-600 p-6">
              <>
                <h3 className="mb-3 text-sm font-medium text-white">
                  Play Mode
                </h3>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    {availableHpaLevels.length > 1 && (
                      <Button
                        onClick={() =>
                          onPlayModeChange({
                            ...partialPlayMode,
                            type: 'hpa',
                            currentIndex: 0,
                            isPlaying: false,
                          })
                        }
                        className="flex-1 border-slate-500 bg-slate-600 text-xs text-white hover:bg-slate-500"
                      >
                        hPa
                      </Button>
                    )}
                    {availableForecastTimes.length > 1 && (
                      <Button
                        onClick={() =>
                          onPlayModeChange({
                            ...partialPlayMode,
                            type: 'forecast',
                            currentIndex: 0,
                            isPlaying: false,
                          })
                        }
                        className="flex-1 border-slate-500 bg-slate-600 text-xs text-white hover:bg-slate-500"
                      >
                        Forecast Hours
                      </Button>
                    )}
                    {availableCityNames.length > 1 && (
                      <Button
                        onClick={() =>
                          onPlayModeChange({
                            ...partialPlayMode,
                            type: 'city',
                            currentIndex: 0,
                            isPlaying: false,
                          })
                        }
                        className="flex-1 border-slate-500 bg-slate-600 text-xs text-white hover:bg-slate-500"
                      >
                        City
                      </Button>
                    )}
                  </div>
                  {playModeType === 'hpa' && availableHpaLevels.length > 1 && (
                    <Select
                      value={selectedHpa ? String(selectedHpa) : 'all'}
                      onValueChange={(value) =>
                        value === 'all'
                          ? onPlayModeChange({
                              ...partialPlayMode,
                              type: 'hpa',
                              selectedHpa: undefined,
                              currentIndex: 0,
                              isPlaying: false,
                            })
                          : onHpaChange(value)
                      }
                    >
                      <SelectTrigger className="h-8 w-full border-slate-500 bg-white text-sm focus:border-blue-400 focus:ring-blue-400">
                        <SelectValue placeholder="Select HPA Level" />
                      </SelectTrigger>
                      <SelectContent className="border-slate-500 bg-white">
                        <SelectItem value="all">
                          {selectedHpa
                            ? 'Back to All hPa Levels'
                            : 'Select hPa Levels'}
                        </SelectItem>
                        {availableHpaLevels.map((hpa) => (
                          <SelectItem key={hpa} value={String(hpa)}>
                            {hpa} hPa
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                  {playModeType === 'forecast' &&
                    availableForecastTimes.length > 1 && (
                      <Select
                        value={selectedForecast || 'all'}
                        onValueChange={(value) =>
                          value === 'all'
                            ? onPlayModeChange({
                                ...partialPlayMode,
                                type: 'forecast',
                                selectedForecast: undefined,
                                currentIndex: 0,
                                isPlaying: false,
                              })
                            : onForecastChange(value)
                        }
                      >
                        <SelectTrigger className="h-8 w-full border-slate-500 bg-white text-sm focus:border-blue-400 focus:ring-blue-400">
                          <SelectValue placeholder="Select Forecast" />
                        </SelectTrigger>
                        <SelectContent className="border-slate-500 bg-white">
                          <SelectItem value="all">
                            {selectedForecast === undefined
                              ? 'Select Forecast Hours'
                              : 'Back to All Forecast Hours'}
                          </SelectItem>
                          {availableForecastTimes.map((time) => (
                            <SelectItem key={time} value={String(time)}>
                              {time * 24} HR
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}

                  {playModeType === 'city' && availableCityNames.length > 1 && (
                    <Select
                      value={selectedCityName || 'all'}
                      onValueChange={(value) =>
                        value === 'all'
                          ? onPlayModeChange({
                              ...partialPlayMode,
                              type: 'city',
                              selectedCityName: undefined,
                              currentIndex: 0,
                              isPlaying: false,
                            })
                          : onCityChange(value)
                      }
                    >
                      <SelectTrigger className="h-8 w-full border-slate-500 bg-white text-sm focus:border-blue-400 focus:ring-blue-400">
                        <SelectValue placeholder="Select City" />
                      </SelectTrigger>
                      <SelectContent className="border-slate-500 bg-white">
                        <SelectItem value="all">
                          {selectedCityName
                            ? 'Back to All Cities'
                            : 'Select Cities'}
                        </SelectItem>
                        {availableCityNames.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              </>
            </div>
          )}
          <div className="flex-1 overflow-y-auto p-6">
            <h4 className="mb-3 text-xs font-medium uppercase tracking-wide text-white">
              Information
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-300">Model:</span>
                <span className="capitalize text-white">
                  {product?.weather_model?.replace(/-/g, ' ') || 'Unknown'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Images:</span>
                <span className="text-white">{product.urls.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Source:</span>
                <span className="text-white">NCMRWF</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Updated:</span>
                <span className="text-white">
                  {new Date().toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);
