import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import './Congratulation.scss';

interface CongratulationProps {
  milestone: number;
  show: boolean;
  onClose: () => void;
}

const Congratulation: React.FC<CongratulationProps> = ({ milestone, show, onClose }) => {
  useEffect(() => {
    if (show) {
      // Fire confetti
      const duration = 2000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors: ['#051F45', '#F2C4CD', '#f5b731', '#fff'],
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors: ['#051F45', '#F2C4CD', '#f5b731', '#fff'],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      frame();

      const timer = setTimeout(onClose, 8000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="congratulation-overlay" onClick={onClose}>
      <div className="congratulation" onClick={(e) => e.stopPropagation()}>
        <div className="congratulation__icon">🎉</div>
        <h2 className="congratulation__title">Вітаємо!</h2>
        <p className="congratulation__message">
          Ти набрав {milestone} зірок! 🌟<br />
          Так тримати, ти — неймовірний!
        </p>
        <div className="congratulation__stars">
          {'⭐'.repeat(Math.min(5, milestone / 30))}
        </div>
        <button className="congratulation__btn" onClick={onClose}>
          Ура! 🎊
        </button>
      </div>
    </div>
  );
};

export default Congratulation;
