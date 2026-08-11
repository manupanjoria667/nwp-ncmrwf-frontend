import { WeatherProduct } from '../../shared/weather';
import { cn } from '../../lib/utils';

interface WeatherProductCardProps {
  product: WeatherProduct;
  isSelected?: boolean;
  onClick: () => void;
}

export function WeatherProductCard({
  product,
  isSelected,
  onClick,
}: WeatherProductCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-weather-card hover:bg-weather-card-hover border-border cursor-pointer rounded-lg border p-4 shadow-sm transition-all duration-200 hover:shadow-md',
        isSelected && 'bg-highlight hover:bg-highlight/90 text-white'
      )}
    >
      <div className="flex gap-3">
        {product.thumbnail}
        <img
          src={product.thumbnail}
          alt={product.name}
          className="h-12 w-12 flex-shrink-0 rounded object-cover"
        />
        <div className="min-w-0 flex-1">
          <h3
            className={cn(
              'truncate text-sm font-medium',
              isSelected ? 'text-white' : 'text-foreground'
            )}
          >
            {product.name}
          </h3>
          <p
            className={cn(
              'mt-1 text-xs',
              isSelected ? 'text-white/80' : 'text-muted-foreground'
            )}
          >
            {product.type}
          </p>
          <p
            className={cn(
              'mt-1 text-xs',
              isSelected ? 'text-white/70' : 'text-muted-foreground'
            )}
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
}
