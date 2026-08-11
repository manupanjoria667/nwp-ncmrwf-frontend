import { useEffect, useState } from 'react';
import {
  ChevronRight,
  Home,
  CloudRain,
  Wind,
  Gauge,
  Satellite,
  BarChart3,
  Zap,
  Globe,
} from 'lucide-react';
import { Checkbox } from '../../ui/checkbox';
import { cn } from '../../lib/utils';
import { WeatherDashboardProductSuggestion } from '../../shared/weather';
import { Image as ImageIcon } from 'lucide-react';
import { fetchWeatherDashboardPopularProduct } from '../../../services/operations/weatherDashboardAPI';
interface Category {
  id: string;
  name: string;
  icon: React.ReactNode;
  count: number;
}

interface ProfessionalSidebarProps {
  onCategorySelect?: (selectedCategories: string[]) => void;
  onSearchChange?: (searchTerm: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  suggestions?: WeatherDashboardProductSuggestion[];
  onSuggestionClick?: (suggestion: WeatherDashboardProductSuggestion) => void;
}

export function ProfessionalSidebar({
  onCategorySelect,
  onSearchChange,
  isOpen,
  onClose,
  suggestions = [],
  onSuggestionClick,
}: ProfessionalSidebarProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'wind',
    'rain',
  ]);
  const [focused, setFocused] = useState(false);
  const [popularProducts, setPopularProducts] = useState<
    WeatherDashboardProductSuggestion[]
  >([]);

  const categories: Category[] = [
    { id: 'wind', name: 'Wind', icon: <Wind className="size-4" />, count: 3 },
    {
      id: 'rain',
      name: 'Rain',
      icon: <CloudRain className="size-4" />,
      count: 3,
    },
    {
      id: 'meteogram',
      name: 'Meteogram',
      icon: <BarChart3 className="size-4" />,
      count: 1,
    },
    {
      id: 'extended',
      name: 'Extended',
      icon: <Globe className="size-4" />,
      count: 1,
    },
    {
      id: 'ensemble',
      name: 'Ensemble',
      icon: <Satellite className="size-4" />,
      count: 1,
    },
    {
      id: 'observations',
      name: 'Observations',
      icon: <Gauge className="size-4" />,
      count: 1,
    },
    {
      id: 'special-products',
      name: 'Special Products',
      icon: <Zap className="size-4" />,
      count: 1,
    },
  ];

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

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    let newSelected: string[];
    if (checked) {
      newSelected = [...selectedCategories, categoryId];
    } else {
      newSelected = selectedCategories.filter((id) => id !== categoryId);
    }
    setSelectedCategories(newSelected);
    onCategorySelect?.(newSelected);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 h-full w-64 transform overflow-y-auto border-r border-slate-200 transition-transform duration-300 ease-in-out lg:relative lg:w-72 lg:transform-none xl:w-80',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
        style={{ backgroundColor: '#003244' }}
      >
        {/* Search - Hidden on Mobile/Tablet */}
        <div className="relative hidden border-b border-slate-600 p-3 lg:block">
          <input
            type="text"
            placeholder="Search weather products..."
            onFocus={() => setFocused(true)}
            // onFocus={() => {
            //   setFocused(true);
            //   onSearchChange?.('*');
            // }}
            onBlur={() => setTimeout(() => setFocused(false), 150)} // small delay to allow click
            onChange={(e) => onSearchChange?.(e.target.value)}
            className="w-full rounded-md border border-slate-500 bg-white/10 px-3 py-2 text-sm text-white transition placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white/40"
          />
          {/* Suggestions Dropdown */}
          {focused && (
            <ul className="absolute left-0 top-full z-50 mt-1 max-h-72 w-full overflow-y-auto rounded-md bg-white text-slate-900 shadow-lg ring-1 ring-black/10">
              {/* Show suggestions if available */}
              {suggestions.length > 0 ? (
                suggestions.map((sugg) => (
                  <li
                    key={sugg.product_id}
                    className="flex cursor-pointer items-center gap-3 px-4 py-2 text-sm font-medium capitalize text-slate-800 transition hover:bg-orange-100"
                    onMouseDown={(e) => e.preventDefault()} // prevent blur before click
                    onClick={() => onSuggestionClick?.(sugg)}
                  >
                    {/* Thumbnail / Fallback */}
                    {sugg.thumbnail_url ? (
                      <img
                        src={sugg.thumbnail_url}
                        alt={sugg.product_alias || sugg.product_name}
                        className="size-8 rounded-md object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex size-8 items-center justify-center rounded-md">
                        <ImageIcon className="size-4 text-slate-400" />
                      </div>
                    )}

                    {/* Text */}
                    <span>
                      {sugg.product_alias?.replace(/-/g, ' ') ||
                        sugg.product_name?.replace(/-/g, ' ')}
                    </span>
                  </li>
                ))
              ) : (
                <>
                  <li className="px-4 py-2 text-xs font-semibold text-slate-500">
                    Popular Products
                  </li>
                  {popularProducts.map((product) => (
                    <li
                      key={product.product_id}
                      className="flex cursor-pointer items-center gap-3 px-4 py-2 text-sm font-medium capitalize text-slate-800 transition hover:bg-orange-100"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => onSuggestionClick?.(product)}
                    >
                      {product.thumbnail_url ? (
                        <img
                          src={product.thumbnail_url}
                          alt={product.product_alias || product.product_name}
                          className="size-8 rounded-md object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex size-8 items-center justify-center rounded-md">
                          <ImageIcon className="size-4 text-slate-400" />
                        </div>
                      )}
                      <span>
                        {product.product_alias?.replace(/-/g, ' ') ||
                          product.product_name?.replace(/-/g, ' ')}
                      </span>
                    </li>
                  ))}
                </>
              )}
            </ul>
          )}
        </div>

        {/* Navigation Categories */}
        <div className="p-3">
          <div className="space-y-2">
            {categories.map((category) => (
              <div
                key={category.id}
                className="flex items-center space-x-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-slate-600"
              >
                <Checkbox
                  id={category.id}
                  checked={selectedCategories.includes(category.id)}
                  onCheckedChange={(checked) =>
                    handleCategoryChange(category.id, checked as boolean)
                  }
                  className="border-slate-300 data-[state=checked]:border-orange-500 data-[state=checked]:bg-orange-500"
                />
                <label
                  htmlFor={category.id}
                  className="flex w-full cursor-pointer items-center justify-between"
                >
                  <div className="flex items-center gap-2 text-white">
                    {category.icon}
                    <span className="text-white">{category.name}</span>
                  </div>
                  {/* <span className="text-xs text-slate-300">
                    ({category.count})
                  </span> */}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
