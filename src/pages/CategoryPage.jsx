import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiSliders, FiChevronDown, FiX } from 'react-icons/fi';
import { getCategoryById, getProductsByCategory, allSizes } from '../data/products';
import ProductCard from '../components/ProductCard';
import './CategoryPage.css';

const CategoryPage = () => {
  const { id } = useParams();
  const category = useMemo(() => getCategoryById(id), [id]);
  const rawProducts = useMemo(() => getProductsByCategory(id), [id]);

  const [selectedSizes, setSelectedSizes] = useState([]);
  const [priceRange, setPriceRange] = useState(5000);
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const toggleSize = (size) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const clearFilters = () => {
    setSelectedSizes([]);
    setPriceRange(5000);
    setSortBy('featured');
  };

  // Filtered & Sorted Products
  const processedProducts = useMemo(() => {
    let items = [...rawProducts];

    // Filter by Price
    items = items.filter(p => p.price <= priceRange);

    // Filter by Size
    if (selectedSizes.length > 0) {
      items = items.filter(p => p.sizes.some(s => selectedSizes.includes(s)));
    }

    // Sort
    if (sortBy === 'price-low') {
      items.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      items.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      items.sort((a, b) => b.rating - a.rating);
    }

    return items;
  }, [rawProducts, priceRange, selectedSizes, sortBy]);

  if (!category) {
    return (
      <div className="container category-not-found page-enter">
        <h2>Category Not Found</h2>
        <p>Sorry, the category you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="category-page page-enter">
      {/* Page Header */}
      <header className="category-page__header" style={{ background: category.gradient }}>
        <div className="category-page__header-overlay"></div>
        <div className="container category-page__header-content">
          <span className="category-page__subtitle">{category.tagline} Collection</span>
          <h1 className="category-page__title">{category.name}</h1>
          <p className="category-page__desc">{category.description}</p>
        </div>
      </header>

      {/* Main Grid */}
      <div className="container category-page__layout">
        {/* Sidebar Filters - Desktop */}
        <aside className="category-page__sidebar">
          <div className="category-page__filter-header">
            <h3 className="category-page__filter-title"><FiSliders /> Filters</h3>
            <button className="category-page__clear-btn" onClick={clearFilters}>Clear All</button>
          </div>

          {/* Size Filter */}
          <div className="category-page__filter-section">
            <h4 className="category-page__filter-subtitle">Sizes Available</h4>
            <div className="category-page__sizes-filter">
              {allSizes.map(size => {
                const isActive = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    className={`category-page__size-pill ${isActive ? 'category-page__size-pill--active' : ''}`}
                    onClick={() => toggleSize(size)}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Filter */}
          <div className="category-page__filter-section">
            <h4 className="category-page__filter-subtitle">Max Price: <span className="gold-text">₹{priceRange}</span></h4>
            <input
              type="range"
              min="299"
              max="5000"
              step="100"
              value={priceRange}
              onChange={e => setPriceRange(Number(e.target.value))}
              className="category-page__price-slider"
            />
            <div className="category-page__price-labels">
              <span>₹299</span>
              <span>₹5,000</span>
            </div>
          </div>
        </aside>

        {/* Product Listing Area */}
        <main className="category-page__main">
          {/* Controls Bar */}
          <div className="category-page__controls">
            <p className="category-page__count">
              Showing <strong className="gold-text">{processedProducts.length}</strong> products
            </p>

            <div className="category-page__sort-actions">
              <button className="category-page__filter-toggle btn btn-ghost btn-sm" onClick={() => setMobileFilterOpen(true)}>
                <FiSliders /> Filters
              </button>

              <div className="category-page__sort-wrapper">
                <span className="category-page__sort-label">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="form-select category-page__sort-select"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Customer Rating</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {processedProducts.length > 0 ? (
            <div className="category-page__products">
              {processedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="category-page__empty">
              <h3>No products match your filters</h3>
              <p>Try clearing or relaxing your filters to find awesome fits!</p>
              <button className="btn btn-secondary" onClick={clearFilters}>Reset Filters</button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilterOpen && (
        <div className="category-page__mobile-overlay" onClick={() => setMobileFilterOpen(false)}>
          <div className="category-page__mobile-drawer animate-slide-down" onClick={e => e.stopPropagation()}>
            <div className="category-page__mobile-header">
              <h3>Filters</h3>
              <button onClick={() => setMobileFilterOpen(false)} aria-label="Close filters"><FiX size={22} /></button>
            </div>

            <div className="category-page__mobile-content">
              {/* Sizes */}
              <div className="category-page__filter-section">
                <h4 className="category-page__filter-subtitle">Sizes Available</h4>
                <div className="category-page__sizes-filter">
                  {allSizes.map(size => {
                    const isActive = selectedSizes.includes(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        className={`category-page__size-pill ${isActive ? 'category-page__size-pill--active' : ''}`}
                        onClick={() => toggleSize(size)}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price */}
              <div className="category-page__filter-section">
                <h4 className="category-page__filter-subtitle">Max Price: <span className="gold-text">₹{priceRange}</span></h4>
                <input
                  type="range"
                  min="299"
                  max="5000"
                  step="100"
                  value={priceRange}
                  onChange={e => setPriceRange(Number(e.target.value))}
                  className="category-page__price-slider"
                />
                <div className="category-page__price-labels">
                  <span>₹299</span>
                  <span>₹5,000</span>
                </div>
              </div>

              <div className="category-page__mobile-actions">
                <button className="btn btn-ghost" onClick={() => { clearFilters(); setMobileFilterOpen(false); }}>Clear All</button>
                <button className="btn btn-primary" onClick={() => setMobileFilterOpen(false)}>Apply Filters</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
