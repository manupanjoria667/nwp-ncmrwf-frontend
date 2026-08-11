import { WeatherDashboardProduct } from '../../shared/weather';
import { ProfessionalWeatherCard } from './ProfessionalWeatherCard';

interface ProfessionalGridViewProps {
  products: WeatherDashboardProduct[];
  onProductSelect: (product: WeatherDashboardProduct) => void;
}

export function ProfessionalGridView({
  products,
  onProductSelect,
}: ProfessionalGridViewProps) {
  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 p-6">
      <div className="mx-auto">
        {/* Results Info */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="mb-1 text-lg font-medium text-slate-900">
                Weather Forecast Products
              </h2>
              <p className="text-sm text-slate-600">
                Showing {products.length} meteorological analysis products
              </p>
            </div>
            <div className="text-sm text-slate-500">
              Updated: {new Date().toLocaleDateString()} at{' '}
              {new Date().toLocaleTimeString()}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProfessionalWeatherCard
              key={product.product_id}
              product={product}
              onClick={() => onProductSelect(product)}
            />
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-8 border-t border-slate-200 pt-6">
          <div className="text-center text-sm text-slate-500">
            <p className="mb-2">
              Professional meteorological data provided by National Centre For
              Medium Range Weather Forecasting
            </p>
            {/* <p>
              Data resolution: 0.1° × 0.1° | Update frequency: Every 6 hours |
              Forecast range: 15 days
            </p> */}
          </div>
        </div>
      </div>
    </div>
  );
}
