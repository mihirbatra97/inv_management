# Inventory Management Dashboard

A modern, interactive dashboard for inventory management of a commodities-based MNC, displaying sales data for both Historical and Forecast periods.

## 🚀 Features

### Landing Page
- **Interactive World Map**: Zoom and scroll functionality with smooth animations
- **City Widgets**: Responsive cards with mini line charts and real-time metrics
- **Dynamic Tooltips**: Hover over map markers and chart points for detailed information
- **Configurable Layout**: Widgets can be aligned to left, right, top, or bottom
- **Smooth Animations**: Initial zoom-in effect and staggered widget appearances

### Details Page (Coming Soon)
- Collapsible sidebar with data cards
- Interactive charts with historical and forecast data
- Quarterly data visualization
- Responsive data tables

## 🛠️ Tech Stack

- **Framework**: React 19 with Vite
- **Routing**: React Router DOM
- **UI Libraries**: 
  - Material-UI (MUI) for icons and components
  - Tailwind CSS for styling
- **Charts**: Recharts for data visualization
- **Maps**: React Simple Maps for world map
- **Animations**: Framer Motion
- **Code Quality**: ESLint + Prettier

## 📦 Installation

```bash
npm install
```

## 🏃 Running the Application

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Code Quality

```bash
# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint:fix

# Format code with Prettier
npm run format
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Top navigation bar
│   ├── CityWidget.jsx      # Individual city metric cards
│   └── WorldMap.jsx        # Interactive world map
├── pages/
│   ├── LandingPage.jsx     # Main dashboard page
│   └── DetailsPage.jsx     # Detailed view (WIP)
├── data/
│   └── mockData.js         # Mock data for cities and metrics
├── App.jsx                 # Main app with routing
└── main.jsx               # Entry point
```

## 🎯 Component Hierarchy

```
App
├── Router
    ├── LandingPage
    │   ├── Header
    │   ├── WorldMap
    │   └── CityWidget (multiple)
    └── DetailsPage
```

## 🎨 Design Features

- **Color Scheme**: Dark theme with cyan/teal accents
- **Responsive**: Adapts to all screen sizes
- **Accessibility**: Proper contrast ratios and hover states
- **Performance**: Optimized animations and lazy loading

## 📊 Mock Data

The application uses realistic mock data for:
- 6 cities with geographic coordinates
- Forecast values and trends
- Percentage metrics with trend indicators
- Quarterly historical and forecast data

## 🔧 Configuration

### Tailwind CSS
Custom theme with extended colors and animations in `tailwind.config.js`

### ESLint & Prettier
Configured for consistent code style with React best practices

## 🚧 Upcoming Features

- [ ] Complete Details Page implementation
- [ ] Sidebar with collapsible cards
- [ ] Advanced chart interactions
- [ ] Data export functionality
- [ ] User preferences persistence

## 📝 Notes

The `@tailwind` CSS warnings in the IDE are expected and handled by PostCSS during build time.
