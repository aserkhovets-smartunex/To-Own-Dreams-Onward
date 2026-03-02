import React from 'react';
import { getCurrentLevel, getNextLevel, getStarsUntilNextLevel } from '../../constants/levels';
import './StarsDisplay.scss';

interface StarsDisplayProps {
  totalStars: number;
}

const StarsDisplay: React.FC<StarsDisplayProps> = ({ totalStars }) => {
  const currentLevel = getCurrentLevel(totalStars);
  const nextLevel = getNextLevel(totalStars);
  const starsLeft = getStarsUntilNextLevel(totalStars);

  return (
    <div className="stars-display">
      <div className="stars-display__level">
        <span className="stars-display__emoji">{currentLevel.emoji}</span>
        <span className="stars-display__level-name">{currentLevel.name}</span>
      </div>
      <div className="stars-display__stars">
        <span className="stars-display__star-icon">⭐</span>
        <span className="stars-display__count">{totalStars}</span>
      </div>
      {nextLevel && (
        <div className="stars-display__next">
          До {nextLevel.emoji} {nextLevel.name}: ще {starsLeft} ⭐
        </div>
      )}
      {!nextLevel && (
        <div className="stars-display__next stars-display__next--max">
          Максимальний рівень! 🎉
        </div>
      )}
    </div>
  );
};

export default StarsDisplay;
