# Geospatial Data Dashboard

A sophisticated React + TypeScript dashboard for visualizing dynamic data over maps and timelines, featuring polygon drawing tools and real-time data integration with the Open-Meteo API.

## 🚀 Features

### Core Functionality
- **Interactive Timeline Slider**: Navigate through 30-day windows with hourly resolution
- **Dynamic Map Interface**: Interactive mapping with polygon drawing capabilities  
- **Polygon Management**: Create, delete, and manage spatial regions (3-12 vertices)
- **Real-time Data Integration**: Live weather data from Open-Meteo API
- **Advanced Color Coding**: User-defined threshold rules for data visualization
- **Responsive Design**: Optimized for desktop data analysis workflows

### Technical Features
- **State Management**: Zustand for efficient state handling
- **Mapping**: React-Leaflet with OpenStreetMap tiles
- **TypeScript**: Full type safety throughout the application
- **Modern UI**: Clean, professional dashboard design
- **API Integration**: RESTful integration with external weather APIs

## 🛠 Tech Stack

### Required
- **React 18** with TypeScript
- **Zustand** for state management  
- **React-Leaflet** for mapping functionality
- **Tailwind CSS** for styling
- **date-fns** for date manipulation
- **rc-slider** for timeline controls

### APIs
- **Open-Meteo Archive API**: Historical weather data

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd geospatial-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## 🎯 Usage Instructions

### 1. Timeline Navigation
- Use the single slider to select a specific hour
- Use the range slider to select a time window
- Navigate across a 30-day period (15 days before/after today)

### 2. Drawing Polygons
- Click "Draw New Polygon" in the sidebar
- Click on the map to add points (minimum 3, maximum 12)
- Double-click to complete the polygon
- Polygons automatically fetch and display weather data

### 3. Data Source Configuration
- Switch to the "Data Sources" tab in the sidebar
- Configure color rules with operators (<, >, <=, >=, =)
- Set threshold values and associated colors
- Rules are applied automatically to all polygons

### 4. Map Interaction
- Pan and zoom the map to explore different regions
- Use "Reset View" to return to default position (Kolkata, India)
- Polygons persist and update colors based on timeline selection

## 🌐 API Integration

### Open-Meteo API
The application integrates with the Open-Meteo Archive API for historical weather data:

**Endpoint**: `https://archive-api.open-meteo.com/v1/archive`

**Parameters**:
- `latitude`, `longitude`: Geographic coordinates
- `start_date`, `end_date`: Date range in YYYY-MM-DD format
- `hourly`: Data fields (currently temperature_2m)
- `timezone`: Automatic timezone detection

**No API Key Required**: Open-Meteo provides free access to historical weather data

### Data Processing
- Polygon centroids are calculated for API queries
- Hourly temperature data is fetched for the full 30-day window
- Color rules are applied in real-time based on timeline selection
- Data is cached to optimize API usage

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3B82F6) for main actions and selections
- **Secondary**: Emerald (#10B981) for range selections
- **Accent**: Orange (#F97316) for highlights and warnings
- **Status Colors**: Success, warning, and error states

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- **Scale**: Consistent spacing and sizing throughout

### Layout
- **Responsive Grid**: Optimized for desktop-first data analysis
- **8px Spacing System**: Consistent spacing throughout the interface
- **Component Hierarchy**: Clear visual organization and information architecture

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   └── Layout.tsx           # Main application layout
│   ├── Map/
│   │   ├── MapView.tsx          # Main map container
│   │   └── PolygonLayer.tsx     # Polygon rendering and management
│   ├── Sidebar/
│   │   ├── Sidebar.tsx          # Main sidebar container
│   │   ├── PolygonManager.tsx   # Polygon list and controls
│   │   └── DataSourceConfig.tsx # Data source and color rule config
│   └── Timeline/
│       └── TimelineSlider.tsx   # Timeline slider component
├── store/
│   └── useAppStore.ts           # Zustand state management
├── types/
│   └── index.ts                 # TypeScript type definitions
├── utils/
│   ├── api.ts                   # Open-Meteo API integration
│   └── colorUtils.ts            # Color rule processing utilities
├── App.tsx                      # Root application component
├── main.tsx                     # Application entry point
└── index.css                    # Global styles and Tailwind imports
```

## 🔧 Configuration

### Environment Variables
No environment variables are required. The application uses public APIs that don't require authentication.

### Customization
- **Default Location**: Currently set to Kolkata, India (22.5726°N, 88.3639°E)
- **Time Window**: 30 days (15 before/after current date)
- **Data Sources**: Extensible system for adding new data sources
- **Color Rules**: Fully customizable threshold-based coloring

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub repository
2. Connect repository to Vercel
3. Deploy with default Vite settings

### Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

### Other Platforms
The application builds to static files and can be deployed to any static hosting service.

## 📊 Performance Considerations

- **API Caching**: Polygon data is cached to minimize API requests
- **Optimized Rendering**: Efficient polygon updates on timeline changes
- **Lazy Loading**: Components load only when needed
- **Memory Management**: Proper cleanup of map layers and event listeners

## 🔮 Future Enhancements

### Potential Features
- **Additional Data Sources**: Support for multiple weather parameters
- **Polygon Editing**: Vertex manipulation and shape modification
- **Data Export**: CSV/JSON export of polygon data
- **Animation**: Smooth transitions for timeline scrubbing
- **Persistence**: Local storage for polygon and configuration data

### Technical Improvements
- **Progressive Web App**: Offline capability and app-like experience
- **Advanced Caching**: Service worker for API response caching
- **Performance**: Virtual scrolling for large polygon lists
- **Accessibility**: Enhanced keyboard navigation and screen reader support

## 📄 License

This project is part of a hiring assignment for Mind Webs Ventures and is intended for evaluation purposes.

## 📞 Contact

For questions about this implementation:
- Email: hiring-submissions@mindwebs.org
- Assignment Deadline: August 6th, 2025 - 4:30 PM IST

---

**Developed with** ❤️ **using React, TypeScript, and modern web technologies**