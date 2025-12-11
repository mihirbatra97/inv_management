import { Warning, Launch, Refresh, KeyboardArrowDown, Description } from '@mui/icons-material';
import { IconButton, Switch } from '@mui/material';

/**
 * Details Header Component
 * Displays:
 * - Stack title and ID
 * - Forecast metrics
 * - Action buttons (refresh, user profile)
 */
const DetailsHeader = ({ selectedCard }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border-b border-cyan-500/20">
      {/* Top Row */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <IconButton size="small">
            <KeyboardArrowDown className="text-cyan-400" fontSize="small" />
          </IconButton>
          <Warning className="text-yellow-500" fontSize="small" />
          <span className="text-white font-semibold text-sm">Sample Stack</span>
          <span className="text-gray-500 text-xs">|</span>
          <span className="text-gray-400 text-xs">Stock Id: {selectedCard.id}</span>
          <IconButton size="small">
            <Launch className="text-cyan-400" sx={{ fontSize: 14 }} />
          </IconButton>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-slate-700/50 px-4 py-2 rounded">
            <div className="text-gray-400 text-[10px] mb-0.5">FORECAST</div>
            <div className="text-white font-bold text-sm">89%</div>
          </div>
          <div className="bg-slate-700/50 px-4 py-2 rounded">
            <div className="text-gray-400 text-[10px] mb-0.5">FORECAST</div>
            <div className="text-white font-bold text-sm">80%</div>
          </div>
          <IconButton size="small">
            <Refresh className="text-cyan-400" fontSize="small" />
          </IconButton>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="flex items-center gap-6 px-4 py-2">
        <div className="flex items-center gap-2">
          <Description className="text-gray-400" sx={{ fontSize: 16 }} />
          <span className="text-gray-300 text-xs">SPECIAL REQUIREMENTS</span>
          <Switch size="small" />
        </div>
        <button className="flex items-center gap-1 px-3 py-1 bg-slate-700/50 text-gray-300 text-xs rounded">
          <span>INCLUDE</span>
          <KeyboardArrowDown sx={{ fontSize: 14 }} />
        </button>
      </div>
    </div>
  );
};

export default DetailsHeader;
