import { memo } from 'react';
import { Marker } from 'react-simple-maps';
import { motion } from 'framer-motion';
import CityTooltip from './CityTooltip';

const CityMarker = memo(({ city, index, hoveredCity, setHoveredCity }) => {
  const isActive = hoveredCity?.id === city.id;
  const color = city.id === 3 || city.id === 4 ? '#00e676' : '#ff4081';

  return (
    <Marker key={city.id} coordinates={city.coordinates}>
      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: 1.5 + index * 0.15,
          duration: 0.6,
          type: 'spring',
          stiffness: 200,
        }}
        onMouseEnter={() => setHoveredCity(city)}
        onMouseLeave={() => setHoveredCity(null)}
        style={{ cursor: 'pointer' }}
      >
        {/* Pulse ring */}
        <motion.circle
          r={10}
          fill="none"
          stroke={color}
          strokeWidth={2}
          opacity={0.4}
          animate={{ r: [10, 16, 10], opacity: [0.4, 0.1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Hover ring */}
        {isActive && (
          <motion.circle
            r={8}
            fill="none"
            stroke={color}
            strokeWidth={1.5}
            opacity={0.6}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* Center dot */}
        <motion.circle
          r={5}
          fill={color}
          stroke="#fff"
          strokeWidth={2}
          animate={{ scale: isActive ? 1.3 : 1 }}
          transition={{ duration: 0.2 }}
          style={{
            filter: isActive ? 'drop-shadow(0 0 8px currentColor)' : 'none',
          }}
        />

        {isActive && <CityTooltip city={city} />}
      </motion.g>
    </Marker>
  );
});

CityMarker.displayName = 'CityMarker';

export default CityMarker;
