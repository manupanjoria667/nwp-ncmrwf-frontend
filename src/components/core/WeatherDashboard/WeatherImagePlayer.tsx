import { useState } from 'react';
import { Button } from '../../ui/button';
import { Grid, Images } from 'lucide-react';
import {
  WeatherImage,
  PlayMode,
  WeatherDashboardDetailedProduct,
} from '../../shared/weather';
import { PlayerView } from './PlayerView';
import { WeatherImageGallery } from './WeatherImageGallery';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../../ui/tooltip';

interface WeatherImagePlayerProps {
  images: WeatherImage[];
  playMode: PlayMode;
  onPlayModeChange: (mode: PlayMode) => void;
  baseUrl: string;
  product: WeatherDashboardDetailedProduct;
}

export function WeatherImagePlayer({
  images,
  playMode,
  onPlayModeChange,
  baseUrl,
  product,
}: WeatherImagePlayerProps) {
  const [viewMode, setViewMode] = useState<'player' | 'gallery'>('player');

  return (
    <div className="relative flex h-full flex-col">
      {/* Floating Toggle Button (Overlay) */}
      <div className="absolute right-4 top-2 z-20 flex">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="sm"
                variant="default"
                className="rounded-md bg-blue-600 text-white shadow hover:bg-blue-700"
                onClick={() =>
                  setViewMode(viewMode === 'player' ? 'gallery' : 'player')
                }
              >
                {viewMode === 'player' ? 'View All Images' : 'Player'}
              </Button>
            </TooltipTrigger>
            <TooltipContent
              side="left"
              className="rounded-md bg-slate-800 px-2 py-1 text-xs text-white shadow"
            >
              Switch to {viewMode === 'player' ? 'Gallery view' : 'Player view'}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      {/* Conditional View */}
      {viewMode === 'player' ? (
        <PlayerView
          images={images}
          playMode={playMode}
          onPlayModeChange={onPlayModeChange}
          baseUrl={baseUrl}
          product={product}
        />
      ) : (
        <WeatherImageGallery images={images} />
      )}
    </div>
  );
}
