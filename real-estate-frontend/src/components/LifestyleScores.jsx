import { useEffect, useState } from 'react';
import './LifestyleScores.css';

const ScoreRing = ({ score, label, color }) => {
  const [offset, setOffset] = useState(251); // 2 * pi * 40 approx

  useEffect(() => {
    // animate progress
    const timeout = setTimeout(() => {
      const circumference = 2 * Math.PI * 40;
      const progress = score / 100;
      const dashoffset = circumference * (1 - progress);
      setOffset(dashoffset);
    }, 100);
    return () => clearTimeout(timeout);
  }, [score]);

  return (
    <div className="score-item">
      <div className="score-circle">
        <svg viewBox="0 0 100 100">
          <circle className="score-bg" cx="50" cy="50" r="40" />
          <circle 
            className="score-progress" 
            cx="50" cy="50" r="40" 
            style={{ 
              stroke: color, 
              strokeDasharray: 251,
              strokeDashoffset: offset 
            }} 
          />
        </svg>
        <div className="score-value">{score}</div>
      </div>
      <div className="score-label">{label}</div>
    </div>
  );
};

export default function LifestyleScores({ scores }) {
  if (!scores) return null;

  return (
    <div className="lifestyle-scores">
      <div className="lifestyle-header">
        <h3>Neighborhood Insights</h3>
        <p>AI-driven scores for the local area.</p>
      </div>
      <div className="lifestyle-grid">
        <ScoreRing score={scores.walkability || 0} label="Walkability" color="#22c55e" />
        <ScoreRing score={scores.transit || 0} label="Transit Score" color="#3b82f6" />
        <ScoreRing score={scores.schools || 0} label="Schools" color="#f59e0b" />
      </div>
    </div>
  );
}
