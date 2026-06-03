import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { getDiscountPercent } from '../data/products';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { dispatch } = useCart();

  // Create a placeholder/fallback visual background using canvas or CSS linear gradients if image is empty.
  // We'll generate actual dynamic CSS backgrounds that look super clean and premium.
  const gradientStyles = {
    background: product.category === 'frocks' 
      ? 'linear-gradient(135deg, #2b1f25 0%, #150f12 100%)' 
      : product.category === 'skirts' 
      ? 'linear-gradient(135deg, #1f252b 0%, #0f1215 100%)'
      : product.category === 'indian-wear' 
      ? 'linear-gradient(135deg, #2b221f 0%, #15110f 100%)'
      : product.category === 'tshirts' 
      ? 'linear-gradient(135deg, #1f2b20 0%, #0f1510 100%)'
      : 'linear-gradient(135deg, #251f2b 0%, #120f15 100%)',
    position: 'relative'
  };

  const discount = getDiscountPercent(product.price, product.originalPrice);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Default to the first available size, or "M"
    const defaultSize = product.sizes[0] || 'M';
    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        product,
        size: defaultSize,
        color: product.colors[0],
        colorName: product.colorNames[0],
        quantity: 1
      }
    });

    // Simple toast notification feedback
    const toast = document.createElement('div');
    toast.className = 'toast toast-success';
    toast.innerHTML = `<span>Added <strong>${product.name}</strong> (${defaultSize}) to cart!</span>`;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card card">
      <div className={`product-card__img-container ${product.image ? 'has-image' : ''}`} style={gradientStyles}>
        {product.image && (
          <img 
            src={product.image} 
            alt={product.name} 
            className="product-card__img" 
            loading="lazy"
          />
        )}
        {/* Silhouette overlay/pattern for pure premium artistic branding */}
        <div className="product-card__pattern-overlay">
          <span className="product-card__logo-watermark">✦</span>
          <span className="product-card__category-watermark">{product.category.replace('-', ' ')}</span>
        </div>

        {product.isNew && <span className="product-card__badge product-card__badge--new">New</span>}
        {product.isTrending && <span className="product-card__badge product-card__badge--trending">Trending</span>}
        
        <button 
          className="product-card__quick-add btn-icon" 
          onClick={handleQuickAdd}
          aria-label="Add to cart"
          title="Quick add to cart (Default size)"
        >
          <FiShoppingCart size={18} />
        </button>
      </div>

      <div className="product-card__content">
        <span className="product-card__category">{product.category.replace('-', ' ')}</span>
        <h3 className="product-card__title">{product.name}</h3>

        <div className="product-card__meta">
          <div className="rating">
            <FiStar className="star" />
            <span className="star-text">{product.rating}</span>
            <span className="rating-count">({product.reviewCount})</span>
          </div>
          <span className="product-card__sizes-info">{product.sizes[0]} - {product.sizes[product.sizes.length-1]}</span>
        </div>

        <div className="product-card__footer">
          <div className="price">
            <span className="price-current">₹{product.price}</span>
            <span className="price-original">₹{product.originalPrice}</span>
            <span className="price-discount">{discount}% OFF</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
