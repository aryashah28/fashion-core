import React from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { dispatch } = useCart();

  const handleQtyChange = (newQty) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { itemKey: item.itemKey, quantity: newQty },
    });
  };

  const handleRemove = () => {
    dispatch({
      type: 'REMOVE_FROM_CART',
      payload: item.itemKey,
    });
  };

  const gradientStyles = {
    background: item.category === 'frocks' 
      ? 'linear-gradient(135deg, #2b1f25 0%, #150f12 100%)' 
      : item.category === 'skirts' 
      ? 'linear-gradient(135deg, #1f252b 0%, #0f1215 100%)'
      : item.category === 'indian-wear' 
      ? 'linear-gradient(135deg, #2b221f 0%, #15110f 100%)'
      : item.category === 'tshirts' 
      ? 'linear-gradient(135deg, #1f2b20 0%, #0f1510 100%)'
      : 'linear-gradient(135deg, #251f2b 0%, #120f15 100%)',
    position: 'relative'
  };

  return (
    <div className="cart-item glass-card animate-fade-in">
      <div className={`cart-item__img ${item.image ? 'has-image' : ''}`} style={gradientStyles}>
        {item.image ? (
          <img 
            src={item.image} 
            alt={item.name} 
            className="cart-item__product-img" 
          />
        ) : (
          <div className="cart-item__monogram">✦</div>
        )}
      </div>

      <div className="cart-item__details">
        <div className="cart-item__info">
          <Link to={`/product/${item.id}`} className="cart-item__title">{item.name}</Link>
          <p className="cart-item__meta">
            Size: <strong className="gold-text">{item.size}</strong> &bull; Color: 
            <span className="cart-item__color-dot" style={{ backgroundColor: item.color }} title={item.colorName}></span>
            <span className="cart-item__color-name">{item.colorName}</span>
          </p>
        </div>

        <div className="cart-item__controls">
          <div className="cart-item__quantity">
            <button 
              type="button" 
              className="cart-item__qty-btn"
              onClick={() => handleQtyChange(item.quantity - 1)}
              aria-label="Decrease quantity"
            >
              <FiMinus size={12} />
            </button>
            <span className="cart-item__qty-val">{item.quantity}</span>
            <button 
              type="button" 
              className="cart-item__qty-btn"
              onClick={() => handleQtyChange(item.quantity + 1)}
              aria-label="Increase quantity"
            >
              <FiPlus size={12} />
            </button>
          </div>

          <button 
            type="button" 
            className="cart-item__remove-btn" 
            onClick={handleRemove}
            aria-label="Remove item"
          >
            <FiTrash2 size={16} />
            <span>Remove</span>
          </button>
        </div>
      </div>

      <div className="cart-item__pricing">
        <span className="cart-item__price-unit">₹{item.price} each</span>
        <span className="cart-item__price-total">₹{item.price * item.quantity}</span>
      </div>
    </div>
  );
};

export default CartItem;
