// Mock data for cities and their metrics
export const citiesData = [
  {
    id: 1,
    name: 'City 1',
    coordinates: [-74.006, 40.7128], // New York
    forecast: '46.7M',
    forecastValue: 46700000,
    forecastTrend: [42, 40, 43, 38, 42, 45, 41, 44, 48, 45, 47, 44, 46, 46.7],
    percentageTrend: [40, 55, 45, 60, 50, 70, 60, 75, 65, 70, 60, 68, 63, 65],
    forecastPercentage: '65%',
    forecastChange: 5,
  },
  {
    id: 2,
    name: 'City 2',
    coordinates: [-118.2437, 34.0522], // Los Angeles
    forecast: '79.2T',
    forecastValue: 79200000000,
    forecastTrend: [70, 72, 75, 73, 76, 72, 74, 78, 75, 77, 74, 76, 79, 79.2],
    percentageTrend: [35, 50, 40, 55, 45, 65, 55, 70, 60, 68, 58, 65, 60, 62],
    forecastPercentage: '62%',
    forecastChange: -3,
  },
  {
    id: 3,
    name: 'City 3',
    coordinates: [-87.6298, 41.8781], // Chicago
    forecast: '567.5M',
    forecastValue: 567500000,
    forecastTrend: [520, 525, 535, 530, 540, 525, 535, 550, 545, 555, 540, 550, 560, 567.5],
    percentageTrend: [30, 45, 35, 50, 40, 55, 45, 60, 50, 65, 55, 60, 58, 56],
    forecastPercentage: '56%',
    forecastChange: 2,
  },
  {
    id: 4,
    name: 'City 4',
    coordinates: [-95.3698, 29.7604], // Houston
    forecast: '567.9M',
    forecastValue: 567900000,
    forecastTrend: [540, 545, 555, 550, 558, 545, 552, 560, 555, 562, 550, 558, 565, 567.9],
    percentageTrend: [15, 25, 18, 28, 20, 30, 22, 32, 25, 28, 20, 25, 22, 23],
    forecastPercentage: '23%',
    forecastChange: -5,
  },
  {
    id: 5,
    name: 'City 5',
    coordinates: [-122.4194, 37.7749], // San Francisco
    forecast: '$23.5T',
    forecastValue: 23500000000,
    forecastTrend: [20, 20.5, 21.5, 21, 21.8, 20.8, 21.5, 22.5, 22, 22.8, 21.8, 22.5, 23.2, 23.5],
    percentageTrend: [60, 75, 65, 80, 70, 88, 78, 92, 82, 90, 80, 88, 83, 85],
    forecastPercentage: '85%',
    forecastChange: 8,
  },
  {
    id: 6,
    name: 'City 6',
    coordinates: [2.3522, 48.8566], // Paris
    forecast: '614.1M',
    forecastValue: 614100000,
    forecastTrend: [580, 585, 595, 590, 598, 585, 592, 605, 600, 608, 595, 602, 610, 614.1],
    percentageTrend: [20, 35, 25, 42, 30, 48, 38, 52, 42, 50, 40, 45, 38, 39],
    forecastPercentage: '39%',
    forecastChange: 4,
  },
  {
    id: 7,
    name: 'City 7',
    coordinates: [139.6917, 35.6895], // Tokyo
    forecast: '892.3M',
    forecastValue: 892300000,
    forecastTrend: [850, 855, 865, 860, 870, 855, 865, 880, 875, 885, 870, 878, 888, 892.3],
    percentageTrend: [50, 65, 55, 70, 60, 78, 68, 82, 72, 80, 70, 76, 73, 72],
    forecastPercentage: '72%',
    forecastChange: 6,
  },
  {
    id: 8,
    name: 'City 8',
    coordinates: [151.2093, -33.8688], // Sydney
    forecast: '445.8M',
    forecastValue: 445800000,
    forecastTrend: [420, 422, 430, 426, 432, 425, 428, 438, 435, 440, 432, 436, 442, 445.8],
    percentageTrend: [35, 50, 40, 58, 48, 65, 55, 70, 60, 68, 58, 62, 56, 58],
    forecastPercentage: '58%',
    forecastChange: -2,
  },
];

