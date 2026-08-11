import { WeatherProduct } from '../../shared/weather';

interface WeatherGridViewProps {
  products: WeatherProduct[];
  onProductSelect: (product: WeatherProduct) => void;
}

export function WeatherGridView({
  products,
  onProductSelect,
}: WeatherGridViewProps) {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-foreground mb-6 text-2xl font-semibold">
          All Weather Products
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => onProductSelect(product)}
              className="bg-card border-border group cursor-pointer overflow-hidden rounded-lg border transition-all duration-200 hover:shadow-lg"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={product.thumbnail}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-3 left-3 text-white">
                  <h3 className="text-sm font-medium">{product.name}</h3>
                  <p className="text-xs opacity-90">{product.type}</p>
                </div>
              </div>

              <div className="p-4">
                <p
                  className="text-muted-foreground text-sm"
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {product.description}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-muted-foreground text-xs">
                    {product.images.length} image
                    {product.images.length !== 1 ? 's' : ''}
                  </span>
                  <button className="bg-highlight hover:bg-highlight/90 rounded px-3 py-1 text-xs text-white transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
