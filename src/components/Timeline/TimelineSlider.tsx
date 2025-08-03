
import React from 'react';
import Slider from 'rc-slider';
import { format, subDays, addDays, addHours, differenceInHours } from 'date-fns';
import { useAppStore } from '../../store/useAppStore';
import 'rc-slider/assets/index.css';

const TimelineSlider: React.FC = () => {
  const { selectedTime, timeRange, setSelectedTime, setTimeRange } = useAppStore();
  
  const now = new Date();
  const startDate = subDays(now, 15);
  const endDate = addDays(now, 15);
  const totalHours = differenceInHours(endDate, startDate);
  
  const timeToValue = (time: Date): number => {
    return differenceInHours(time, startDate);
  };
  
  const valueToTime = (value: number): Date => {
    return addHours(startDate, value);
  };

  const handleSingleChange = (value: number | number[]) => {
    if (typeof value === 'number') {
      setSelectedTime(valueToTime(value));
      setTimeRange(null);
    }
  };

  const handleRangeChange = (value: number | number[]) => {
    if (Array.isArray(value) && value.length === 2) {
      const [start, end] = value;
      setTimeRange({
        start: valueToTime(start),
        end: valueToTime(end)
      });
    }
  };

  const currentValue = timeToValue(selectedTime);
  const rangeValue = timeRange ? [
    timeToValue(timeRange.start),
    timeToValue(timeRange.end)
  ] : undefined;

  return (
    <div className="bg-white border-b border-gray-200 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Timeline Control</h2>
          <p className="text-sm text-gray-600">
            Select a specific time or time range (30-day window: {format(startDate, 'MMM dd')} - {format(endDate, 'MMM dd, yyyy')})
          </p>
        </div>
        
        <div className="space-y-6">
          {/* Single Time Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">
                Single Time Selection
              </label>
              <span className="text-sm text-gray-600">
                {format(selectedTime, 'MMM dd, yyyy HH:mm')}
              </span>
            </div>
            <div className="px-4">
              <Slider
                min={0}
                max={totalHours}
                value={currentValue}
                onChange={handleSingleChange}
                trackStyle={{ backgroundColor: '#3B82F6', height: 6 }}
                handleStyle={{
                  borderColor: '#3B82F6',
                  backgroundColor: '#3B82F6',
                  height: 20,
                  width: 20,
                  marginTop: -7,
                  boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)'
                }}
                railStyle={{ backgroundColor: '#E5E7EB', height: 6 }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500 px-4">
              <span>{format(startDate, 'MMM dd')}</span>
              <span>{format(now, "MMM dd '(Today)'")}</span> {/* ✅ Fixed here */}
              <span>{format(endDate, 'MMM dd')}</span>
            </div>
          </div>

          {/* Range Selector */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700">
                Time Range Selection
              </label>
              {timeRange && (
                <span className="text-sm text-gray-600">
                  {format(timeRange.start, 'MMM dd HH:mm')} - {format(timeRange.end, 'MMM dd HH:mm')}
                </span>
              )}
            </div>
            <div className="px-4">
              <Slider
                range
                min={0}
                max={totalHours}
                value={rangeValue}
                onChange={handleRangeChange}
                trackStyle={[{ backgroundColor: '#10B981', height: 6 }]}
                handleStyle={[
                  {
                    borderColor: '#10B981',
                    backgroundColor: '#10B981',
                    height: 20,
                    width: 20,
                    marginTop: -7,
                    boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)'
                  },
                  {
                    borderColor: '#10B981',
                    backgroundColor: '#10B981',
                    height: 20,
                    width: 20,
                    marginTop: -7,
                    boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)'
                  }
                ]}
                railStyle={{ backgroundColor: '#E5E7EB', height: 6 }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineSlider;
