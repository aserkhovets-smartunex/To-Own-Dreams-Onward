import { useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { PREDICTIONS } from '../constants/predictions';

export function usePrediction() {
  const [lastPredictionDate, setLastPredictionDate] = useLocalStorage<string>(
    'lastPredictionDate',
    ''
  );
  const [showPrediction, setShowPrediction] = useState(false);
  const [currentPrediction, setCurrentPrediction] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const triggerPrediction = useCallback(() => {
    if (lastPredictionDate === today) {
      return; // Already shown today
    }

    const randomIndex = Math.floor(Math.random() * PREDICTIONS.length);
    setCurrentPrediction(PREDICTIONS[randomIndex]);
    setShowPrediction(true);
    setLastPredictionDate(today);
  }, [lastPredictionDate, today, setLastPredictionDate]);

  const dismissPrediction = useCallback(() => {
    setShowPrediction(false);
  }, []);

  return {
    showPrediction,
    currentPrediction,
    triggerPrediction,
    dismissPrediction,
  };
}
