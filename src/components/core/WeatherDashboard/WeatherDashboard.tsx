import { useState } from 'react';
import {
  WeatherProduct,
  WeatherFilters,
  PlayMode,
  mockWeatherProducts,
} from '../../shared/weather';
import { WeatherSidebar } from './WeatherSidebar';
import { WeatherFiltersComponent } from './WeatherFilters';
import { WeatherImagePlayer } from './WeatherImagePlayer';
import { WeatherGridView } from './WeatherGridView';

export function WeatherDashboard() {
  const [products] = useState<WeatherProduct[]>(mockWeatherProducts);
  const [selectedProduct, setSelectedProduct] = useState<WeatherProduct | null>(
    null
  );
  const [filters, setFilters] = useState<WeatherFilters>({
    date: new Date().toISOString().split('T')[0],
    utcTime: '00',
  });
  const [playMode, setPlayMode] = useState<PlayMode>({
    type: 'forecast',
    currentIndex: 0,
    isPlaying: false,
  });

  const handleProductSelect = (product: WeatherProduct) => {
    setSelectedProduct(product);
    setPlayMode({
      type: 'forecast',
      currentIndex: 0,
      isPlaying: false,
    });
  };

  const handleBackToGrid = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="flex h-screen flex-col">
      {/* Banner with Filters */}
      <WeatherFiltersComponent filters={filters} onFiltersChange={setFilters} />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        {/* Sidebar */}
        <div className="lg:block">
          <WeatherSidebar
            products={products}
            selectedProductId={selectedProduct?.id}
            onProductSelect={handleProductSelect}
          />
        </div>

        {/* Main Display Area */}
        <div className="flex flex-1 flex-col">
          {selectedProduct ? (
            <>
              {/* Product Header */}
              <div className="bg-card border-border border-b p-4">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-foreground text-xl font-semibold">
                      {selectedProduct.name}
                    </h2>
                    <p className="text-muted-foreground text-sm">
                      {selectedProduct.description}
                    </p>
                  </div>
                  <button
                    onClick={handleBackToGrid}
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/80 self-start rounded px-4 py-2 text-sm transition-colors sm:self-auto"
                  >
                    ← Back to Grid
                  </button>
                </div>
              </div>

              {/* Image Player */}
              {/* <WeatherImagePlayer
                images={selectedProduct.images}
                playMode={playMode}
                onPlayModeChange={setPlayMode}
              /> */}
            </>
          ) : (
            /* Grid View */
            <WeatherGridView
              products={products}
              onProductSelect={handleProductSelect}
            />
          )}
        </div>
      </div>
    </div>
  );
}
