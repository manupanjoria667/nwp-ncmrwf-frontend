import { useState, useEffect } from 'react';
import { Button } from '../../ui/button';
import {
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  SkipBack,
  SkipForward,
  Download,
  Share2,
} from 'lucide-react';
import * as Progress from '@radix-ui/react-progress';
import {
  WeatherImage,
  PlayMode,
  WeatherDashboardDetailedProduct,
} from '../../shared/weather';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../../ui/tooltip';
import { useLocation } from 'react-router-dom';
import { preload } from 'react-dom';
interface PlayerViewProps {
  images: WeatherImage[];
  playMode: PlayMode;
  onPlayModeChange: (mode: PlayMode) => void;
  baseUrl: string;
  product: WeatherDashboardDetailedProduct;
}

export function PlayerView({
  images,
  playMode,
  onPlayModeChange,
  baseUrl,
  product,
}: PlayerViewProps) {
  const [zoom, setZoom] = useState(1);
  const currentImage = images[playMode.currentIndex];
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!playMode.isPlaying) return;
    const interval = setInterval(() => {
      const nextIndex = (playMode.currentIndex + 1) % images.length;
      onPlayModeChange({ ...playMode, currentIndex: nextIndex });
    }, 1500);
    return () => clearInterval(interval);
  }, [playMode, images.length, onPlayModeChange]);

  // pre-load all images
  // useEffect(() => {
  //   if (!images || images.length === 0) return;
  //   images.forEach((img) => {
  //     const preload = new Image();
  //     preload.src = img.url;
  //   });
  // }, [images]);

  useEffect(() => {
    if (!images || images.length === 0 || currentImage == null) return;

    const preload = (index: number) => {
      if (index < 0 || index >= images.length) return;
      const img = new Image();
      img.src = images[index].url;
    };

    // preload current
    preload(playMode.currentIndex);

    // preload next
    preload((playMode.currentIndex + 1) % images.length);

    // preload previous
    preload((playMode.currentIndex - 1 + images.length) % images.length);
  }, [images, playMode.currentIndex, currentImage]);

  // track loading state for current image
  useEffect(() => {
    if (!currentImage) return;
    setIsLoaded(false);
    const img = new Image();
    img.src = currentImage.url;
    img.onload = () => setIsLoaded(true);
  }, [currentImage]);

  const handlePlay = () => {
    onPlayModeChange({ ...playMode, isPlaying: !playMode.isPlaying });
  };

  const handlePrevious = () => {
    const prevIndex =
      playMode.currentIndex === 0
        ? images.length - 1
        : playMode.currentIndex - 1;
    onPlayModeChange({
      ...playMode,
      currentIndex: prevIndex,
      isPlaying: false,
    });
  };

  const handleNext = () => {
    const nextIndex = (playMode.currentIndex + 1) % images.length;
    onPlayModeChange({
      ...playMode,
      currentIndex: nextIndex,
      isPlaying: false,
    });
  };

  const handleDownload = () => {
    if (!currentImage?.url) return;
    const link = document.createElement('a');
    link.href = currentImage.url;
    link.target = '_blank';
    link.download = `weather-${currentImage.timestamp}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (!currentImage?.url) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Weather Image',
          text: `Weather forecast for ${currentImage.timestamp}`,
          url: currentImage.url,
        });
      } catch (err) {
        console.error('Share canceled or failed:', err);
      }
    } else {
      await navigator.clipboard.writeText(currentImage.url);
      alert('Image link copied to clipboard!');
    }
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.2, 3));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.2, 0.5));

  const location = useLocation();

  // URLs where you want special styling
  const specialUrls = [
    '/prod-test/product/date_utc_fcst/10',
    '/prod-test/product/date_hpa_utc_fcst/9',
    '/prod-test/product/date_city/4',
    '/prod-test/product/date_only/6',
  ];

  // Decide which class to apply
  const isSpecial = specialUrls.includes(location.pathname);

  if (!currentImage) return null;

  return (
    <div className="flex h-full flex-1 flex-col bg-white">
      {/* Image Display */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black/5">
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
            <span className="text-sm text-slate-500">Loading...</span>
          </div>
        )}
        <img
          src={currentImage.url}
          alt={`Weather data for ${currentImage.forecastTime}`}
          // className="max-h-full max-w-full object-contain transition-transform duration-200"
          className={
            isSpecial
              ? // ? 'max-h-full max-w-full object-contain transition-transform duration-200'
                'size-full object-fill px-24 transition-transform duration-200'
              : 'size-full object-fill transition-transform duration-200'
          }
          style={{ transform: `scale(${zoom})` }}
        />

        {/* Image Overlay Labels */}
        {/* <div className="absolute left-2 top-2 rounded bg-black/80 px-2 py-1 text-xs text-white sm:left-4 sm:top-4 sm:px-3 sm:py-2 sm:text-sm">
          <div className="font-medium">
            Forecast: {currentImage.forecastTime}
          </div>
          <div className="text-xs">HPA: {currentImage.hpaLevel}</div>
          <div className="hidden text-xs sm:block">
            {new Date(currentImage.timestamp).toLocaleString()}
          </div>
        </div> */}

        {/* Download & Share Overlay */}
        <div className="absolute bottom-2 right-2 flex flex-col gap-2 sm:bottom-4 sm:right-4">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  variant="secondary"
                  onClick={handleDownload}
                  className="rounded-full bg-blue-600 p-2 text-white shadow-md hover:bg-blue-700"
                >
                  <Download className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent
                side="left"
                className="rounded-md bg-slate-800 px-2 py-1 text-xs text-white shadow"
              >
                Download
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  variant="secondary"
                  onClick={handleShare}
                  className="rounded-full bg-blue-600 p-2 text-white shadow-md hover:bg-blue-700"
                >
                  <Share2 className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent
                side="left"
                className="rounded-md bg-slate-800 px-2 py-1 text-xs text-white shadow"
              >
                Share
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="shrink-0 border-t border-slate-200 bg-white/95 backdrop-blur-sm">
        <Progress.Root
          className="relative h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
          value={(playMode.currentIndex / (images.length - 1)) * 100}
        >
          <Progress.Indicator
            className="h-full bg-blue-600 transition-transform duration-300"
            style={{
              transform: `translateX(-${100 - (playMode.currentIndex / (images.length - 1)) * 100}%)`,
            }}
          />
        </Progress.Root>
      </div>

      {/* Controls */}
      <div className="shrink-0 border-t border-slate-200 bg-white/95 p-4 backdrop-blur-sm">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button size="sm" variant="outline" onClick={handlePrevious}>
            <SkipBack className="size-4" />
          </Button>
          <Button size="sm" variant="outline" onClick={handlePlay}>
            {playMode.isPlaying ? (
              <Pause className="size-4" />
            ) : (
              <Play className="size-4" />
            )}
          </Button>
          <Button size="sm" variant="outline" onClick={handleNext}>
            <SkipForward className="size-4" />
          </Button>

          <div className="mx-2 h-6 w-px" />

          <Button size="sm" variant="outline" onClick={handleZoomOut}>
            <ZoomOut className="size-4" />
          </Button>
          <span className="min-w-0 px-2 text-sm">
            {Math.round(zoom * 100)}%
          </span>
          <Button size="sm" variant="outline" onClick={handleZoomIn}>
            <ZoomIn className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
