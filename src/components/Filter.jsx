import React from 'react';

const Filter = ({ filterTitle, setFilterTitle, filterRating, setFilterRating }) => {
  return (
    <div className="glass-panel controls-section">
      <div className="input-group">
        <label htmlFor="searchTitle">Search by Title</label>
        <input
          type="text"
          id="searchTitle"
          className="glass-input"
          placeholder="e.g. Inception..."
          value={filterTitle}
          onChange={(e) => setFilterTitle(e.target.value)}
        />
      </div>
      
      <div className="input-group">
        <label htmlFor="searchRating">Minimum Rating</label>
        <input
          type="number"
          id="searchRating"
          className="glass-input"
          placeholder="0 - 10"
          min="0"
          max="10"
          step="0.1"
          value={filterRating}
          onChange={(e) => setFilterRating(parseFloat(e.target.value) || 0)}
        />
      </div>
    </div>
  );
};

export default Filter;
