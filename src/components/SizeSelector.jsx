import React from 'react';
import { allSizes } from '../data/products';
import './SizeSelector.css';

const SizeSelector = ({ selectedSize, onSelectSize, availableSizes = [] }) => {
  return (
    <div className="size-selector">
      <div className="size-selector__header">
        <span className="size-selector__label">Select Size</span>
        <a href="#size-chart" className="size-selector__guide" onClick={(e) => {
          e.preventDefault();
          alert("Size Chart Guide:\nS: 36\" | M: 38\" | L: 40\" | XL: 42\" | 2XL: 44\" | 3XL: 46\" | 4XL: 48\" | 5XL: 50\" | 6XL: 52\" | 7XL: 54\"");
        }}>Size Chart</a>
      </div>

      <div className="size-selector__grid">
        {allSizes.map((size) => {
          const isAvailable = availableSizes.length === 0 || availableSizes.includes(size);
          const isSelected = selectedSize === size;

          return (
            <button
              key={size}
              type="button"
              disabled={!isAvailable}
              className={`size-selector__btn ${isSelected ? 'size-selector__btn--selected' : ''} ${!isAvailable ? 'size-selector__btn--unavailable' : ''}`}
              onClick={() => isAvailable && onSelectSize(size)}
              title={isAvailable ? `Select size ${size}` : `Size ${size} out of stock`}
            >
              {size}
            </button>
          );
        })}
      </div>
      <p className="size-selector__note">
        * Fashion Core specializes in custom fit sizes up to <strong className="gold-text">7XL</strong>. All sizes are in standard Indian chest metrics.
      </p>
    </div>
  );
};

export default SizeSelector;
