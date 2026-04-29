import React from "react";

const SortSelector = ({ sortBy, onSortChange }) => {
  return (
    <div className="controls">
      <label htmlFor="sory">Sory By:</label>
      <select
        id="sory"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="market_cap_desc">Market Cap (Desc)</option>
        <option value="market_cap_asc">Market Cap (Asc)</option>
        <option value="price_desc">Price (High To Low)</option>
        <option value="price_asc">Price (Low To High)</option>
        <option value="name_asc">Name (A-Z)</option>
      </select>
    </div>
  );
};

export default SortSelector;
