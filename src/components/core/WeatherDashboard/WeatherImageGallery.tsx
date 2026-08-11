import { WeatherImage } from '../../shared/weather';

interface WeatherImageGalleryProps {
  images: WeatherImage[];
}

export function WeatherImageGallery({ images }: WeatherImageGalleryProps) {
  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="relative flex flex-col items-center rounded-lg border bg-white shadow-sm"
          >
            <img
              src={img.url}
              alt={`Weather data for ${img.forecastTime}`}
              className="max-w-full rounded-t-lg object-contain"
            />
            {/* Overlay Info */}
            {/* <div className="absolute left-2 top-2 rounded bg-black/80 px-2 py-1 text-xs text-white">
              <div className="font-medium">Forecast: {img.forecastTime}</div>
              <div className="text-xs">HPA: {img.hpaLevel}</div>
            </div> */}
            <div className="w-full p-2 text-center text-xs text-slate-600">
              {new Date(img.timestamp).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
