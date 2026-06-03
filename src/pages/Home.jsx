import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiTruck, FiRefreshCw, FiCreditCard } from 'react-icons/fi';
import { categories, getTrendingProducts } from '../data/products';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const trendingProducts = getTrendingProducts().slice(0, 4);

  return (
    <div className="home page-enter">
      {/* Hero Section */}
      <section className="home__hero">
        <div className="home__hero-overlay"></div>
        <div className="container home__hero-container">
          <div className="home__hero-content">
            <span className="home__hero-subtitle animate-fade-in">✦ THE ULTIMATE COUTURE EXPERIENCE ✦</span>
            <h1 className="home__hero-title animate-fade-in-up">
              Redefining <br />
              <span className="gold-text">Modern Elegance</span>
            </h1>
            <p className="home__hero-desc animate-fade-in-up">
              Indulge in tailored perfection crafted for every silhouette. From high-fashion western silhouettes to timeless traditional couture, experience luxury made uniquely for you in sizes S to 7XL.
            </p>
            <div className="home__hero-ctas animate-fade-in-up">
              <Link to="/category/skirts" className="btn btn-primary btn-lg">
                Shop Western Wear <FiArrowRight />
              </Link>
              <Link to="/category/indian-wear" className="btn btn-secondary btn-lg">
                Explore Indian Wear
              </Link>
            </div>
          </div>
          
          <div className="home__hero-image-wrapper animate-scale-in">
            <img 
              src="/images/hero_western.png" 
              alt="Model in beautiful high-fashion western outfit" 
              className="home__hero-image"
            />
            <div className="home__hero-image-glow"></div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="home__features bg-secondary">
        <div className="container">
          <div className="home__features-grid">
            <div className="home__feature-card glass-card">
              <div className="home__feature-icon"><FiTruck /></div>
              <h3 className="home__feature-title">Free Express Shipping</h3>
              <p className="home__feature-text">On all orders above ₹999 across India.</p>
            </div>
            <div className="home__feature-card glass-card">
              <div className="home__feature-icon"><FiRefreshCw /></div>
              <h3 className="home__feature-title">15-Day Easy Returns</h3>
              <p className="home__feature-text">No questions asked return or size exchange.</p>
            </div>
            <div className="home__feature-card glass-card">
              <div className="home__feature-icon"><FiShield /></div>
              <h3 className="home__feature-title">Tailored Fits: S - 7XL</h3>
              <p className="home__feature-text">Custom size selections with absolute comfort guarantee.</p>
            </div>
            <div className="home__feature-card glass-card">
              <div className="home__feature-icon"><FiCreditCard /></div>
              <h3 className="home__feature-title">Traditional Payments</h3>
              <p className="home__feature-text">Secure UPI, Cards, Net Banking & COD options.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section home__categories">
        <div className="container">
          <h2 className="section-title">Shop By <span className="gold-text">Category</span></h2>
          <div className="gold-line"></div>
          <p className="section-subtitle">
            Discover carefully tailored collections that balance style and comfort. Handpicked for premium quality.
          </p>

          <div className="home__categories-grid">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Premium Promo Banner */}
      <section className="home__promo">
        <div className="home__promo-overlay"></div>
        <div className="container home__promo-content">
          <span className="home__promo-tag">FESTIVE SPECTACULAR</span>
          <h2 className="home__promo-title">The Royal Indian Heritage</h2>
          <p className="home__promo-desc">
            Experience hand-embroidered Chikankari kurtis, heavy silk Anarkalis, and traditional bridal sets. Up to 50% Off this week. Available in custom sizing from S to 7XL.
          </p>
          <Link to="/category/indian-wear" className="btn btn-primary btn-lg">
            Shop Premium Collection <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* Trending Products */}
      <section className="section home__trending">
        <div className="container">
          <h2 className="section-title">Trending <span className="gold-text">Couture</span></h2>
          <div className="gold-line"></div>
          <p className="section-subtitle">
            Most loved and highly rated styles this week. Add them to your collection before they sell out.
          </p>

          <div className="home__products-grid">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="home__trending-footer">
            <Link to="/category/tshirts" className="btn btn-secondary">
              View All Products <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
