import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiPackage, FiTruck, FiShoppingBag } from 'react-icons/fi';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      const savedOrder = localStorage.getItem('fashioncore_latest_order');
      if (savedOrder) {
        setOrder(JSON.parse(savedOrder));
      }
    } catch (e) {
      console.error("Error reading success order:", e);
    }
  }, []);

  if (!order) {
    return (
      <div className="container order-success-empty page-enter">
        <h2>Order Confirmation</h2>
        <p>No recent orders found. Discover our custom tailored collections to place your first order.</p>
        <Link to="/" className="btn btn-primary">Go Shopping</Link>
      </div>
    );
  }

  // Calculate delivery date (current date + 3 days)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);
  const deliveryStr = deliveryDate.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="order-success page-enter">
      <div className="container">
        <div className="order-success__card glass-card">
          <div className="order-success__badge">
            <FiCheckCircle />
          </div>

          <span className="order-success__tag">ORDER CONFIRMED</span>
          <h1 className="order-success__title">Thank You For Your Order!</h1>
          <p className="order-success__desc">
            Your payment was processed successfully. A confirmation message and tracking details have been sent to your registered details.
          </p>

          <div className="order-success__divider"></div>

          {/* Info Panels */}
          <div className="order-success__details-grid">
            <div className="order-success__detail-block">
              <h4>Order Identification</h4>
              <p className="gold-text order-success__id">{order.orderId}</p>
            </div>
            
            <div className="order-success__detail-block">
              <h4>Delivery Estimate</h4>
              <p className="order-success__delivery">
                <FiTruck /> {deliveryStr}
              </p>
            </div>

            <div className="order-success__detail-block">
              <h4>Payment Option</h4>
              <p style={{ textTransform: 'capitalize' }} className="order-success__payment">
                {order.payMethod === 'card' && '💳 Credit / Debit Card'}
                {order.payMethod === 'upi' && '📱 UPI Payment Portal'}
                {order.payMethod === 'netbanking' && '🏦 Net Banking Secured'}
                {order.payMethod === 'cod' && '💵 Cash on Delivery'}
              </p>
            </div>

            <div className="order-success__detail-block">
              <h4>Shipping Destination</h4>
              <p className="order-success__address">
                <strong>{order.address.name}</strong> <br />
                {order.address.line1}, {order.address.line2 ? order.address.line2 + ',' : ''} {order.address.city}, {order.address.state} - {order.address.pincode}
              </p>
            </div>
          </div>

          <div className="order-success__divider"></div>

          {/* Item Summaries */}
          <div className="order-success__items-section">
            <h3 className="order-success__section-title"><FiPackage /> Ordered Custom Fittings</h3>
            <div className="order-success__items-list">
              {order.items.map(item => (
                <div key={item.itemKey} className="order-success__item-row">
                  <div>
                    <h5>{item.name}</h5>
                    <p>Size Selected: <strong className="gold-text">{item.size}</strong> &bull; Qty: {item.quantity}</p>
                  </div>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="order-success__divider"></div>

          {/* Checkout grand total */}
          <div className="order-success__total-row">
            <span>Total Paid (Simulated)</span>
            <span className="gold-text order-success__grand">₹{order.total}</span>
          </div>

          <div className="order-success__actions">
            <Link to="/" className="btn btn-primary btn-lg">
              <FiShoppingBag /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
