import { createContext, useContext, useState, useEffect } from 'react';

const CompareContext = createContext();

export function CompareProvider({ children }) {
  const [compareList, setCompareList] = useState([]);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('realEstateCompare');
    if (saved) {
      try {
        setCompareList(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse compare list', e);
      }
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('realEstateCompare', JSON.stringify(compareList));
  }, [compareList]);

  const addToCompare = (property) => {
    if (compareList.length >= 3) {
      alert("You can only compare up to 3 properties at a time.");
      return;
    }
    if (!compareList.find(p => p.id === property.id)) {
      setCompareList([...compareList, property]);
    }
  };

  const removeFromCompare = (propertyId) => {
    setCompareList(compareList.filter(p => p.id !== propertyId));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const isSelectedForCompare = (propertyId) => {
    return !!compareList.find(p => p.id === propertyId);
  };

  return (
    <CompareContext.Provider 
      value={{ 
        compareList, 
        addToCompare, 
        removeFromCompare, 
        clearCompare,
        isSelectedForCompare 
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  return useContext(CompareContext);
}
