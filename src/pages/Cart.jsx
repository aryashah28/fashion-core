import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingBag, FiArrowRight, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import './Cart.css';

const Cart = () => {
  const { items, subtotal, shipping, tax, total, dispatch } = useCart();
  const navigate = useNavigate();

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to empty your shopping cart?")) {
      dispatch({ type: 'CLEAR_CART' });
    }
  };

  const handleProceed = () => {
    navigate('/checkout');
  };

  return (
    <div className="cart-page page-enter">
      <div className="container">
        <h1 className="cart-page__title">Shopping <span className="gold-text">Cart</span></h1>
        <div className="gold-line" style={{ margin: 'var(--space-2) 0 var(--space-8)' }}></div>

        {items.length > 0 ? (
          <div className="cart-page__layout">
            {/* List of items */}
            <div className="cart-page__items-section">
              <div className="cart-page__header-actions">
                <span className="cart-page__count-text">
                  You have <strong className="gold-text">{items.length}</strong> unique items in your cart
                </span>
                <button 
                  type="button" 
                  className="cart-page__clear-all"
                  onClick={handleClearCart}
                >
                  <FiTrash2 /> Clear Cart
                </button>
              </div>

              <div className="cart-page__items-list">
                {items.map(item => (
                  <CartItem key={item.itemKey} item={item} />
                ))}
              </div>

              <div className="cart-page__shopping-cta">
                <Link to="/" className="btn btn-ghost">
                  &larr; Continue Shopping
                </Link>
              </div>
            </div>

            {/* Sidebar Summary */}
            <aside className="cart-page__summary-section">
              <div className="cart-page__summary-card glass-card">
                <h3 className="cart-page__summary-title">Order Summary</h3>
                <div className="cart-page__summary-divider"></div>

                <div className="cart-page__summary-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="cart-page__summary-row">
                  <span>Shipping Fee</span>
                  <span>{shipping === 0 ? <strong className="success-text">FREE</strong> : `₹${shipping}`}</span>
                </div>
                <div className="cart-page__summary-row">
                  <span>Tax (5% GST)</span>
                  <span>₹{tax}</span>
                </div>

                {shipping > 0 && (
                  <p className="cart-page__shipping-alert">
                    * Add <strong>₹{1000 - subtotal}</strong> more to get <strong>FREE Express Shipping</strong>!
                  </p>
                )}

                <div className="cart-page__summary-divider"></div>

                <div className="cart-page__summary-row cart-page__summary-row--total">
                  <span>Grand Total</span>
                  <span className="gold-text">₹{total}</span>
                </div>

                {/* Promo Code Block */}
                <div className="cart-page__promo-block">
                  <input 
                    type="text" 
                    placeholder="Enter Coupon Code (e.g. FASHION50)" 
                    className="form-input cart-page__promo-input" 
                  />
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => alert("Coupon Applied Successfully! (Simulation only)")}>
                    Apply
                  </button>
                </div>

                <button 
                  type="button" 
                  className="btn btn-primary btn-lg cart-page__checkout-btn"
                  onClick={handleProceed}
                >
                  Proceed to Checkout <FiArrowRight />
                </button>

                <p className="cart-page__secure-checkout">
                  🔒 256-Bit SSL Encrypted Secure Checkout Flow
                </p>
              </div>
            </aside>
          </div>
        ) : (
          <div className="cart-page__empty glass-card">
            <div className="cart-page__empty-icon"><FiShoppingBag /></div>
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added anything to your cart yet. Explore our bespoke catalog to find your custom fits.</p>
            <Link to="/" className="btn btn-primary btn-lg">Explore Styles</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
