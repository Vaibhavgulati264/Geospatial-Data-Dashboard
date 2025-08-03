import React, { useEffect } from 'react';
import { Polygon } from 'react-leaflet';
import { useAppStore } from '../../store/useAppStore';
import { OpenMeteoAPI } from '../../utils/api';
import { subDays, addDays } from 'date-fns';

const PolygonLayer: React.FC = () => {
  const { 
    polygons, 
    selectedTime, 
    timeRange, 
    getPolygonColor, 
    updatePolygonData,
    dataSources 
  } = useAppStore();

  useEffect(() => {
    const fetchPolygonData = async () => {
      const startDate = subDays(new Date(), 15);
      const endDate = addDays(new Date(), 15);

      for (const polygon of polygons) {
        try {
          const weatherData = await OpenMeteoAPI.fetchPolygonData(
            polygon.coordinates,
            startDate,
            endDate
          );

          const dataPoints = weatherData.hourly.time.map((time, index) => ({
            timestamp: time,
            value: weatherData.hourly.temperature_2m[index]
          }));

          updatePolygonData(polygon.id, dataPoints);
        } catch (error) {
          console.error(`Failed to fetch data for polygon ${polygon.id}:`, error);
        }
      }
    };

    if (polygons.length > 0) {
      fetchPolygonData();
    }
  }, [polygons.length, updatePolygonData]);

  const getPolygonColorForTime = (polygon: any): string => {
    if (!polygon.data) return '#6B7280';

    let targetTime;
    if (timeRange) {
      // For range, use average of values in the range
      const startTime = timeRange.start.toISOString();
      const endTime = timeRange.end.toISOString();
      
      const valuesInRange = polygon.data
        .filter((point: any) => point.timestamp >= startTime && point.timestamp <= endTime)
        .map((point: any) => point.value);
      
      if (valuesInRange.length === 0) return '#6B7280';
      
      const averageValue = valuesInRange.reduce((sum: number, val: number) => sum + val, 0) / valuesInRange.length;
      return getPolygonColor(polygon, averageValue);
    } else {
      // For single time, find closest data point
      targetTime = selectedTime.toISOString();
      const closestPoint = polygon.data.reduce((closest: any, current: any) => {
        const closestDiff = Math.abs(new Date(closest.timestamp).getTime() - selectedTime.getTime());
        const currentDiff = Math.abs(new Date(current.timestamp).getTime() - selectedTime.getTime());
        return currentDiff < closestDiff ? current : closest;
      });
      
      return getPolygonColor(polygon, closestPoint.value);
    }
  };

  return (
    <>
      {polygons.map((polygon) => (
        <Polygon
          key={polygon.id}
          positions={polygon.coordinates}
          pathOptions={{
            color: getPolygonColorForTime(polygon),
            fillColor: getPolygonColorForTime(polygon),
            fillOpacity: 0.4,
            weight: 2
          }}
        />
      ))}
    </>
  );
};

export default PolygonLayer;