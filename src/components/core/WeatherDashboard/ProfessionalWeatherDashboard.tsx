import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProfessionalSidebar } from './ProfessionalSidebar';
import { ProfessionalHeader } from './ProfessionalHeader';
import { ProfessionalGridView } from './ProfessionalGridView';
import {
  fetchAllWeatherDashboardProducts,
  fetchWeatherDashboardProductSuggestions,
} from '../../../services/operations/weatherDashboardAPI';
import {
  WeatherDashboardProduct,
  WeatherDashboardProductSuggestion,
} from '../../../components/shared/weather';
import useDebounce from '../../../hooks/useDebounce';

export function ProfessionalWeatherDashboard() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<WeatherDashboardProduct[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'wind',
    'rain',
  ]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [suggestions, setSuggestions] = useState<
    WeatherDashboardProductSuggestion[]
  >([]);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Fetch all products once
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchAllWeatherDashboardProducts();
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch weather dashboard products:', error);
      }
    };
    loadProducts();
  }, []);

  // Fetch suggestions based on debounced search
  useEffect(() => {
    const loadSuggestions = async () => {
      if (!debouncedSearchTerm.trim()) {
        setSuggestions([]);
        return;
      }

      try {
        const data =
          await fetchWeatherDashboardProductSuggestions(debouncedSearchTerm);
        setSuggestions(data);
      } catch (error) {
        console.error('Failed to fetch product suggestions:', error);
      }
    };
    loadSuggestions();
  }, [debouncedSearchTerm]);

  const handleProductSelect = (product: WeatherDashboardProduct) => {
    if (product.static_redirect && product.static_links?.length > 0) {
      if (product.static_links.length === 1) {
        window.open(product.static_links[0], '_blank', 'noopener,noreferrer');
      } else {
        const chosen = window.prompt(
          'Multiple links available:\n' + product.static_links.join('\n')
        );
        if (chosen && product.static_links.includes(chosen)) {
          window.open(chosen, '_blank', 'noopener,noreferrer');
        }
      }
    } else {
      navigate(
        `/prod-test/product/${product.product_type}/${product.product_id}`
      );
    }
  };

  const handleSuggestionClick = (
    suggestion: WeatherDashboardProductSuggestion
  ) => {
    setSearchTerm(suggestion.product_name);
    setSuggestions([]);
    navigate(
      `/prod-test/product/${suggestion.product_type}/${suggestion.product_id}`
    );
  };

  const handleCategorySelect = (categories: string[]) => {
    setSelectedCategories(categories);
  };

  const handleSearchChange = (term: string) => {
    setSelectedCategories([]);
    setSearchTerm(term);
  };

  const handleMenuToggle = () => setIsSidebarOpen(!isSidebarOpen);
  const handleSidebarClose = () => setIsSidebarOpen(false);

  const safeLower = (val: unknown) => String(val || '').toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      safeLower(product.product_name).includes(searchTerm.toLowerCase()) ||
      safeLower(product.product_alias).includes(searchTerm.toLowerCase()) ||
      safeLower(product.description).includes(searchTerm.toLowerCase()) ||
      safeLower(product.product_type).includes(searchTerm.toLowerCase());

    const productText = `${safeLower(product.product_name)} ${safeLower(product.product_alias)}`;
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.some((category) =>
        productText.includes(category.toLowerCase())
      );

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex h-screen flex-col bg-slate-50">
      {/* Professional Header */}
      <ProfessionalHeader
        onMenuToggle={handleMenuToggle}
        isSidebarOpen={isSidebarOpen}
        onSearchChange={handleSearchChange}
        suggestions={suggestions}
        onSuggestionClick={handleSuggestionClick}
      />

      {/* Main Content */}
      <div className="relative flex flex-1 overflow-hidden">
        <ProfessionalSidebar
          onCategorySelect={handleCategorySelect}
          onSearchChange={handleSearchChange}
          isOpen={isSidebarOpen}
          onClose={handleSidebarClose}
          suggestions={suggestions}
          onSuggestionClick={handleSuggestionClick}
        />

        <div className="flex flex-1 flex-col lg:ml-0">
          <ProfessionalGridView
            products={filteredProducts}
            onProductSelect={handleProductSelect}
          />
        </div>
      </div>
    </div>
  );
}
