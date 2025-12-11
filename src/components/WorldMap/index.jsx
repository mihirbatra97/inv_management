import { useState } from 'react';
import { ComposableMap, Geographies, Geography, ZoomableGroup } from 'react-simple-maps';
import { motion } from 'framer-motion';
import CityMarker from './CityMarker';
import { useMapZoom } from '../../hooks/useMapZoom';

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const WorldMap = ({ cities }) => {
  const [hoveredCity, setHoveredCity] = useState(null);
  const { position, onMoveEnd, isAnimating } = useMapZoom();

  return (
    <div className="w-full h-full relative map-container">
      {/* Map Instructions */}
      <motion.div
        className="absolute top-4 left-1/2 -translate-x-1/2 z-20 bg-slate-900/90 backdrop-blur-sm rounded-lg px-4 py-2 border border-cyan-500/30"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <p className="text-cyan-400 text-xs font-medium">
          🖱️ Drag to pan • Scroll to zoom • Hover markers for details
        </p>
      </motion.div>

      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 147,
        }}
        className="w-full h-full"
        style={{ cursor: isAnimating ? 'default' : 'grab' }}
      >
        <ZoomableGroup zoom={position.zoom} center={position.coordinates} onMoveEnd={onMoveEnd}>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#1e3a5f"
                  stroke="#2d5f6f"
                  strokeWidth={0.5}
                  style={{
                    default: {
                      outline: 'none',
                    },
                    hover: {
                      fill: '#2d5f6f',
                      outline: 'none',
                    },
                    pressed: {
                      fill: '#1e3a5f',
                      outline: 'none',
                    },
                  }}
                />
              ))
            }
          </Geographies>

          {cities.map((city, index) => (
            <CityMarker
              key={city.id}
              city={city}
              index={index}
              hoveredCity={hoveredCity}
              setHoveredCity={setHoveredCity}
            />
          ))}
        </ZoomableGroup>
      </ComposableMap>
    </div>
  );
};

export default WorldMap;
