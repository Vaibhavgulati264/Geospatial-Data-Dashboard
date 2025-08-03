import React from 'react';
import Sidebar from '../Sidebar/Sidebar';
import TimelineSlider from '../Timeline/TimelineSlider';
import MapView from '../Map/MapView';

const Layout: React.FC = () => {
  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Timeline at the top */}
      <TimelineSlider />
      
      {/* Main content area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Map view */}
        <div className="flex-1">
          <MapView />
        </div>
      </div>
    </div>
  );
};

export default Layout;