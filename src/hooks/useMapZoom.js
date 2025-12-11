import { useState, useEffect } from 'react';

export const useMapZoom = () => {
  const [position, setPosition] = useState({ coordinates: [0, 20], zoom: 1 });
  const [isAnimating, setIsAnimating] = useState(true);

  // Initial zoom-in animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setPosition({ coordinates: [0, 20], zoom: 1.3 });
      setTimeout(() => setIsAnimating(false), 2000);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Handle mouse wheel zoom
  useEffect(() => {
    const handleWheel = (e) => {
      if (!isAnimating && e.target.closest('.map-container')) {
        e.preventDefault();
        const delta = e.deltaY * -0.001;
        const newZoom = Math.min(Math.max(position.zoom + delta, 1), 4);
        setPosition((pos) => ({ ...pos, zoom: newZoom }));
      }
    };

    const mapContainer = document.querySelector('.map-container');
    if (mapContainer) {
      mapContainer.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      if (mapContainer) {
        mapContainer.removeEventListener('wheel', handleWheel);
      }
    };
  }, [position.zoom, isAnimating]);

  const zoomIn = () => {
    if (position.zoom >= 4) return;
    setPosition((pos) => ({ ...pos, zoom: Math.min(pos.zoom * 1.5, 4) }));
  };

  const zoomOut = () => {
    if (position.zoom <= 1) return;
    setPosition((pos) => ({ ...pos, zoom: Math.max(pos.zoom / 1.5, 1) }));
  };

  const reset = () => {
    setPosition({ coordinates: [0, 20], zoom: 1.3 });
  };

  const onMoveEnd = (newPosition) => {
    if (!isAnimating) {
      setPosition(newPosition);
    }
  };

  return { position, zoomIn, zoomOut, reset, onMoveEnd, isAnimating };
};
