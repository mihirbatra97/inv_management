import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PositionSelector = ({ widgetAlignment, setWidgetAlignment }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const positions = ['left', 'right', 'top', 'bottom'];

  return (
    <div className="relative w-full">
      {/* MAIN BUTTON */}
      <button
        onClick={() => setShowDropdown((prev) => !prev)}
        className="w-full px-4 py-2 rounded text-xs font-medium bg-slate-800 text-cyan-400 hover:bg-slate-700 transition-all flex justify-between items-center"
      >
        {widgetAlignment.charAt(0).toUpperCase() + widgetAlignment.slice(1)}
        <span className="ml-2 text-cyan-400 text-sm">▾</span>
      </button>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
            className="absolute mt-2 w-full bg-slate-900/95 backdrop-blur-sm border border-cyan-500/30 rounded-lg shadow-lg shadow-cyan-500/20 z-50"
          >
            {positions.map((pos) => (
              <button
                key={pos}
                onClick={() => {
                  setWidgetAlignment(pos);
                  setShowDropdown(false);
                }}
                className={`block w-full text-left px-4 py-2 text-xs font-medium rounded transition-all ${
                  widgetAlignment === pos
                    ? 'bg-cyan-500 text-white'
                    : 'text-cyan-400 hover:bg-slate-800'
                }`}
              >
                {pos.charAt(0).toUpperCase() + pos.slice(1)}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PositionSelector;
