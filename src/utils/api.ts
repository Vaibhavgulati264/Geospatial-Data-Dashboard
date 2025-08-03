import { format } from 'date-fns';

export interface WeatherData {
  hourly: {
    time: string[];
    temperature_2m: number[];
  };
}

export class OpenMeteoAPI {
  private static readonly BASE_URL = 'https://archive-api.open-meteo.com/v1/archive';
  
  static async fetchWeatherData(
    latitude: number,
    longitude: number,
    startDate: Date,
    endDate: Date
  ): Promise<WeatherData> {
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      start_date: format(startDate, 'yyyy-MM-dd'),
      end_date: format(endDate, 'yyyy-MM-dd'),
      hourly: 'temperature_2m',
      timezone: 'auto'
    });

    const response = await fetch(`${this.BASE_URL}?${params}`);
    
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.statusText}`);
    }
    
    return response.json();
  }

  static async fetchPolygonData(
    coordinates: [number, number][],
    startDate: Date,
    endDate: Date
  ): Promise<WeatherData> {
    // Calculate centroid of polygon for API call
    const centroid = this.calculateCentroid(coordinates);
    return this.fetchWeatherData(centroid[0], centroid[1], startDate, endDate);
  }

  private static calculateCentroid(coordinates: [number, number][]): [number, number] {
    const x = coordinates.reduce((sum, coord) => sum + coord[0], 0) / coordinates.length;
    const y = coordinates.reduce((sum, coord) => sum + coord[1], 0) / coordinates.length;
    return [x, y];
  }
}