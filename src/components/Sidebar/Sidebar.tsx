import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Trash2, Plus, Settings } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import DataSourceConfig from './DataSourceConfig';
import PolygonManager from './PolygonManager';

const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<'polygons' | 'datasources'>('polygons');
  const { setIsDrawing, isDrawing } = useAppStore();

  const handleStartDrawing = () => {
    setIsDrawing(true);
  };

  if (isCollapsed) {
    return (
      <div className="w-12 bg-white border-r border-gray-200 flex flex-col items-center py-4">
        <button
          onClick={() => setIsCollapsed(false)}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    );
  }

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-gray-900">
            Geospatial Dashboard
          </h1>
          <button
            onClick={() => setIsCollapsed(true)}
            className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex mt-4 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('polygons')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'polygons'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Polygons
          </button>
          <button
            onClick={() => setActiveTab('datasources')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'datasources'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Data Sources
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'polygons' && (
          <div className="p-4 space-y-4">
            {/* Draw Polygon Button */}
            <button
              onClick={handleStartDrawing}
              disabled={isDrawing}
              className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-colors ${
                isDrawing
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
              }`}
            >
              <Plus size={20} />
              {isDrawing ? 'Drawing...' : 'Draw New Polygon'}
            </button>

            {isDrawing && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Drawing Instructions:</strong>
                  <br />• Click on the map to add points (3-12 points)
                  <br />• Double-click to complete the polygon
                </p>
              </div>
            )}

            <PolygonManager />
          </div>
        )}
        
        {activeTab === 'datasources' && (
          <div className="p-4">
            <DataSourceConfig />
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;