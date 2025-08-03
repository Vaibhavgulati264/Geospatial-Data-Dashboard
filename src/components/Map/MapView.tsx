import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { useAppStore } from '../../store/useAppStore';
import PolygonLayer from './PolygonLayer';
import 'leaflet/dist/leaflet.css';

// Fix for default markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface DrawingManagerProps {
  onComplete: (coordinates: [number, number][]) => void;
}

const DrawingManager: React.FC<DrawingManagerProps> = ({ onComplete }) => {
  const map = useMap();
  const { isDrawing, setIsDrawing } = useAppStore();
  const drawingPolygonRef = useRef<L.Polygon | null>(null);
  const drawingPointsRef = useRef<[number, number][]>([]);

  useMapEvents({
    click: (e) => {
      if (!isDrawing) return;

      const { lat, lng } = e.latlng;
      const newPoint: [number, number] = [lat, lng];
      drawingPointsRef.current.push(newPoint);

      // Remove existing drawing polygon
      if (drawingPolygonRef.current) {
        map.removeLayer(drawingPolygonRef.current);
      }

      // Create new polygon with updated points
      if (drawingPointsRef.current.length >= 3) {
        drawingPolygonRef.current = L.polygon(drawingPointsRef.current, {
          color: '#3B82F6',
          fillColor: '#3B82F6',
          fillOpacity: 0.2,
          weight: 2,
          dashArray: '5, 5'
        }).addTo(map);
      } else {
        // Show points for less than 3 points
        drawingPointsRef.current.forEach((point, index) => {
          L.circleMarker(point, {
            color: '#3B82F6',
            fillColor: '#3B82F6',
            fillOpacity: 0.8,
            radius: 6
          }).addTo(map);
        });
      }

      // Complete polygon on 12 points or double-click
      if (drawingPointsRef.current.length >= 12) {
        completeDrawing();
      }
    },
    
    dblclick: () => {
      if (isDrawing && drawingPointsRef.current.length >= 3) {
        completeDrawing();
      }
    }
  });

  const completeDrawing = () => {
    if (drawingPointsRef.current.length >= 3) {
      onComplete([...drawingPointsRef.current]);
    }
    
    // Clean up
    if (drawingPolygonRef.current) {
      map.removeLayer(drawingPolygonRef.current);
    }
    
    drawingPointsRef.current = [];
    setIsDrawing(false);
  };

  // Clean up when drawing is cancelled
  useEffect(() => {
    if (!isDrawing) {
      if (drawingPolygonRef.current) {
        map.removeLayer(drawingPolygonRef.current);
        drawingPolygonRef.current = null;
      }
      drawingPointsRef.current = [];
    }
  }, [isDrawing, map]);

  return null;
};

const MapView: React.FC = () => {
  const { mapCenter, mapZoom, setMapView, addPolygon, selectedDataSource, isDrawing } = useAppStore();

  const handlePolygonComplete = (coordinates: [number, number][]) => {
    const newPolygon = {
      id: `polygon-${Date.now()}`,
      name: `Polygon ${Date.now()}`,
      coordinates,
      dataSource: selectedDataSource,
      color: '#3B82F6'
    };
    
    addPolygon(newPolygon);
  };

  return (
    <div className="relative h-full bg-gray-100">
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        className="h-full w-full"
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <PolygonLayer />
        <DrawingManager onComplete={handlePolygonComplete} />
      </MapContainer>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 z-[1000] space-y-2">
        <button
          onClick={() => setMapView([22.5726, 88.3639], 12)}
          className="bg-white border border-gray-300 px-3 py-2 rounded-md shadow-sm hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700"
        >
          Reset View
        </button>
      </div>

      {isDrawing && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-[1000]">
          <div className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
            <p className="text-sm font-medium">
              Drawing Mode Active - Click to add points (3-12 points), double-click to finish
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;