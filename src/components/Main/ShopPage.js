import React, { useState, useRef } from "react";
import { gsap } from "gsap";
import "./ShopPage.css";

const ProductShowcase = () => {
  const [showOverlay, setShowOverlay] = useState(false);
  const circleRef = useRef(null);
  const buttonRef = useRef(null);

  const handleShopNowClick = () => {
    const circle = circleRef.current;
    const button = buttonRef.current;

    if (!circle || !button) return;

    // Get button position for circle effect
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    // Set circle initial position
    gsap.set(circle, {
      left: x,
      top: y,
      scale: 0,
      display: "block",
    });

    // Animate the circle expanding
    gsap.to(circle, {
      scale: 20,
      duration: 1.2,
      ease: "power3.out",
      onComplete: () => {
        setShowOverlay(true);
        gsap.to(circle, { display: "none" });
      },
    });
  };

  const handleCloseOverlay = () => {
    setShowOverlay(false);
  };

  return (
    <>
      <section className="product-showcase">
        <div className="showcase-container">
          {/* Left Side Content */}
          <div className="showcase-content">
            <h2>Premium Organic Products</h2>
            <p>
              Discover our collection of handpicked organic products sourced
              directly from the Himalayas. Each product is carefully selected to
              ensure the highest quality and purity for your Healthness journey.
            </p>
            <button
              ref={buttonRef}
              className="shop-now-btn"
              onClick={handleShopNowClick}
            >
              Shop Now
            </button>
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {[1, 2, 3, 4].map((item, index) => (
              <div className="product-item" key={index}>
                <img
                  src={`/api/placeholder/200/200?text=Product+${item}`}
                  alt={`Organic Product ${item}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GSAP Circle Animation */}
              <div className="circle" ref={circleRef}></div>

      {/* Product Overlay */}
      {/* {showOverlay && (
        <div className="product-section-overlay">
          <div className="product-section">
            <h2>Our Products</h2>
            <p>Here is the complete list of our amazing products.</p>
            <button className="close-btn" onClick={handleCloseOverlay}>
              Close
            </button>
          </div>
        </div>
      )} */}
    </>
  );
};

export default ProductShowcase;
