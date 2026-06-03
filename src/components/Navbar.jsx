import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiShoppingBag, FiSearch, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { categories } from '../data/products';
import './Navbar.css';

const Navbar = () => {
  const { itemCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Handle outside clicks to close category dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setCatOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Simulate/trigger category or search route
      navigate(`/category/tshirts`);
    }
  };

  const toggleDropdown = (e) => {
    e.preventDefault();
    setCatOpen(!catOpen);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo" onClick={() => setCatOpen(false)}>
          <span className="navbar__logo-icon">✦</span>
          <span className="navbar__logo-text">Fashion<span className="gold-text">Core</span></span>
        </Link>

        {/* Desktop nav */}
        <div className="navbar__nav">
          <NavLink to="/" className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`} end onClick={() => setCatOpen(false)}>
            Home
          </NavLink>

          {/* Categories dropdown list option */}
          <div className="navbar__dropdown" ref={dropdownRef}>
            <button 
              className={`navbar__link navbar__link--dropdown ${catOpen ? 'navbar__link--dropdown-active' : ''}`}
              onClick={toggleDropdown}
              aria-haspopup="true"
              aria-expanded={catOpen}
            >
              Categories <FiChevronDown className={`navbar__chevron ${catOpen ? 'navbar__chevron--open' : ''}`} />
            </button>
            
            {catOpen && (
              <div className="navbar__dropdown-menu animate-slide-down">
                {categories.map(cat => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.id}`}
                    className="navbar__dropdown-item"
                    onClick={() => setCatOpen(false)}
                  >
                    <span className="navbar__dropdown-name">{cat.name}</span>
                    <span className="navbar__dropdown-tag">{cat.tagline}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Search */}
        <form className="navbar__search" onSubmit={handleSearch}>
          <FiSearch className="navbar__search-icon" />
          <input
            type="text"
            placeholder="Search fashion..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="navbar__search-input"
          />
        </form>

        {/* Actions */}
        <div className="navbar__actions">
          <Link to="/cart" className="navbar__cart" id="cart-btn" onClick={() => setCatOpen(false)}>
            <FiShoppingBag size={22} />
            {itemCount > 0 && <span className="navbar__cart-badge">{itemCount}</span>}
          </Link>
          <button className="navbar__hamburger" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <FiMenu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="navbar__mobile-overlay" onClick={() => setMobileOpen(false)}>
          <div className="navbar__mobile-drawer animate-slide-down" onClick={e => e.stopPropagation()}>
            <div className="navbar__mobile-header">
              <span className="navbar__logo-text">Fashion<span className="gold-text">Core</span></span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu"><FiX size={24} /></button>
            </div>
            <div className="navbar__mobile-links">
              <Link to="/" onClick={() => setMobileOpen(false)} className="navbar__mobile-link">Home</Link>
              <p className="navbar__mobile-section">Categories</p>
              {categories.map(cat => (
                <Link key={cat.id} to={`/category/${cat.id}`} onClick={() => setMobileOpen(false)} className="navbar__mobile-link navbar__mobile-link--sub">
                  {cat.name}
                </Link>
              ))}
              <Link to="/cart" onClick={() => setMobileOpen(false)} className="navbar__mobile-link">
                Cart {itemCount > 0 && <span className="badge">{itemCount}</span>}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
