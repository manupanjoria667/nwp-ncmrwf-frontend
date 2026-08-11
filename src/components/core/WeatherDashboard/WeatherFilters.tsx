import { WeatherFilters } from '../../shared/weather';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';

interface WeatherFiltersProps {
  filters: WeatherFilters;
  onFiltersChange: (filters: WeatherFilters) => void;
}

export function WeatherFiltersComponent({
  filters,
  onFiltersChange,
}: WeatherFiltersProps) {
  const handleDateChange = (date: string) => {
    onFiltersChange({ ...filters, date });
  };

  const handleTimeChange = (utcTime: string) => {
    onFiltersChange({ ...filters, utcTime });
  };

  return (
    <div className="bg-banner p-4 text-white shadow-sm">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <h1 className="text-xl font-semibold">Weather Dashboard</h1>

          <div className="flex flex-col gap-4 sm:ml-auto sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <Label
                htmlFor="date"
                className="whitespace-nowrap text-sm text-white"
              >
                Date:
              </Label>
              <Input
                id="date"
                type="date"
                value={filters.date}
                onChange={(e) => handleDateChange(e.target.value)}
                className="h-8 w-36 border-white/20 bg-white/10 text-white placeholder:text-white/60"
              />
            </div>

            <div className="flex items-center gap-2">
              <Label
                htmlFor="time"
                className="whitespace-nowrap text-sm text-white"
              >
                UTC Time:
              </Label>
              <Input
                id="time"
                type="time"
                value={filters.utcTime}
                onChange={(e) => handleTimeChange(e.target.value)}
                className="h-8 w-32 border-white/20 bg-white/10 text-white placeholder:text-white/60"
              />
            </div>

            <Button
              variant="secondary"
              size="sm"
              className="text-banner w-full bg-white hover:bg-white/90 sm:w-auto"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
