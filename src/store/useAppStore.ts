import { create } from 'zustand';
import { subDays, addDays } from 'date-fns';
import type { AppState, Polygon, DataSource, ColorRule } from '../types';

interface AppActions {
  setSelectedTime: (time: Date) => void;
  setTimeRange: (range: { start: Date; end: Date } | null) => void;
  addPolygon: (polygon: Polygon) => void;
  removePolygon: (id: string) => void;
  updatePolygonData: (id: string, data: any[]) => void;
  setSelectedDataSource: (dataSourceId: string) => void;
  setIsDrawing: (drawing: boolean) => void;
  setMapView: (center: [number, number], zoom: number) => void;
  updateDataSourceColorRules: (dataSourceId: string, rules: ColorRule[]) => void;
  getPolygonColor: (polygon: Polygon, currentValue: number) => string;
}

const defaultDataSources: DataSource[] = [
  {
    id: 'temperature',
    name: 'Temperature',
    field: 'temperature_2m',
    unit: '°C',
    colorRules: [
      { operator: '<', value: 10, color: '#3B82F6' }, // Blue
      { operator: '>=', value: 10, color: '#10B981' }, // Green
      { operator: '>=', value: 25, color: '#F97316' }, // Orange
      { operator: '>=', value: 35, color: '#EF4444' }, // Red
    ]
  }
];

export const useAppStore = create<AppState & AppActions>((set, get) => ({
  // State
  selectedTime: new Date(),
  timeRange: null,
  polygons: [],
  dataSources: defaultDataSources,
  selectedDataSource: 'temperature',
  isDrawing: false,
  mapCenter: [22.5726, 88.3639], // Kolkata coordinates
  mapZoom: 12,

  // Actions
  setSelectedTime: (time) => set({ selectedTime: time }),
  setTimeRange: (range) => set({ timeRange: range }),
  
  addPolygon: (polygon) => set((state) => ({
    polygons: [...state.polygons, polygon]
  })),
  
  removePolygon: (id) => set((state) => ({
    polygons: state.polygons.filter(p => p.id !== id)
  })),
  
  updatePolygonData: (id, data) => set((state) => ({
    polygons: state.polygons.map(p => 
      p.id === id ? { ...p, data } : p
    )
  })),
  
  setSelectedDataSource: (dataSourceId) => set({ selectedDataSource: dataSourceId }),
  setIsDrawing: (drawing) => set({ isDrawing: drawing }),
  setMapView: (center, zoom) => set({ mapCenter: center, mapZoom: zoom }),
  
  updateDataSourceColorRules: (dataSourceId, rules) => set((state) => ({
    dataSources: state.dataSources.map(ds =>
      ds.id === dataSourceId ? { ...ds, colorRules: rules } : ds
    )
  })),
  
  getPolygonColor: (polygon, currentValue) => {
    const state = get();
    const dataSource = state.dataSources.find(ds => ds.id === polygon.dataSource);
    if (!dataSource) return '#6B7280'; // Default gray
    
    // Sort rules by value to apply them in order
    const sortedRules = [...dataSource.colorRules].sort((a, b) => a.value - b.value);
    
    for (let i = sortedRules.length - 1; i >= 0; i--) {
      const rule = sortedRules[i];
      const { operator, value, color } = rule;
      
      switch (operator) {
        case '<':
          if (currentValue < value) return color;
          break;
        case '<=':
          if (currentValue <= value) return color;
          break;
        case '>':
          if (currentValue > value) return color;
          break;
        case '>=':
          if (currentValue >= value) return color;
          break;
        case '=':
          if (Math.abs(currentValue - value) < 0.1) return color;
          break;
      }
    }
    
    return '#6B7280'; // Default gray
  }
}));