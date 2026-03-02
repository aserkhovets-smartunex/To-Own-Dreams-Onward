import React from 'react';
import './StarRating.scss';

interface StarRatingProps {
  value: number;
  onChange: (value: number) => void;
  size?: 'small' | 'medium';
}

const StarRating: React.FC<StarRatingProps> = ({ value, onChange, size = 'medium' }) => {
  return (
    <div className={`star-rating star-rating--${size}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          className={`star-rating__star ${star <= value ? 'star-rating__star--filled' : ''}`}
          onClick={() => onChange(star === value ? 0 : star)}
          title={star === value ? 'Скинути оцінку' : `${star} зірок`}
          type="button"
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default StarRating;
