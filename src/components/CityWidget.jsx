import { Link } from 'react-router-dom';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { ArrowUpward, ArrowDownward } from '@mui/icons-material';

const CityWidget = ({ city }) => {
  // Linear trend data for M values (first chart)
  const forecastChartData = city.forecastTrend.map((value, index) => ({
    index,
    value,
  }));

  // Dramatic wave data for % values (second chart)
  const percentageChartData = (city.percentageTrend || city.forecastTrend).map((value, index) => ({
    index,
    value,
  }));

  const isPositiveTrend = city.forecastChange >= 0;

  return (
    <Link
      to={`/details/${city.id}`}
      className="relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm 
                 rounded-2xl p-6 cursor-pointer
                 transition-all duration-300 hover:shadow-lg 
                 hover:shadow-cyan-500/20 hover:scale-[1.02] 
                 w-64 min-w-[16rem] sm:w-72 sm:min-w-[18rem] md:w-80 md:min-w-[20rem]
                 border-2 border-transparent
                 before:absolute before:inset-0 before:rounded-2xl before:p-[2px] 
                 before:bg-gradient-to-br before:from-blue-500 before:via-cyan-400 before:to-green-400
                 before:-z-10 before:content-[''] block no-underline"
      style={{
        background:
          'linear-gradient(135deg, rgba(30, 41, 59, 0.4) 0%, rgba(15, 23, 42, 0.4) 100%)',
      }}
    >
      {/* Gradient Border Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-400 to-green-400 opacity-50 -z-20" />
      <div className="absolute inset-[2px] rounded-2xl bg-slate-900/90 -z-10" />

      {/* City Name */}
      <div className="text-white text-xl font-semibold mb-6">{city.name}</div>

      {/* First Forecast Section with Chart */}
      <div className="mb-6">
        <div className="text-gray-400 text-sm mb-2">Forecast</div>
        <div className="flex items-center gap-3">
          <div className="text-white text-3xl font-bold shrink-0">{city.forecast}</div>
          <div className="flex-1 h-16 relative">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastChartData} margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                <defs>
                  <linearGradient id="lineGradient1" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <Line
                  type="natural"
                  dataKey="value"
                  stroke="url(#lineGradient1)"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{
                    r: 6,
                    fill: '#60a5fa',
                    stroke: '#fff',
                    strokeWidth: 2,
                  }}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className={isPositiveTrend ? 'text-green-400' : 'text-red-400'}>
            {isPositiveTrend ? (
              <ArrowUpward fontSize="large" />
            ) : (
              <ArrowDownward fontSize="large" />
            )}
          </div>
        </div>
      </div>

      {/* Second Forecast Section with Chart */}
      <div>
        <div className="text-gray-400 text-sm mb-2">Forecast</div>
        <div className="flex items-center gap-3">
          <div className="text-white text-3xl font-bold shrink-0">
            {city.forecastPercentage}
          </div>
          <div className="flex-1 h-16 relative">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={percentageChartData} margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                <defs>
                  <linearGradient id="lineGradient2" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
                <Line
                  type="natural"
                  dataKey="value"
                  stroke="url(#lineGradient2)"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{
                    r: 6,
                    fill: '#60a5fa',
                    stroke: '#fff',
                    strokeWidth: 2,
                  }}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className={!isPositiveTrend ? 'text-green-400' : 'text-red-400'}>
            {!isPositiveTrend ? (
              <ArrowUpward fontSize="large" />
            ) : (
              <ArrowDownward fontSize="large" />
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CityWidget;
