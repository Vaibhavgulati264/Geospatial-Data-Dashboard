export interface DataPoint {
  timestamp: string;
  value: number;
}

export interface Polygon {
  id: string;
  name: string;
  coordinates: [number, number][];
  dataSource: string;
  color: string;
  data?: DataPoint[];
}

export interface ColorRule {
  operator: '<' | '>' | '<=' | '>=' | '=';
  value: number;
  color: string;
}

export interface DataSource {
  id: string;
  name: string;
  field: string;
  unit: string;
  colorRules: ColorRule[];
}

export interface TimeRange {
  start: Date;
  end: Date;
}

export interface AppState {
  selectedTime: Date;
  timeRange: TimeRange | null;
  polygons: Polygon[];
  dataSources: DataSource[];
  selectedDataSource: string;
  isDrawing: boolean;
  mapCenter: [number, number];
  mapZoom: number;
}