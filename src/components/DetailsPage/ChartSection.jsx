import { Info, MoreVert, KeyboardArrowDown } from '@mui/icons-material';
import { IconButton, Switch } from '@mui/material';
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, ReferenceLine } from 'recharts';

/**
 * Chart Section Component
 * Features:
 * - Interactive chart with Historical and Forecast data
 * - Toggle switches to show/hide different data lines
 * - Dropdowns for filtering
 * - Tooltips on hover
 * - Dashed divider between Historical and Forecast sections
 */
const ChartSection = ({
  quarterlyData,
  showAIForecast,
  setShowAIForecast,
  showFinalForecast,
  setShowFinalForecast,
  showConsumption,
  setShowConsumption,
  showPrevQuarterForecast,
  setShowPrevQuarterForecast,
}) => {
  return (
    <div className="bg-slate-900/30 backdrop-blur-sm border border-cyan-500/20 rounded-lg p-6 mb-6">
      {/* Chart Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 text-gray-400 text-xs hover:text-gray-300">
            <span>Forecast Horizon</span>
          </button>
          <button className="flex items-center gap-1 text-gray-400 text-xs hover:text-gray-300">
            <span>Latest Issue</span>
            <KeyboardArrowDown sx={{ fontSize: 14 }} />
          </button>
          <IconButton size="small">
            <Info className="text-gray-400" sx={{ fontSize: 16 }} />
          </IconButton>
          <div className="flex items-center gap-1">
            <Switch size="small" defaultChecked />
            <span className="text-gray-400 text-xs">SHOW CONFIDENCE INTERVAL</span>
          </div>
        </div>
      </div>

      {/* Legend & Switches - Single Row */}
      <div className="flex items-center gap-6 mb-4 text-xs">
        <div className="flex items-center gap-2">
          <Switch
            checked={showAIForecast}
            onChange={(e) => setShowAIForecast(e.target.checked)}
            size="small"
          />
          <span className="text-gray-300">AI FORECAST</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
          <span className="text-gray-300">88%</span>
        </div>
        <div className="flex items-center gap-2">
          <Switch
            checked={showFinalForecast}
            onChange={(e) => setShowFinalForecast(e.target.checked)}
            size="small"
          />
          <span className="text-gray-300">FINAL FORECAST</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
          <span className="text-gray-300">80%</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-cyan-400">—</span>
          <span className="text-gray-300">Consumption</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-green-400">⋯</span>
          <span className="text-gray-300">AI Forecast</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-yellow-400">⋯</span>
          <span className="text-gray-300">Final Forecast</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-500">⋯</span>
          <span className="text-gray-300">Previous Quarter Final Forecast</span>
        </div>
      </div>

      {/* Section Labels - Centered with Divider */}
      <div className="relative mb-2">
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-8">
            <span className="text-white text-xs font-medium">HISTORICAL</span>
            <div className="w-px h-4 bg-cyan-500"></div>
            <span className="text-cyan-400 text-xs font-medium">FORECAST</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-96 bg-slate-900/50 rounded-lg p-4 relative">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={quarterlyData} margin={{ top: 10, right: 20, left: 50, bottom: 30 }}>
            <defs>
              {/* Define gradient for vertical divider */}
              <linearGradient id="dividerGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
                <stop offset="50%" stopColor="#06b6d4" stopOpacity="1" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={true} />
            <XAxis
              dataKey="quarter"
              stroke="#475569"
              tick={{ fill: '#64748b', fontSize: 10 }}
              axisLine={{ stroke: '#475569' }}
            />
            <YAxis
              stroke="#475569"
              tick={{ fill: '#64748b', fontSize: 10 }}
              axisLine={{ stroke: '#475569' }}
              label={{
                value: 'CONSUMPTION (FT THOUSANDS)',
                angle: -90,
                position: 'insideLeft',
                style: { fill: '#64748b', fontSize: 10 },
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #06b6d4',
                borderRadius: '8px',
                fontSize: '11px',
              }}
              labelStyle={{ color: '#06b6d4' }}
            />
            {/* Vertical divider line between Historical and Forecast */}
            <ReferenceLine
              x={quarterlyData[6]?.quarter}
              stroke="#06b6d4"
              strokeDasharray="4 4"
              strokeWidth={1.5}
            />
            {showConsumption && (
              <Line
                type="monotone"
                dataKey="consumption"
                stroke="#06b6d4"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#06b6d4', strokeWidth: 0 }}
                connectNulls
              />
            )}
            {showAIForecast && (
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#22c55e"
                strokeWidth={2.5}
                strokeDasharray="5 5"
                dot={{ r: 3, fill: '#22c55e', strokeWidth: 0 }}
              />
            )}
            {showFinalForecast && (
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#eab308"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#eab308', strokeWidth: 0 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartSection;
