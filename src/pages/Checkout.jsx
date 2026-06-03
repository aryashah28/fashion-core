import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiCreditCard, FiSmartphone, FiChevronRight, FiCheck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
  const { items, subtotal, shipping, tax, total, dispatch } = useCart();
  const navigate = useNavigate();

  const [activeStep, setActiveStep] = useState(1); // 1: Shipping, 2: Payment, 3: Review
  
  // Shipping Form State
  const [address, setAddress] = useState({
    name: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
  });

  // Payment State
  const [payMethod, setPayMethod] = useState('card'); // card, upi, netbanking, cod
  const [cardDetails, setCardDetails] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('');

  if (items.length === 0) {
    return (
      <div className="container checkout-empty page-enter">
        <h2>No Items to Checkout</h2>
        <p>Your cart is currently empty. Please add items to your cart before proceeding.</p>
        <Link to="/" className="btn btn-primary">Shop Now</Link>
      </div>
    );
  }

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!address.name || !address.phone || !address.line1 || !address.city || !address.state || !address.pincode) {
      alert("Please fill in all mandatory shipping address fields.");
      return;
    }
    setActiveStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (payMethod === 'card') {
      if (!cardDetails.number || !cardDetails.name || !cardDetails.expiry || !cardDetails.cvv) {
        alert("Please fill in complete Credit/Debit Card details.");
        return;
      }
    } else if (payMethod === 'upi') {
      if (!upiId || !upiId.includes('@')) {
        alert("Please enter a valid UPI ID (e.g. user@okhdfcbank).");
        return;
      }
    } else if (payMethod === 'netbanking') {
      if (!selectedBank) {
        alert("Please select a bank from the options list.");
        return;
      }
    }
    setActiveStep(3);
  };

  const handlePlaceOrder = () => {
    // Generate simulated order receipt
    const orderId = `FC-${Math.floor(100000 + Math.random() * 900000)}`;
    const orderDetails = {
      orderId,
      address,
      payMethod,
      items,
      total,
    };
    
    // Save to localStorage for Success page retrieval
    localStorage.setItem('fashioncore_latest_order', JSON.stringify(orderDetails));

    // Clear cart in context
    dispatch({ type: 'CLEAR_CART' });

    // Navigate to Order Success
    navigate('/order-success');
  };

  return (
    <div className="checkout page-enter">
      <div className="container">
        {/* Step Indicator */}
        <div className="checkout__steps">
          <div className={`checkout__step ${activeStep >= 1 ? 'checkout__step--active' : ''}`}>
            <span className="checkout__step-num">{activeStep > 1 ? <FiCheck /> : '1'}</span>
            <span className="checkout__step-label">Shipping</span>
          </div>
          <div className="checkout__step-line"></div>
          <div className={`checkout__step ${activeStep >= 2 ? 'checkout__step--active' : ''}`}>
            <span className="checkout__step-num">{activeStep > 2 ? <FiCheck /> : '2'}</span>
            <span className="checkout__step-label">Payment</span>
          </div>
          <div className="checkout__step-line"></div>
          <div className={`checkout__step ${activeStep >= 3 ? 'checkout__step--active' : ''}`}>
            <span className="checkout__step-num">3</span>
            <span className="checkout__step-label">Review</span>
          </div>
        </div>

        <div className="checkout__layout">
          {/* Main Form Area */}
          <main className="checkout__main">
            {/* STEP 1: Shipping Address Form */}
            {activeStep === 1 && (
              <form onSubmit={handleAddressSubmit} className="checkout__card glass-card">
                <h3 className="checkout__title">Shipping Address</h3>
                <div className="checkout__divider"></div>

                <div className="checkout__form-grid">
                  <div className="form-group span-2">
                    <label className="form-label">Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-input" 
                      value={address.name}
                      onChange={e => setAddress({ ...address, name: e.target.value })}
                      placeholder="Enter full name"
                    />
                  </div>
                  <div className="form-group span-2">
                    <label className="form-label">Phone Number *</label>
                    <input 
                      type="tel" 
                      required 
                      className="form-input" 
                      value={address.phone}
                      onChange={e => setAddress({ ...address, phone: e.target.value })}
                      placeholder="10-digit mobile number"
                    />
                  </div>
                  <div className="form-group span-2">
                    <label className="form-label">Street Address (Line 1) *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-input" 
                      value={address.line1}
                      onChange={e => setAddress({ ...address, line1: e.target.value })}
                      placeholder="Flat, House no., Building, Company, Apartment"
                    />
                  </div>
                  <div className="form-group span-2">
                    <label className="form-label">Street Address (Line 2)</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={address.line2}
                      onChange={e => setAddress({ ...address, line2: e.target.value })}
                      placeholder="Area, Colony, Street, Sector, Village"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">City *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-input" 
                      value={address.city}
                      onChange={e => setAddress({ ...address, city: e.target.value })}
                      placeholder="City"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">State *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-input" 
                      value={address.state}
                      onChange={e => setAddress({ ...address, state: e.target.value })}
                      placeholder="State"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Pincode *</label>
                    <input 
                      type="text" 
                      required 
                      className="form-input" 
                      value={address.pincode}
                      onChange={e => setAddress({ ...address, pincode: e.target.value })}
                      placeholder="6-digit pincode"
                    />
                  </div>
                </div>

                <div className="checkout__actions">
                  <button type="submit" className="btn btn-primary">
                    Proceed to Payment <FiChevronRight />
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: Traditional Payment Form */}
            {activeStep === 2 && (
              <form onSubmit={handlePaymentSubmit} className="checkout__card glass-card">
                <h3 className="checkout__title">Traditional Payment Options</h3>
                <div className="checkout__divider"></div>

                <div className="checkout__payment-selectors">
                  <button 
                    type="button"
                    className={`checkout__payment-tab ${payMethod === 'card' ? 'checkout__payment-tab--active' : ''}`}
                    onClick={() => setPayMethod('card')}
                  >
                    <FiCreditCard />
                    <span>Credit/Debit Card</span>
                  </button>
                  
                  <button 
                    type="button"
                    className={`checkout__payment-tab ${payMethod === 'upi' ? 'checkout__payment-tab--active' : ''}`}
                    onClick={() => setPayMethod('upi')}
                  >
                    <FiSmartphone />
                    <span>UPI (Paytm/GPay)</span>
                  </button>

                  <button 
                    type="button"
                    className={`checkout__payment-tab ${payMethod === 'netbanking' ? 'checkout__payment-tab--active' : ''}`}
                    onClick={() => setPayMethod('netbanking')}
                  >
                    <span>🏦 Net Banking</span>
                  </button>

                  <button 
                    type="button"
                    className={`checkout__payment-tab ${payMethod === 'cod' ? 'checkout__payment-tab--active' : ''}`}
                    onClick={() => setPayMethod('cod')}
                  >
                    <span>💵 Cash on Delivery</span>
                  </button>
                </div>

                {/* Sub Forms */}
                <div className="checkout__payment-details">
                  {payMethod === 'card' && (
                    <div className="checkout__card-form">
                      <div className="form-group">
                        <label className="form-label">Card Number</label>
                        <input 
                          type="text" 
                          maxLength="19"
                          className="form-input" 
                          placeholder="xxxx xxxx xxxx xxxx"
                          value={cardDetails.number}
                          onChange={e => setCardDetails({ ...cardDetails, number: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Name on Card</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          placeholder="Cardholder name"
                          value={cardDetails.name}
                          onChange={e => setCardDetails({ ...cardDetails, name: e.target.value })}
                        />
                      </div>
                      <div className="checkout__form-grid">
                        <div className="form-group">
                          <label className="form-label">Expiry (MM/YY)</label>
                          <input 
                            type="text" 
                            maxLength="5"
                            className="form-input" 
                            placeholder="MM/YY"
                            value={cardDetails.expiry}
                            onChange={e => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">CVV</label>
                          <input 
                            type="password" 
                            maxLength="3"
                            className="form-input" 
                            placeholder="***"
                            value={cardDetails.cvv}
                            onChange={e => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {payMethod === 'upi' && (
                    <div className="checkout__upi-form">
                      <div className="form-group">
                        <label className="form-label">Enter UPI ID</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          placeholder="username@upi / mobile@ybl"
                          value={upiId}
                          onChange={e => setUpiId(e.target.value)}
                        />
                      </div>
                      <p className="checkout__payment-note">
                        * Please keep your UPI app ready. A request will be simulated on confirmation.
                      </p>
                    </div>
                  )}

                  {payMethod === 'netbanking' && (
                    <div className="checkout__netbanking-form">
                      <label className="form-label">Choose Bank</label>
                      <select 
                        className="form-select"
                        value={selectedBank}
                        onChange={e => setSelectedBank(e.target.value)}
                      >
                        <option value="">-- Select Bank --</option>
                        <option value="sbi">State Bank of India</option>
                        <option value="hdfc">HDFC Bank</option>
                        <option value="icici">ICICI Bank</option>
                        <option value="axis">Axis Bank</option>
                        <option value="kotak">Kotak Mahindra Bank</option>
                      </select>
                    </div>
                  )}

                  {payMethod === 'cod' && (
                    <div className="checkout__cod-info">
                      <h4>Cash on Delivery Selected</h4>
                      <p>You can pay via Cash, UPI or Card on delivery to your delivery agent. No pre-payment is required!</p>
                      <p className="checkout__payment-note">* Extra ₹40 COD fee waived for premium customers.</p>
                    </div>
                  )}
                </div>

                <div className="checkout__actions">
                  <button type="button" className="btn btn-ghost" onClick={() => setActiveStep(1)}>
                    &larr; Back
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Review Order <FiChevronRight />
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: Order Review */}
            {activeStep === 3 && (
              <div className="checkout__card glass-card">
                <h3 className="checkout__title">Review Your Order</h3>
                <div className="checkout__divider"></div>

                <div className="checkout__review-sections">
                  {/* Address Summary */}
                  <div className="checkout__review-block">
                    <h4>Delivery Address</h4>
                    <p>{address.name}</p>
                    <p>{address.line1}, {address.line2 ? address.line2 + ',' : ''} {address.city}, {address.state} - {address.pincode}</p>
                    <p>Phone: {address.phone}</p>
                    <button type="button" className="checkout__edit-link" onClick={() => setActiveStep(1)}>Edit Address</button>
                  </div>

                  <div className="checkout__review-divider"></div>

                  {/* Payment Summary */}
                  <div className="checkout__review-block">
                    <h4>Payment Option Selected</h4>
                    <p style={{ textTransform: 'capitalize' }}>
                      {payMethod === 'card' && '💳 Credit / Debit Card Details Verified'}
                      {payMethod === 'upi' && `📱 UPI Transaction ID: ${upiId}`}
                      {payMethod === 'netbanking' && `🏦 Net Banking: ${selectedBank.toUpperCase()}`}
                      {payMethod === 'cod' && '💵 Cash on Delivery (Pay at Doorstep)'}
                    </p>
                    <button type="button" className="checkout__edit-link" onClick={() => setActiveStep(2)}>Edit Payment Method</button>
                  </div>
                </div>

                <div className="checkout__actions">
                  <button type="button" className="btn btn-ghost" onClick={() => setActiveStep(2)}>
                    &larr; Back
                  </button>
                  <button type="button" className="btn btn-primary btn-lg" onClick={handlePlaceOrder}>
                    Confirm & Place Order (₹{total})
                  </button>
                </div>
              </div>
            )}
          </main>

          {/* Sidebar Item List Summary */}
          <aside className="checkout__sidebar">
            <div className="checkout__sidebar-card glass-card">
              <h3 className="checkout__sidebar-title">Order Items</h3>
              <div className="checkout__sidebar-divider"></div>

              <div className="checkout__sidebar-items">
                {items.map(item => (
                  <div key={item.itemKey} className="checkout__sidebar-item">
                    <div>
                      <h5>{item.name}</h5>
                      <p>Size: {item.size} &bull; Qty: {item.quantity}</p>
                    </div>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="checkout__sidebar-divider"></div>

              <div className="checkout__summary-totals">
                <div className="checkout__total-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="checkout__total-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                <div className="checkout__total-row">
                  <span>Tax (GST)</span>
                  <span>₹{tax}</span>
                </div>
                <div className="checkout__sidebar-divider"></div>
                <div className="checkout__total-row checkout__total-row--grand font-bold">
                  <span>Grand Total</span>
                  <span className="gold-text">₹{total}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
