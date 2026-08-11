import { WeatherProduct } from '../../shared/weather';
import { WeatherProductCard } from './WeatherProductCard';

interface WeatherSidebarProps {
  products: WeatherProduct[];
  selectedProductId?: string;
  onProductSelect: (product: WeatherProduct) => void;
}

export function WeatherSidebar({
  products,
  selectedProductId,
  onProductSelect,
}: WeatherSidebarProps) {
  return (
    <div className="bg-sidebar border-sidebar-border h-full w-80 overflow-y-auto border-r sm:w-full md:w-72 lg:w-80">
      <div className="border-sidebar-border border-b p-4">
        <h2 className="text-sidebar-foreground text-lg font-semibold">
          Weather Products
        </h2>
        <p className="text-sidebar-foreground/70 mt-1 text-sm">
          Select a product to view details
        </p>
      </div>

      <div className="space-y-3 p-4">
        {products.map((product) => (
          <WeatherProductCard
            key={product.id}
            product={product}
            isSelected={selectedProductId === product.id}
            onClick={() => onProductSelect(product)}
          />
        ))}
      </div>
    </div>
  );
}
