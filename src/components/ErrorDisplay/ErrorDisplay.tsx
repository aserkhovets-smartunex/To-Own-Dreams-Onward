import React from 'react';
import errorGif from '../../assets/images/Error 404 on Laptop.gif';
import './ErrorDisplay.scss';

interface ErrorDisplayProps {
  message: string;
  onDismiss?: () => void;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message, onDismiss }) => {
  return (
    <div className="error-display">
      <img src={errorGif} alt="Error" className="error-display__gif" />
      <p className="error-display__message">{message}</p>
      {onDismiss && (
        <button className="error-display__btn" onClick={onDismiss}>
          Зрозуміло
        </button>
      )}
    </div>
  );
};

export default ErrorDisplay;
