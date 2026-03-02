import React from 'react';
import type { FilterType } from '../../types';
import './FilterBar.scss';

interface FilterBarProps {
  current: FilterType;
  onChange: (filter: FilterType) => void;
  counts: {
    all: number;
    active: number;
    completed: number;
    overdue: number;
  };
}

const FILTERS: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'Усі' },
  { key: 'active', label: 'Активні' },
  { key: 'completed', label: 'Виконані' },
  { key: 'overdue', label: 'Прострочені' },
];

const FilterBar: React.FC<FilterBarProps> = ({ current, onChange, counts }) => {
  return (
    <div className="filter-bar">
      {FILTERS.map(({ key, label }) => (
        <button
          key={key}
          className={`filter-bar__btn ${current === key ? 'filter-bar__btn--active' : ''}`}
          onClick={() => onChange(key)}
        >
          {label}
          <span className="filter-bar__count">{counts[key]}</span>
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
