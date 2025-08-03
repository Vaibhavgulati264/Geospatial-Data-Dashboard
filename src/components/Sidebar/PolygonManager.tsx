import React from 'react';
import { Trash2, MapPin } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { format } from 'date-fns';

const PolygonManager: React.FC = () => {
  const { 
    polygons, 
    removePolygon, 
    dataSources, 
    selectedTime,
    getPolygonColor 
  } = useAppStore();

  const getCurrentValue = (polygon: any): number | null => {
    if (!polygon.data) return null;
    
    const targetTime = selectedTime.toISOString();
    const closestPoint = polygon.data.reduce((closest: any, current: any) => {
      const closestDiff = Math.abs(new Date(closest.timestamp).getTime() - selectedTime.getTime());
      const currentDiff = Math.abs(new Date(current.timestamp).getTime() - selectedTime.getTime());
      return currentDiff < closestDiff ? current : closest;
    });
    
    return closestPoint ? closestPoint.value : null;
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-900">
          Active Polygons ({polygons.length})
        </h3>
      </div>

      {polygons.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <MapPin size={48} className="mx-auto mb-3 text-gray-300" />
          <p className="text-sm">No polygons created yet</p>
          <p className="text-xs text-gray-400">Click "Draw New Polygon" to start</p>
        </div>
      ) : (
        <div className="space-y-2">
          {polygons.map((polygon) => {
            const dataSource = dataSources.find(ds => ds.id === polygon.dataSource);
            const currentValue = getCurrentValue(polygon);
            const currentColor = currentValue !== null ? getPolygonColor(polygon, currentValue) : '#6B7280';
            
            return (
              <div
                key={polygon.id}
                className="border border-gray-200 rounded-lg p-3 hover:border-gray-300 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded border-2 border-white shadow-sm"
                      style={{ backgroundColor: currentColor }}
                    />
                    <span className="text-sm font-medium text-gray-900">
                      {polygon.name}
                    </span>
                  </div>
                  <button
                    onClick={() => removePolygon(polygon.id)}
                    className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <div className="space-y-1 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Data Source:</span>
                    <span className="font-medium">{dataSource?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Points:</span>
                    <span>{polygon.coordinates.length}</span>
                  </div>
                  {currentValue !== null && (
                    <>
                      <div className="flex justify-between">
                        <span>Current Value:</span>
                        <span className="font-medium">
                          {currentValue.toFixed(1)} {dataSource?.unit}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Time:</span>
                        <span>{format(selectedTime, 'HH:mm')}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PolygonManager;