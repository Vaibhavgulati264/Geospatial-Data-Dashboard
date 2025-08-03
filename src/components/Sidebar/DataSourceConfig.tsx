import React, { useState } from 'react';
import { Plus, Trash2, Settings, Palette } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { DEFAULT_COLORS, OPERATORS } from '../../utils/colorUtils';
import type { ColorRule } from '../../types';

const DataSourceConfig: React.FC = () => {
  const { dataSources, selectedDataSource, setSelectedDataSource, updateDataSourceColorRules } = useAppStore();
  const [expandedSource, setExpandedSource] = useState<string | null>('temperature');

  const selectedSource = dataSources.find(ds => ds.id === selectedDataSource);

  const addColorRule = (dataSourceId: string) => {
    const dataSource = dataSources.find(ds => ds.id === dataSourceId);
    if (!dataSource) return;

    const newRule: ColorRule = {
      operator: '>=',
      value: 0,
      color: DEFAULT_COLORS[dataSource.colorRules.length % DEFAULT_COLORS.length]
    };

    updateDataSourceColorRules(dataSourceId, [...dataSource.colorRules, newRule]);
  };

  const removeColorRule = (dataSourceId: string, index: number) => {
    const dataSource = dataSources.find(ds => ds.id === dataSourceId);
    if (!dataSource) return;

    const updatedRules = dataSource.colorRules.filter((_, i) => i !== index);
    updateDataSourceColorRules(dataSourceId, updatedRules);
  };

  const updateColorRule = (dataSourceId: string, index: number, updates: Partial<ColorRule>) => {
    const dataSource = dataSources.find(ds => ds.id === dataSourceId);
    if (!dataSource) return;

    const updatedRules = dataSource.colorRules.map((rule, i) =>
      i === index ? { ...rule, ...updates } : rule
    );
    updateDataSourceColorRules(dataSourceId, updatedRules);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Settings size={20} className="text-gray-600" />
        <h3 className="text-sm font-medium text-gray-900">Data Source Configuration</h3>
      </div>

      {/* Data Source Selection */}
      <div className="space-y-2">
        <label className="text-xs font-medium text-gray-700 uppercase tracking-wide">
          Active Data Source
        </label>
        <select
          value={selectedDataSource}
          onChange={(e) => setSelectedDataSource(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
        >
          {dataSources.map((source) => (
            <option key={source.id} value={source.id}>
              {source.name} ({source.unit})
            </option>
          ))}
        </select>
      </div>

      {/* Color Rules Configuration */}
      {dataSources.map((dataSource) => (
        <div key={dataSource.id} className="border border-gray-200 rounded-lg">
          <button
            onClick={() => setExpandedSource(
              expandedSource === dataSource.id ? null : dataSource.id
            )}
            className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Palette size={16} className="text-gray-500" />
              <span className="text-sm font-medium text-gray-900">
                {dataSource.name} Color Rules
              </span>
            </div>
            <span className="text-xs text-gray-500">
              {dataSource.colorRules.length} rules
            </span>
          </button>

          {expandedSource === dataSource.id && (
            <div className="border-t border-gray-200 p-3 space-y-3">
              {/* Color Rules List */}
              <div className="space-y-2">
                {dataSource.colorRules.map((rule, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded border">
                    <select
                      value={rule.operator}
                      onChange={(e) => updateColorRule(dataSource.id, index, { 
                        operator: e.target.value as ColorRule['operator'] 
                      })}
                      className="px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      {OPERATORS.map((op) => (
                        <option key={op.value} value={op.value}>
                          {op.label}
                        </option>
                      ))}
                    </select>
                    
                    <input
                      type="number"
                      value={rule.value}
                      onChange={(e) => updateColorRule(dataSource.id, index, { 
                        value: parseFloat(e.target.value) 
                      })}
                      className="w-20 px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                      step="0.1"
                    />
                    
                    <input
                      type="color"
                      value={rule.color}
                      onChange={(e) => updateColorRule(dataSource.id, index, { 
                        color: e.target.value 
                      })}
                      className="w-8 h-6 border border-gray-300 rounded cursor-pointer"
                    />
                    
                    <button
                      onClick={() => removeColorRule(dataSource.id, index)}
                      className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Rule Button */}
              <button
                onClick={() => addColorRule(dataSource.id)}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors text-sm text-gray-700"
              >
                <Plus size={16} />
                Add Color Rule
              </button>

              {/* Rule Preview */}
              <div className="mt-3 p-2 bg-gray-100 rounded">
                <h4 className="text-xs font-medium text-gray-700 mb-2">Color Preview:</h4>
                <div className="flex flex-wrap gap-1">
                  {dataSource.colorRules.map((rule, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-1 px-2 py-1 bg-white rounded text-xs border"
                    >
                      <div
                        className="w-3 h-3 rounded border"
                        style={{ backgroundColor: rule.color }}
                      />
                      <span>
                        {rule.operator} {rule.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Footer */}
      <div className="border-t border-gray-200 p-4">
        <div className="text-xs text-gray-500 space-y-1">
          <p>• Draw polygons with 3-12 points</p>
          <p>• Data updates automatically with timeline</p>
          <p>• Colors based on threshold rules</p>
        </div>
      </div>
    </div>
  );
};

export default DataSourceConfig;