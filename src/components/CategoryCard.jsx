import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
  return (
    <Link to={`/category/${category.id}`} className="category-card card">
      <div className="category-card__bg" style={{ background: category.gradient }}>
        <div className="category-card__noise"></div>
        {/* Artistic luxury monogram symbol */}
        <div className="category-card__monogram">✦</div>
      </div>
      
      <div className="category-card__content">
        <div className="category-card__header">
          <span className="category-card__tagline">{category.tagline}</span>
          <h3 className="category-card__title">{category.name}</h3>
        </div>
        <p className="category-card__desc">{category.description}</p>
        
        <div className="category-card__footer">
          <span className="category-card__explore">Explore Collection</span>
          <div className="category-card__arrow-btn">
            <FiArrowRight />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
