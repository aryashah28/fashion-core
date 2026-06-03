import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiStar, FiShoppingBag, FiTruck, FiRefreshCw, FiCheck } from 'react-icons/fi';
import { getProductById, getDiscountPercent, products } from '../data/products';
import { useCart } from '../context/CartContext';
import SizeSelector from '../components/SizeSelector';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const product = useMemo(() => getProductById(id), [id]);
  const navigate = useNavigate();
  const { dispatch } = useCart();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isAdding, setIsAdding] = useState(false);

  const discount = product ? getDiscountPercent(product.price, product.originalPrice) : 0;

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="container product-not-found page-enter">
        <h2>Product Not Found</h2>
        <p>Sorry, the product you are looking for does not exist or has been removed.</p>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size (S to 7XL) before adding to cart.");
      return;
    }

    setIsAdding(true);
    setTimeout(() => {
      dispatch({
        type: 'ADD_TO_CART',
        payload: {
          product,
          size: selectedSize,
          color: product.colors[selectedColorIndex],
          colorName: product.colorNames[selectedColorIndex],
          quantity
        }
      });
      setIsAdding(false);

      // Simple toast notification feedback
      const toast = document.createElement('div');
      toast.className = 'toast toast-success';
      toast.innerHTML = `<span>Added <strong>${product.name}</strong> (${selectedSize}) to cart!</span>`;
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
      }, 2000);
    }, 600);
  };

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

  return (
    <div className="product-detail page-enter">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="product-detail__breadcrumb">
          <Link to="/">Home</Link> &rsaquo; 
          <Link to={`/category/${product.category}`}>{product.category.replace('-', ' ')}</Link> &rsaquo; 
          <span>{product.name}</span>
        </nav>

        {/* Core Layout */}
        <div className="product-detail__layout">
          {/* Visual Gallery */}
          <div className="product-detail__gallery">
            <div className={`product-detail__main-img ${product.image ? 'has-image' : ''}`} style={gradientStyles}>
              {product.image ? (
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="product-detail__img" 
                />
              ) : (
                <>
                  <div className="product-detail__watermark">✦</div>
                  <span className="product-detail__badge-watermark">{product.category.replace('-', ' ')}</span>
                </>
              )}
            </div>
            
            {/* Gallery Thumbnails */}
            <div className="product-detail__thumbnails">
              {[0, 1, 2].map((idx) => (
                <div 
                  key={idx} 
                  className={`product-detail__thumb ${idx === 0 ? 'product-detail__thumb--active' : ''}`}
                  style={gradientStyles}
                >
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={`${product.name} view ${idx + 1}`} 
                      className="product-detail__thumb-img"
                    />
                  ) : (
                    <span>✦</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Info Details */}
          <div className="product-detail__info">
            <span className="product-detail__tag">{product.category.replace('-', ' ')}</span>
            <h1 className="product-detail__title">{product.name}</h1>

            <div className="product-detail__ratings-wrapper">
              <div className="rating">
                {[1, 2, 3, 4, 5].map((s) => (
                  <FiStar key={s} className={`star ${s > Math.floor(product.rating) ? 'empty' : ''}`} />
                ))}
                <span className="star-text">{product.rating}</span>
                <span className="rating-count">({product.reviewCount} customer reviews)</span>
              </div>
              <span className="product-detail__availability">
                Status: <strong className={product.inStock ? 'success-text' : 'error-text'}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </strong>
              </span>
            </div>

            <div className="product-detail__pricing">
              <div className="price">
                <span className="price-current">₹{product.price}</span>
                <span className="price-original">₹{product.originalPrice}</span>
                <span className="price-discount">{discount}% OFF</span>
              </div>
              <p className="product-detail__inclusive">* Inclusive of all taxes</p>
            </div>

            <div className="product-detail__divider"></div>

            {/* Colors Option */}
            <div className="product-detail__options">
              <span className="product-detail__option-label">
                Color: <strong>{product.colorNames[selectedColorIndex]}</strong>
              </span>
              <div className="product-detail__colors-grid">
                {product.colors.map((color, idx) => (
                  <button
                    key={color}
                    type="button"
                    className={`product-detail__color-btn ${selectedColorIndex === idx ? 'product-detail__color-btn--active' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColorIndex(idx)}
                    title={product.colorNames[idx]}
                  >
                    {selectedColorIndex === idx && <FiCheck />}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector component (S to 7XL) */}
            <div className="product-detail__options">
              <SizeSelector 
                selectedSize={selectedSize} 
                onSelectSize={setSelectedSize} 
                availableSizes={product.sizes}
              />
            </div>

            {/* Quantity and CTA Actions */}
            <div className="product-detail__actions">
              <div className="product-detail__qty-wrapper">
                <button 
                  type="button" 
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="product-detail__qty-btn"
                >
                  -
                </button>
                <span className="product-detail__qty-value">{quantity}</span>
                <button 
                  type="button" 
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="product-detail__qty-btn"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className={`btn btn-primary btn-lg product-detail__buy-btn ${isAdding ? 'product-detail__buy-btn--adding' : ''}`}
                onClick={handleAddToCart}
                disabled={!product.inStock || isAdding}
              >
                {isAdding ? (
                  <span>Adding to Cart...</span>
                ) : (
                  <>
                    <FiShoppingBag /> Add to Cart
                  </>
                )}
              </button>
            </div>

            <div className="product-detail__divider"></div>

            {/* Service Badges */}
            <div className="product-detail__services">
              <div className="product-detail__service-item">
                <FiTruck />
                <div>
                  <h4>Free Shipping</h4>
                  <p>On orders above ₹999 across India.</p>
                </div>
              </div>
              <div className="product-detail__service-item">
                <FiRefreshCw />
                <div>
                  <h4>15 Days Return</h4>
                  <p>Hassle-free size replacement and returns.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details / Tabs */}
        <section className="product-detail__tabs-section">
          <div className="product-detail__tabs-header">
            <button 
              className={`product-detail__tab-btn ${activeTab === 'description' ? 'product-detail__tab-btn--active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`product-detail__tab-btn ${activeTab === 'specs' ? 'product-detail__tab-btn--active' : ''}`}
              onClick={() => setActiveTab('specs')}
            >
              Specifications
            </button>
          </div>

          <div className="product-detail__tab-content glass-card">
            {activeTab === 'description' ? (
              <div className="product-detail__tab-pane">
                <p>{product.description}</p>
                <p style={{ marginTop: '12px' }}>
                  Crafted using elite sustainable fabrics selected for lightweight breathability, shape stability, and active drape durability. Perfect for daily styling or festive flair. Inspired by high-end Amazon & Myntra lookbooks with a meticulous finish.
                </p>
              </div>
            ) : (
              <div className="product-detail__tab-pane product-detail__specs-grid">
                <div className="product-detail__spec-row">
                  <span>Fabric</span>
                  <span>Premium Cotton/Satin Blends</span>
                </div>
                <div className="product-detail__spec-row">
                  <span>Size Metrics</span>
                  <span>Chest sizes from S to 7XL (standard Indian fittings)</span>
                </div>
                <div className="product-detail__spec-row">
                  <span>Wash Care</span>
                  <span>Gentle Machine Wash | Do not bleach | Warm iron if needed</span>
                </div>
                <div className="product-detail__spec-row">
                  <span>Category</span>
                  <span style={{ textTransform: 'capitalize' }}>{product.category.replace('-', ' ')}</span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="section product-detail__related">
            <h2 className="section-title">Related <span className="gold-text">Styles</span></h2>
            <div className="gold-line"></div>
            <div className="product-detail__related-grid">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
