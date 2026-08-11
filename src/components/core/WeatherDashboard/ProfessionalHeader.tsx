import { useState, useEffect } from 'react';
import { Home, ChevronRight, Menu, X } from 'lucide-react';
import { Button } from '../../ui/button';
import { Search } from 'lucide-react';
import { WeatherDashboardProductSuggestion } from '../../shared/weather';
import { Image as ImageIcon } from 'lucide-react';
import { fetchWeatherDashboardPopularProduct } from '../../../services/operations/weatherDashboardAPI';

interface ProfessionalHeaderProps {
  onMenuToggle?: () => void;
  isSidebarOpen?: boolean;
  onSearchChange?: (searchTerm: string) => void;
  suggestions?: WeatherDashboardProductSuggestion[];
  onSuggestionClick?: (suggestion: WeatherDashboardProductSuggestion) => void;
}

export function ProfessionalHeader({
  onMenuToggle,
  isSidebarOpen,
  onSearchChange,
  suggestions = [],
  onSuggestionClick,
}: ProfessionalHeaderProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [focused, setFocused] = useState(false);
  const [popularProducts, setPopularProducts] = useState<
    WeatherDashboardProductSuggestion[]
  >([]);

  useEffect(() => {
    const loadPopularProducts = async () => {
      try {
        const result = await fetchWeatherDashboardPopularProduct();
        setPopularProducts(result || []);
      } catch (error) {
        console.error('Failed to load popular products:', error);
      }
    };

    loadPopularProducts();
  }, []);

  return (
    <div className="bg-orange-500">
      {/* Top Navigation Bar */}
      <div className="border-b border-orange-400 px-3 py-2 md:px-6 md:py-3">
        <div className="flex items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center text-sm text-white">
            {/* Burger Menu for Mobile */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onMenuToggle}
              className="mr-2 p-1 text-white hover:bg-white/10 md:hidden"
            >
              {isSidebarOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </Button>

            <Home className="mr-1 size-4 md:size-5" />
            <span className="cursor-pointer hover:underline">Home</span>
            <ChevronRight className="mx-1 size-4 md:size-5" />
            <span className="hidden sm:inline">Weather Dashboard</span>
          </div>

          {/* Search - Mobile/Tablet */}
          <div className="relative ml-4 flex w-full max-w-xs items-end md:max-w-sm lg:hidden">
            {!showSearch ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSearch(true)}
                className="text-white transition hover:bg-white/20"
              >
                <Search className="size-4 md:size-5" />
              </Button>
            ) : (
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  autoFocus
                  onFocus={() => setFocused(true)}
                  onBlur={() => setTimeout(() => setFocused(false), 150)}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  className="w-full rounded-md border border-white/20 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white/40 md:text-base"
                />

                {/* Suggestions Dropdown */}
                {focused && (
                  <ul className="absolute left-0 top-full z-50 mt-1 max-h-72 w-full overflow-y-auto rounded-md bg-white text-slate-900 shadow-lg ring-1 ring-black/10">
                    {suggestions.length > 0
                      ? suggestions.map((sugg) => (
                          <li
                            key={sugg.product_id}
                            className="flex cursor-pointer items-center gap-3 px-4 py-2 text-sm font-medium capitalize text-slate-800 transition hover:bg-orange-100 md:text-base"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => onSuggestionClick?.(sugg)}
                          >
                            {sugg.thumbnail_url ? (
                              <img
                                src={sugg.thumbnail_url}
                                alt={sugg.product_alias || sugg.product_name}
                                className="size-8 rounded-md object-contain md:size-10"
                                loading="lazy"
                              />
                            ) : (
                              <div className="flex size-8 items-center justify-center rounded-md md:size-10">
                                <ImageIcon className="size-4 text-slate-400 md:size-5" />
                              </div>
                            )}
                            <span>
                              {sugg.product_alias?.replace(/-/g, ' ') ||
                                sugg.product_name?.replace(/-/g, ' ')}
                            </span>
                          </li>
                        ))
                      : popularProducts.map((product) => (
                          <li
                            key={product.product_id}
                            className="flex cursor-pointer items-center gap-3 px-4 py-2 text-sm font-medium capitalize text-slate-800 transition hover:bg-orange-100 md:text-base"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => onSuggestionClick?.(product)}
                          >
                            {product.thumbnail_url ? (
                              <img
                                src={product.thumbnail_url}
                                alt={
                                  product.product_alias || product.product_name
                                }
                                className="size-8 rounded-md object-contain md:size-10"
                                loading="lazy"
                              />
                            ) : (
                              <div className="flex size-8 items-center justify-center rounded-md md:size-10">
                                <ImageIcon className="size-4 text-slate-400 md:size-5" />
                              </div>
                            )}
                            <span>
                              {product.product_alias?.replace(/-/g, ' ') ||
                                product.product_name?.replace(/-/g, ' ')}
                            </span>
                          </li>
                        ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