// Generate quarterly data for the details page
export const generateQuarterlyData = (cityId, cardId) => {
  const baseValue = citiesData.find((c) => c.id === cityId)?.forecastValue || 1000000;
  // Use cardId to create variation in data
  const seed = cardId ? parseInt(cardId.replace(/\D/g, '')) % 1000 : 0;
  const quarters = [];
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentQuarter = Math.floor(currentDate.getMonth() / 3) + 1;

  // Historical data (past 6 quarters)
  for (let i = 2; i >= 1; i--) {
    let year = currentYear;
    let quarter = currentQuarter - i;

    while (quarter <= 0) {
      quarter += 4;
      year -= 1;
    }

    const historicalValue = baseValue * (0.7 + Math.random() * 0.3) * (1 + seed / 10000);
    quarters.push({
      quarter: `Q${quarter} ${year}`,
      type: 'historical',
      consumption: Math.round(historicalValue),
      forecast: null,
    });
  }

  // Current and forecast data (next 5 quarters including current)
  for (let i = 0; i < 5; i++) {
    let year = currentYear;
    let quarter = currentQuarter + i;

    while (quarter > 4) {
      quarter -= 4;
      year += 1;
    }

    const forecastValue = baseValue * (0.9 + Math.random() * 0.2) * (1 + seed / 10000);
    const consumptionValue = i === 0 ? baseValue * 0.85 * (1 + seed / 10000) : null;

    quarters.push({
      quarter: `Q${quarter} ${year}`,
      type: 'forecast',
      consumption: consumptionValue ? Math.round(consumptionValue) : null,
      forecast: Math.round(forecastValue),
    });
  }

  return quarters;
};

// Mock data for sidebar cards in details page
export const sidebarCardsData = [
  {
    id: 'DF9837465721',
    title: 'Sample Stack',
    status: 'F.CAST STAR.',
    accuracy: 'F.CAST ACC.',
    backlog: 'BACKLOG (738)',
    pending: 'PENDING (0)',
    finalSignOff: 'FINAL SIGN-OFF (0)',
  },
  {
    id: 'DF9837465722',
    title: 'Sample Stack',
    status: 'F.CAST STAR.',
    accuracy: 'F.CAST ACC.',
    backlog: 'BACKLOG (738)',
    pending: 'PENDING (0)',
    finalSignOff: 'FINAL SIGN-OFF (0)',
  },
  {
    id: 'DF9837465723',
    title: 'Sample Stack',
    status: 'F.CAST STAR.',
    accuracy: 'F.CAST ACC.',
    backlog: 'BACKLOG (738)',
    pending: 'PENDING (0)',
    finalSignOff: 'FINAL SIGN-OFF (0)',
  },
  {
    id: 'DF9837465724',
    title: 'Sample Stack',
    status: 'F.CAST STAR.',
    accuracy: 'F.CAST ACC.',
    backlog: 'BACKLOG (738)',
    pending: 'PENDING (0)',
    finalSignOff: 'FINAL SIGN-OFF (0)',
  },
  {
    id: 'DF9837465725',
    title: 'Sample Stack',
    status: 'F.CAST STAR.',
    accuracy: 'F.CAST ACC.',
    backlog: 'BACKLOG (738)',
    pending: 'PENDING (0)',
    finalSignOff: 'FINAL SIGN-OFF (0)',
  },
  {
    id: 'DF9837465726',
    title: 'Sample Stack',
    status: 'F.CAST STAR.',
    accuracy: 'F.CAST ACC.',
    backlog: 'BACKLOG (738)',
    pending: 'PENDING (0)',
    finalSignOff: 'FINAL SIGN-OFF (0)',
  },
  {
    id: 'DF9837465727',
    title: 'Sample Stack',
    status: 'F.CAST STAR.',
    accuracy: 'F.CAST ACC.',
    backlog: 'BACKLOG (738)',
    pending: 'PENDING (0)',
    finalSignOff: 'FINAL SIGN-OFF (0)',
  },
];
