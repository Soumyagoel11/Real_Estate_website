import { useState, useRef, useEffect } from 'react';
import { FaPlus, FaMinus, FaCompressArrowsAlt } from 'react-icons/fa';
import './FloorPlanViewer.css';

export default function FloorPlanViewer({ floorPlanUrl }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleWheel = (e) => {
      if (containerRef.current && containerRef.current.contains(e.target)) {
        e.preventDefault();
        const delta = e.deltaY * -0.001;
        // Clamp scale between 1 and 5
        const newScale = Math.min(Math.max(1, scale + delta), 5);
        
        // Slightly re-center when zooming back out fully
        if (newScale === 1) {
          setPosition({ x: 0, y: 0 });
        }
        
        setScale(newScale);
      }
    };
    
    // Non-passive listener required to preventDefault
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [scale]);

  const handleMouseDown = (e) => {
    e.preventDefault(); // Prevent text selection
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      // Allow panning only if zoomed in
      if (scale > 1) {
        setPosition({
          x: e.clientX - dragStart.x,
          y: e.clientY - dragStart.y
        });
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const zoomIn = () => setScale(s => Math.min(s + 0.5, 5));
  const zoomOut = () => {
    setScale(s => {
      const newScale = Math.max(s - 0.5, 1);
      if (newScale === 1) setPosition({ x: 0, y: 0 });
      return newScale;
    });
  };
  
  const reset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  if (!floorPlanUrl) {
    return (
      <div className="floorplan-viewer">
        <div className="floorplan-placeholder">
          <span>Floor plan not available</span>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="floorplan-viewer"
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div className="floorplan-container">
        <img 
          src={floorPlanUrl} 
          alt="Property Floor Plan Blueprint" 
          className="floorplan-image"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            transition: isDragging ? 'none' : 'transform 0.1s ease-out'
          }}
          draggable="false"
        />
      </div>

      <div className="floorplan-controls">
        <button className="control-btn" onClick={zoomIn} title="Zoom In">
          <FaPlus />
        </button>
        <button className="control-btn" onClick={zoomOut} title="Zoom Out">
          <FaMinus />
        </button>
        <button className="control-btn" onClick={reset} title="Reset View">
          <FaCompressArrowsAlt />
        </button>
      </div>
    </div>
  );
}
