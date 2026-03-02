import React, { useEffect } from 'react';
import './PredictionPopup.scss';

interface PredictionPopupProps {
  message: string;
  show: boolean;
  onClose: () => void;
}

const PredictionPopup: React.FC<PredictionPopupProps> = ({ message, show, onClose }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 10000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="prediction-popup-overlay" onClick={onClose}>
      <div className="prediction-popup" onClick={(e) => e.stopPropagation()}>
        <div className="prediction-popup__icon">🔮</div>
        <h3 className="prediction-popup__title">Передбачення дня</h3>
        <p className="prediction-popup__message">{message}</p>
        <button className="prediction-popup__btn" onClick={onClose}>
          Дякую! 💕
        </button>
      </div>
    </div>
  );
};

export default PredictionPopup;
