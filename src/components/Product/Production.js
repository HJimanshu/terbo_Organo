import React, { useState} from 'react';
import './Production.css';

const ProductSection = () => {
  const [activeTab, setActiveTab] = useState('featured');

  // Sample product data
  const products = {
    featured: [
      { id: 1, name: 'Organic Honey', price: '$24.99', image: 'honey.jpg', description: 'Pure Himalayan honey collected from wild bees' },
      { id: 2, name: 'Herbal Tea', price: '$19.99', image: 'tea.jpg', description: 'A blend of organic herbs for relaxation' },
      { id: 3, name: 'Essential Oil Set', price: '$39.99', image: 'oils.jpg', description: 'Set of 5 therapeutic-grade essential oils' }
    ],
    new: [
      { id: 4, name: 'Face Cream', price: '$29.99', image: 'cream.jpg', description: 'Anti-aging cream with natural ingredients' },
      { id: 5, name: 'Protein Powder', price: '$34.99', image: 'protein.jpg', description: 'Plant-based protein for fitness enthusiasts' }
    ],
    popular: [
      { id: 6, name: 'Turmeric Powder', price: '$14.99', image: 'turmeric.jpg', description: 'Organic turmeric with high curcumin content' },
      { id: 7, name: 'Ayurvedic Supplements', price: '$27.99', image: 'supplements.jpg', description: 'Traditional herbal supplements' }
    ]
  };

  return (
    <section className="product-showcase2">

        <div className="section-header">
          <h2>Products</h2>
          <p>Discover Our Organic Collection</p>
        </div>

        <div className="product-tabs">
          <button 
            className={activeTab === 'featured' ? 'active' : ''} 
            onClick={() => setActiveTab('featured')}
          >
            Featured
          </button>
          <button 
            className={activeTab === 'new' ? 'active' : ''} 
            onClick={() => setActiveTab('new')}
          >
            New Arrivals
          </button>
          <button 
            className={activeTab === 'popular' ? 'active' : ''} 
            onClick={() => setActiveTab('popular')}
          >
            Most Popular
          </button>
        </div>

        <div className="products-grid">
          {products[activeTab].map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <div className="image-placeholder">
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 4H4C2.89543 4 2 4.89543 2 6V18C2 19.1046 2.89543 20 4 20H20C21.1046 20 22 19.1046 22 18V6C22 4.89543 21.1046 4 20 4Z" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 6L12 13L22 6" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="product-overlay">
                  <button className="quick-view">Quick View</button>
                  <button className="add-to-cart">Add to Cart</button>
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-desc">{product.description}</p>
                <div className="product-meta">
                  <span className="price">{product.price}</span>
                  <div className="rating">
                    ★★★★★
                    <span className="rating-count">(24)</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all-container">
          <button className="view-all-btn">View All Products</button>
        </div>
        </section>
  );
};

export default ProductSection;