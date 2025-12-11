import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { sidebarCardsData, generateQuarterlyData } from '../data/mockData';
import Sidebar from '../components/DetailsPage/Sidebar';
import DetailsHeader from '../components/DetailsPage/DetailsHeader';
import ChartSection from '../components/DetailsPage/ChartSection';
import DataTable from '../components/DetailsPage/DataTable';

/**
 * Details Page Component
 * Main page showing detailed analytics for a selected city
 * Features:
 * - Collapsible sidebar with selectable cards
 * - Interactive chart with Historical/Forecast data
 * - Data table synchronized with chart
 * - Toggle switches to control chart lines
 * - Dynamic data updates based on card selection
 */
const DetailsPage = () => {
  const { cityId } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedCard, setSelectedCard] = useState(sidebarCardsData[0]);
  const [showAIForecast, setShowAIForecast] = useState(true);
  const [showFinalForecast, setShowFinalForecast] = useState(true);
  const [showConsumption, setShowConsumption] = useState(true);
  const [showPrevQuarterForecast, setShowPrevQuarterForecast] = useState(false);

  // Generate quarterly data based on cityId and selectedCard
  // useMemo ensures data regenerates when selectedCard changes
  const quarterlyData = useMemo(
    () => generateQuarterlyData(parseInt(cityId), selectedCard.id),
    [cityId, selectedCard.id]
  );

  // Log data change for debugging
  useEffect(() => {
    console.log('Data updated for card:', selectedCard.id);
  }, [selectedCard.id]);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex">
      {/* Sidebar Component */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        selectedCard={selectedCard}
        setSelectedCard={setSelectedCard}
        cards={sidebarCardsData}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header Component */}
        <DetailsHeader selectedCard={selectedCard} />

        {/* Chart and Table Section */}
        <div className="flex-1 p-6 overflow-auto">
          {/* Chart Component */}
          <ChartSection
            quarterlyData={quarterlyData}
            showAIForecast={showAIForecast}
            setShowAIForecast={setShowAIForecast}
            showFinalForecast={showFinalForecast}
            setShowFinalForecast={setShowFinalForecast}
            showConsumption={showConsumption}
            setShowConsumption={setShowConsumption}
            showPrevQuarterForecast={showPrevQuarterForecast}
            setShowPrevQuarterForecast={setShowPrevQuarterForecast}
          />

          {/* Table Component */}
          <DataTable quarterlyData={quarterlyData} />
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-6 right-6 w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center shadow-lg hover:bg-cyan-600 transition-colors z-50">
        <span className="text-white text-2xl">⊕</span>
      </button>
    </div>
  );
};

export default DetailsPage;
