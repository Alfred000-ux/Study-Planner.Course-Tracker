import React from 'react';

const FilterButtons = ({ filter, onFilterChange }) => {
  return (
    <div className="filter-buttons">
      <button
        className={filter === 'all' ? 'active' : ''}
        onClick={() => onFilterChange('all')}
      >
        All
      </button>
      <button
        className={filter === 'in-progress' ? 'active' : ''}
        onClick={() => onFilterChange('in-progress')}
      >
        In Progress
      </button>
      <button
        className={filter === 'completed' ? 'active' : ''}
        onClick={() => onFilterChange('completed')}
      >
        Completed
      </button>
    </div>
  );
};

export default FilterButtons;
