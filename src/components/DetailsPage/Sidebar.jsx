import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowBack, Menu, FilterAlt, Email } from '@mui/icons-material';
import { IconButton } from '@mui/material';

/**
 * Sidebar Component for Details Page
 * Features:
 * - Collapsible sidebar with toggle
 * - Back button to landing page
 * - Stack information display
 * - List of selectable cards
 * - Active card highlighting
 */
const Sidebar = ({ sidebarOpen, setSidebarOpen, selectedCard, setSelectedCard, cards }) => {
  const [activeTab, setActiveTab] = useState('backlog');
  const [showFilters, setShowFilters] = useState(false);

  // Filter cards based on active tab (placeholder logic)
  const filteredCards = cards;

  return (
    <div
      className={`${
        sidebarOpen ? 'w-64' : 'w-16'
      } bg-slate-900/50 backdrop-blur-sm border-r border-cyan-500/20 transition-all duration-300 flex flex-col`}
    >
      {/* Sidebar Header */}
      <div className="p-4 border-b border-cyan-500/20 flex items-center justify-between">
        <IconButton onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white">
          <Menu className="text-white" />
        </IconButton>
        {sidebarOpen && (
          <Link to="/">
            <IconButton className="text-white">
              <ArrowBack className="text-white" />
            </IconButton>
          </Link>
        )}
      </div>

      {sidebarOpen && (
        <>
          {/* Back Button */}
          <div className="p-4 border-b border-cyan-500/20">
            <Link to="/">
              <IconButton size="small" className="text-white">
                <ArrowBack className="text-white" fontSize="small" />
              </IconButton>
            </Link>
          </div>

          {/* Color Indicators */}
          <div className="px-4 py-3 border-b border-cyan-500/20">
            <div className="flex gap-2">
              <div className="w-8 h-3 bg-slate-600 rounded"></div>
              <div className="w-8 h-3 bg-cyan-500 rounded"></div>
              <div className="w-8 h-3 bg-slate-600 rounded"></div>
              <div className="w-8 h-3 bg-slate-600 rounded"></div>
              <div className="w-8 h-3 bg-slate-600 rounded"></div>
            </div>
          </div>

          {/* Stack Title */}
          <div className="px-4 py-3 border-b border-cyan-500/20">
            <h2 className="text-white text-lg font-semibold">Sample Stack</h2>
          </div>

          {/* Tabs */}
          <div className="border-b border-cyan-500/20">
            <div className="flex text-xs">
              <button
                onClick={() => setActiveTab('backlog')}
                className={`flex-1 py-3 px-2 font-medium transition-colors ${
                  activeTab === 'backlog'
                    ? 'text-cyan-400 border-b-2 border-cyan-400'
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                BACKLOG (238)
              </button>
              <button
                onClick={() => setActiveTab('pending')}
                className={`flex-1 py-3 px-2 font-medium transition-colors ${
                  activeTab === 'pending'
                    ? 'text-cyan-400 border-b-2 border-cyan-400'
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                PENDING (0)
              </button>
              <button
                onClick={() => setActiveTab('signoff')}
                className={`flex-1 py-3 px-2 font-medium transition-colors ${
                  activeTab === 'signoff'
                    ? 'text-cyan-400 border-b-2 border-cyan-400'
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                FINAL SIGN-OFF (0)
              </button>
            </div>
          </div>

          {/* Filter Section */}
          <div className="p-4 border-b border-cyan-500/20">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-cyan-400 text-sm font-medium"
            >
              <span>Filter</span>
              <FilterAlt fontSize="small" />
            </button>
            {showFilters && (
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="filter1" className="rounded" />
                  <label htmlFor="filter1" className="text-xs text-gray-300">
                    Show completed
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="filter2" className="rounded" />
                  <label htmlFor="filter2" className="text-xs text-gray-300">
                    Show archived
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Cards List */}
          <div className="flex-1 overflow-y-auto">
            {filteredCards.map((card) => (
              <div
                key={card.id}
                onClick={() => setSelectedCard(card)}
                className={`p-3 border-b border-cyan-500/20 cursor-pointer transition-all ${
                  selectedCard.id === card.id
                    ? 'bg-slate-700/50 border-l-4 border-l-cyan-500'
                    : 'hover:bg-slate-800/30'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-gray-500"
                      onClick={(e) => e.stopPropagation()}
                    />
                    <div className="flex gap-1.5">
                      <span className="text-[10px] px-2 py-0.5 bg-slate-700 text-gray-300 rounded font-medium">
                        ↓ F'CAST STAB.
                      </span>
                      <span className="text-[10px] px-2 py-0.5 bg-slate-700 text-gray-300 rounded font-medium">
                        ↑ F'CAST ACC.
                      </span>
                    </div>
                  </div>
                  <IconButton size="small" onClick={(e) => e.stopPropagation()}>
                    <Email className="text-cyan-400" sx={{ fontSize: 16 }} />
                  </IconButton>
                </div>
                <div className="text-white text-xs font-normal pl-6">{card.title}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Sidebar;
