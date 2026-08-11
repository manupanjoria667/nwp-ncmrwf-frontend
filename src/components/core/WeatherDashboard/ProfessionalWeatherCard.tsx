import { WeatherDashboardProduct } from '../../shared/weather';
import { Button } from '../../ui/button';
import { Download, Eye, Info } from 'lucide-react';

interface ProfessionalWeatherCardProps {
  product: WeatherDashboardProduct;
  onClick: () => void;
}

export function ProfessionalWeatherCard({
  product,
  onClick,
}: ProfessionalWeatherCardProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Image Display */}
      <div
        className="relative aspect-[4/3] cursor-pointer overflow-hidden bg-slate-100"
        onClick={onClick}
      >
        <img
          src={product.thumbnail}
          alt={product.product_name}
          className="size-full object-cover transition-transform duration-200 hover:scale-105"
        />
        {/* Overlay with forecast info */}
        {/* <div className="absolute top-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
          {product.images[0]?.forecastTime} UTC
        </div> */}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="mb-2 text-sm font-semibold capitalize leading-tight text-slate-900">
          {product?.product_alias
            ? String(product.product_alias).replace(/-/g, ' ')
            : 'No Name'}
          {' - '}
          {product?.weather_model
            ? String(product.weather_model).replace(/-/g, ' ')
            : 'Unknown Model'}
        </h3>

        {/* Description */}
        <p
          className="mb-3 text-xs capitalize leading-relaxed text-slate-600"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.description}
        </p>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onClick}
            className="h-7 flex-1 bg-blue-700 text-xs text-white hover:bg-blue-800"
          >
            <Eye className="mr-1 size-3" />
            View Charts
          </Button>

          {/* <Button
            variant="outline"
            size="sm"
            className="flex-1 text-xs h-7 bg-green-50 border-green-200 text-green-700 hover:bg-green-100"
            onClick={(e) => {
              e.stopPropagation();
              // Handle observation download
            }}
          >
            <Download className="w-3 h-3 mr-1" />
            Data
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="text-xs h-7 bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100"
            onClick={(e) => {
              e.stopPropagation();
              // Handle info
            }}
          >
            <Info className="w-3 h-3" />
          </Button> */}
        </div>
      </div>
    </div>
  );
}
