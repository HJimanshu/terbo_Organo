import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ShopPage.css';

const ProductShowcase = () => {
  // Define products array
  const products = [
    {
      id: 1,
      name: "Organic Almonds",
      description: "High-quality organic almonds sourced from the Himalayas. Rich in antioxidants, vitamin E, and healthy fats. Perfect for snacking or adding to your favorite recipes.",
      image: "https://images.unsplash.com/photo-1582515073490-39981397c445?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      name: "Dry Figs",
      description: "Naturally dried figs rich in fiber and nutrients. These sweet and nutritious fruits are perfect for a healthy snack or as a natural sweetener in desserts.",
      image: "https://images.unsplash.com/photo-1606313564204-2c9ccdd6720f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 3,
      name: "Himalayan Honey",
      description: "Pure, raw honey collected from the pristine valleys of the Himalayas. Known for its unique flavor and medicinal properties.",
      image: "https://images.unsplash.com/photo-1558645836-e44122a743ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 4,
      name: "Organic Walnuts",
      description: "Premium organic walnuts packed with omega-3 fatty acids and antioxidants. Great for brain health and adding crunch to your meals.",
      image: "https://images.unsplash.com/photo-1593006432826-5d5b64d3bb91?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 5,
      name: "Saffron",
      description: "The world's most precious spice, handpicked from Kashmir. Adds flavor, color, and aroma to your dishes with just a few strands.",
      image: "https://images.unsplash.com/photo-1611251432577-8136ff86f940?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 6,
      name: "Organic Green Tea",
      description: "Premium green tea leaves grown in the misty mountains of Darjeeling. Rich in antioxidants and known for its refreshing taste.",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);
  const carouselRef = useRef(null);
  const rotationAngle = 360 / products.length;

  // Auto-rotate the carousel
  useEffect(() => {
    if (!autoRotate || isScrolling) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [autoRotate, products.length, isScrolling]);

  // Handle wheel event for manual rotation
  useEffect(() => {
    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) < 10) return;
      
      setIsScrolling(true);
      setAutoRotate(false);
      
      if (e.deltaY > 0) {
        setActiveIndex((prev) => (prev + 1) % products.length);
      } else {
        setActiveIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
      }
      
      // Re-enable auto rotation after user interaction
      setTimeout(() => {
        setAutoRotate(true);
        setIsScrolling(false);
      }, 5000);
    };
    
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener('wheel', handleWheel);
      return () => carousel.removeEventListener('wheel', handleWheel);
    }
  }, [products.length]);

  const handleThumbnailClick = (index) => {
    setActiveIndex(index);
    setAutoRotate(false);
    setTimeout(() => setAutoRotate(true), 5000);
  };

  const nextProduct = () => {
    setActiveIndex((prev) => (prev + 1) % products.length);
    setAutoRotate(false);
    setTimeout(() => setAutoRotate(true), 5000);
  };

  const prevProduct = () => {
    setActiveIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
    setAutoRotate(false);
    setTimeout(() => setAutoRotate(true), 5000);
  };

  // Animation variants for Framer Motion
  const textVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { 
        duration: 0.5, 
        ease: "easeOut",
        staggerChildren: 0.1 
      } 
    },
    exit: { 
      opacity: 0, 
      x: 30, 
      transition: { 
        duration: 0.3, 
        ease: "easeIn" 
      } 
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { 
        duration: 0.6, 
        ease: [0.6, 0.05, 0.01, 0.9] 
      } 
    },
    exit: { 
      opacity: 0, 
      scale: 0.8, 
      transition: { 
        duration: 0.4, 
        ease: [0.4, 0.0, 0.2, 1] 
      } 
    },
  };

  return (
    <div className="product-showcase" ref={carouselRef}>
      {/* Animated background circles */}
      <div className="animated-background">
        <motion.div 
          className="circle circle-1"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="circle circle-2"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="circle circle-3"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="circle circle-4"
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="product-content">
        {/* Left Column - Product Description */}
        <div className="product-description">
          <AnimatePresence mode="wait">
            <motion.div
              key={products[activeIndex].id}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={textVariants}
              className="description-content"
            >
              <motion.h2
                variants={textVariants}
                className="description-title"
              >
                {products[activeIndex].name}
              </motion.h2>
              <motion.p
                variants={textVariants}
                className="description-text"
              >
                {products[activeIndex].description}
              </motion.p>
              <motion.button 
                className="cta-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Add to Cart
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Column - Product Image */}
        <div className="product-display">
          <AnimatePresence mode="wait">
            <motion.div
              key={products[activeIndex].id + "-image"}
              variants={imageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="display-content"
            >
              <div className="product-image-container">
                <motion.img 
                  src={products[activeIndex].image} 
                  alt={products[activeIndex].name}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Circular Carousel */}
      <div className="carousel-container">
        <div className="carousel-controls">
          <motion.button 
            className="nav-button" 
            onClick={prevProduct}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            ‹
          </motion.button>
          <motion.button 
            className="nav-button" 
            onClick={nextProduct}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            ›
          </motion.button>
        </div>
        
        <motion.div
          className="circular-carousel"
          animate={{ rotate: -activeIndex * rotationAngle }}
          transition={{ type: 'spring', stiffness: 300, damping: 40 }}
        >
          {products.map((product, index) => {
            const itemAngle = index * rotationAngle;
            const radius = 120;
            
            return (
              <motion.div
                key={product.id}
                className="carousel-item"
                style={{
                  transform: `rotate(${itemAngle}deg) translateY(-${radius}px) rotate(${-itemAngle}deg)`,
                }}
              >
                <motion.div
                  className={`thumbnail ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => handleThumbnailClick(index)}
                  animate={{
                    scale: index === activeIndex ? 1.2 : 1,
                    opacity: index === activeIndex ? 1 : 0.6,
                    borderColor: index === activeIndex ? '#4CAF50' : '#ffffff',
                  }}
                  whileHover={{ 
                    scale: index === activeIndex ? 1.25 : 1.1,
                    opacity: 1,
                  }}
                >
                  <img src={product.image} alt={product.name} />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {/* <p>Scroll to navigate</p> */}
        {/* <div className="scroll-arrow"></div> */}
      </motion.div>
    </div>
  );
};

export default ProductShowcase;
