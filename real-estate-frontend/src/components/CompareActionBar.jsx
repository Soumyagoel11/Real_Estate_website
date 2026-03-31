import { useNavigate } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import { FaBalanceScale, FaTimes } from 'react-icons/fa';
import './CompareActionBar.css';

export default function CompareActionBar() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();
  const navigate = useNavigate();

  if (compareList.length === 0) return null;

  return (
    <div className="compare-action-bar">
      <div className="compare-bar-content">
        <div className="compare-items">
          <span className="compare-badge">{compareList.length} / 3</span>
          {compareList.map(item => (
            <div key={item.id} className="compare-item-chip">
              <span className="chip-title">{item.title}</span>
              <button 
                className="chip-remove" 
                onClick={() => removeFromCompare(item.id)}
              >
                <FaTimes />
              </button>
            </div>
          ))}
        </div>
        
        <div className="compare-actions">
          <button className="btn-clear" onClick={clearCompare}>
            Clear
          </button>
          <button 
            className="btn-compare"
            disabled={compareList.length < 2}
            onClick={() => navigate('/compare')}
          >
            <FaBalanceScale /> Compare Now
          </button>
        </div>
      </div>
    </div>
  );
}
