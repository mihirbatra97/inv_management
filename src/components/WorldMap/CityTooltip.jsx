import { motion } from 'framer-motion';

const CityTooltip = ({ city }) => {
  const color = city.id === 3 || city.id === 4 ? '#00e676' : '#ff4081';

  return (
    <motion.g
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <defs>
        <filter id={`shadow-${city.id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
          <feOffset dx="0" dy="2" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.3" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect
        x={12}
        y={-28}
        width={140}
        height={50}
        fill="#0a1929"
        stroke={color}
        strokeWidth={1.5}
        rx={6}
        opacity={0.98}
        filter={`url(#shadow-${city.id})`}
      />

      <text x={82} y={-12} textAnchor="middle" fill={color} fontSize={12} fontWeight="600">
        {city.name}
      </text>

      <line x1={22} y1={-6} x2={142} y2={-6} stroke={color} strokeWidth={0.5} opacity={0.3} />

      <text x={82} y={4} textAnchor="middle" fill="#94a3b8" fontSize={9}>
        Forecast
      </text>

      <text x={82} y={16} textAnchor="middle" fill="#fff" fontSize={13} fontWeight="bold">
        {city.forecast}
      </text>
    </motion.g>
  );
};

export default CityTooltip;
