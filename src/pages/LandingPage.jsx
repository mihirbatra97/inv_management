import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import CityWidget from '../components/CityWidget';
import WorldMap from '../components/WorldMap/index';
import PositionSelector from '../components/positionSelector';
import { citiesData } from '../data/mockData';
import { Info } from '@mui/icons-material';

const LandingPage = () => {
  const [widgetAlignment, setWidgetAlignment] = useState('bottom');

  // dynamically measured widget dimensions
  const widgetRef = useRef(null);
  const [widgetHeight, setWidgetHeight] = useState(200);
  const [widgetWidth, setWidgetWidth] = useState(260);

  useEffect(() => {
    if (!widgetRef.current) return;

    const observer = new ResizeObserver(() => {
      setWidgetHeight(widgetRef.current.clientHeight);
      setWidgetWidth(widgetRef.current.clientWidth);
    });

    observer.observe(widgetRef.current);
    return () => observer.disconnect();
  }, []);

  // container alignment classes
  const getWidgetContainerClass = () => {
    switch (widgetAlignment) {
      case 'right':
        return 'right-6 top-32 bottom-6';
      case 'top':
        return 'top-20 left-6 right-6';
      case 'bottom':
        return 'bottom-6 left-6 right-6';
      case 'left':
      default:
        return 'left-6 top-32 bottom-6';
    }
  };

  const isHorizontal = widgetAlignment === 'top' || widgetAlignment === 'bottom';
  const isVertical = widgetAlignment === 'left' || widgetAlignment === 'right';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />

      <div className="relative h-[calc(100vh-60px)] overflow-hidden">
        {/* BACKGROUND MAP */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <WorldMap cities={citiesData} />
        </motion.div>

        {/* GREETING */}
        <motion.div
          className="absolute top-6 left-6 z-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-white text-2xl font-semibold mb-2">Hello User,</h2>
          <div className="flex items-center gap-2 bg-cyan-500/20 backdrop-blur-sm border border-cyan-500/30 rounded-full px-4 py-2">
            <Info className="text-cyan-400 text-sm" />
            <span className="text-cyan-400 text-sm font-medium">There are 2 Ic action items</span>
          </div>
        </motion.div>

        {/* POSITION PICKER */}
        <motion.div
          className="absolute top-20 right-6 z-30 bg-slate-900/95 backdrop-blur-sm border border-cyan-500/30 rounded-lg p-3 shadow-lg shadow-cyan-500/10"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
        >
          <div className="text-cyan-400 text-xs font-semibold mb-2 px-1">Widget Position:</div>

          {/* ⭐ USE THE NEW DROPDOWN HERE */}
          <PositionSelector
            widgetAlignment={widgetAlignment}
            setWidgetAlignment={setWidgetAlignment}
          />
        </motion.div>

        {/* ⭐ FIXED VIEWPORT (no scrollbar inside this area) */}
        <motion.div
          className={`absolute ${getWidgetContainerClass()} z-10`}
          style={{
            height: isHorizontal ? widgetHeight + 30 : 'auto',
            width: isVertical ? widgetWidth + 30 : 'auto',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          key={widgetAlignment}
        >
          {/* ⭐ INNER SCROLLABLE WRAPPER */}
          <div
            className={`
              h-full w-full
              ${isHorizontal ? 'overflow-x-auto overflow-y-hidden' : 'overflow-y-auto overflow-x-hidden'}
              scrollbar-thin scrollbar-thumb-cyan-500/60 scrollbar-track-transparent
            `}
          >
            {/* ⭐ CONTENT with GAP preventing overlap */}
            <div
              className={`
                flex gap-4
                ${isVertical ? 'flex-col py-2 pr-8 pl-2' : 'flex-row px-2 pb-12'}
              `}
            >
              {citiesData.map((city, index) => (
                <motion.div
                  key={city.id}
                  ref={index === 0 ? widgetRef : null}
                  className="shrink-0"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <CityWidget city={city} />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;
