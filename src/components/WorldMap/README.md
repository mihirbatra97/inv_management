# WorldMap Component Structure

This folder contains the modular WorldMap component broken down into smaller, reusable pieces.

## File Structure

```
WorldMap/
├── index.jsx           # Main WorldMap component (orchestrator)
├── CityMarker.jsx      # Individual city marker with animations
├── CityTooltip.jsx     # Tooltip shown on marker hover
└── README.md           # This file
```

## Components

### `index.jsx` (Main Component)
- **Purpose**: Orchestrates the entire map
- **Responsibilities**:
  - Renders the base map with countries
  - Manages zoom/pan state via `useMapZoom` hook
  - Renders all city markers
  - Shows map instructions overlay

### `CityMarker.jsx`
- **Purpose**: Renders a single interactive city marker
- **Features**:
  - Pulse animation (continuous)
  - Hover effects (scale + glow)
  - Color coding (green for cities 3&4, pink for others)
  - Shows tooltip on hover
- **Props**:
  - `city` - City data object
  - `index` - For staggered animations
  - `hoveredCity` - Currently hovered city
  - `setHoveredCity` - Function to update hover state

### `CityTooltip.jsx`
- **Purpose**: Beautiful tooltip displaying city info
- **Features**:
  - City name
  - Forecast label and value
  - Color-coded border matching marker
  - SVG shadow filter for depth
- **Props**:
  - `city` - City data object

## Custom Hook

### `useMapZoom` (in `src/hooks/`)
- **Purpose**: Manages all zoom/pan logic
- **Features**:
  - Initial zoom-in animation
  - Mouse wheel zoom support
  - Zoom in/out/reset functions
  - Pan state management
- **Returns**:
  - `position` - Current zoom level and coordinates
  - `zoomIn` - Zoom in function
  - `zoomOut` - Zoom out function
  - `reset` - Reset to default view
  - `onMoveEnd` - Pan handler
  - `isAnimating` - Animation state flag

## Benefits of This Structure

✅ **Separation of Concerns**: Each file has a single responsibility
✅ **Reusability**: Components can be used independently
✅ **Maintainability**: Easier to find and fix bugs
✅ **Testability**: Each piece can be tested in isolation
✅ **Performance**: `memo` on CityMarker prevents unnecessary re-renders
✅ **Readability**: Main component is now ~75 lines instead of ~270

## Usage

```jsx
import WorldMap from '../components/WorldMap';
import { citiesData } from '../data/mockData';

<WorldMap cities={citiesData} />
```

## Code Reduction

- **Before**: 270+ lines in single file
- **After**: 
  - index.jsx: ~75 lines
  - CityMarker.jsx: ~70 lines
  - CityTooltip.jsx: ~55 lines
  - useMapZoom.js: ~60 lines
- **Total**: Same functionality, better organized!
