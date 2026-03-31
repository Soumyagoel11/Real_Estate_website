import { useState, useMemo } from 'react';
import { formatPrice } from '../utils/helpers';
import './EMICalculator.css';

export default function EMICalculator({ propertyPrice = 0 }) {
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTerm, setLoanTerm] = useState(20);

  const breakdown = useMemo(() => {
    const principal = propertyPrice - (propertyPrice * (downPaymentPct / 100));
    const r = interestRate / 12 / 100;
    const n = loanTerm * 12;

    let emi = 0;
    let totalInterest = 0;
    
    // Check if r is 0 or principal is 0 to avoid Infinity/NaN
    if (principal > 0 && r > 0 && n > 0) {
      emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      totalInterest = (emi * n) - principal;
    } else if (principal > 0 && n > 0 && r === 0) {
      emi = principal / n;
    }

    // Typical conservative approximations
    const propertyTaxMonthly = (propertyPrice * 0.01) / 12; // 1% annual tax
    const homeInsuranceMonthly = (propertyPrice * 0.005) / 12; // 0.5% annual insurance
    
    const totalMonthly = emi + propertyTaxMonthly + homeInsuranceMonthly;

    return {
      principalAmount: principal,
      emi,
      totalInterest,
      propertyTaxMonthly,
      homeInsuranceMonthly,
      totalMonthly
    };
  }, [propertyPrice, downPaymentPct, interestRate, loanTerm]);

  if (!propertyPrice) return null;

  return (
    <div className="emi-calculator">
      <div className="emi-header">
        <h3>Affordability Calculator</h3>
        <p>Estimate your monthly payments including taxes and insurance.</p>
      </div>

      <div className="emi-content">
        <div className="emi-controls">
          <div className="emi-control-group">
            <label>
              Down Payment ({downPaymentPct}%) 
              <span>{formatPrice(propertyPrice * (downPaymentPct / 100))}</span>
            </label>
            <input 
              type="range" 
              className="emi-slider" 
              min="5" 
              max="90" 
              step="5"
              value={downPaymentPct} 
              onChange={(e) => setDownPaymentPct(Number(e.target.value))} 
            />
          </div>

          <div className="emi-control-group">
            <label>
              Interest Rate <span>{interestRate.toFixed(1)}%</span>
            </label>
            <input 
              type="range" 
              className="emi-slider" 
              min="5" 
              max="15" 
              step="0.1"
              value={interestRate} 
              onChange={(e) => setInterestRate(Number(e.target.value))} 
            />
          </div>

          <div className="emi-control-group">
            <label>
              Loan Term <span>{loanTerm} Years</span>
            </label>
            <input 
              type="range" 
              className="emi-slider" 
              min="5" 
              max="30" 
              step="1"
              value={loanTerm} 
              onChange={(e) => setLoanTerm(Number(e.target.value))} 
            />
          </div>
        </div>

        <div className="emi-results">
          <div className="emi-total">{formatPrice(Math.round(breakdown.totalMonthly))}</div>
          <div className="emi-label">Estimated Monthly</div>
          
          <div className="emi-breakdown">
            <div className="emi-breakdown-item">
              <span>Principal & Interest</span>
              <span className="value">{formatPrice(Math.round(breakdown.emi))}</span>
            </div>
            <div className="emi-breakdown-item">
              <span>Property Taxes</span>
              <span className="value">{formatPrice(Math.round(breakdown.propertyTaxMonthly))}</span>
            </div>
            <div className="emi-breakdown-item">
              <span>Home Insurance</span>
              <span className="value">{formatPrice(Math.round(breakdown.homeInsuranceMonthly))}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
