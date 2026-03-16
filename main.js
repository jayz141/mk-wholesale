import './style.css'
import { initAnimations } from './animations.js'

document.querySelector('#app').innerHTML = `
  <!-- Navigation -->
  <nav class="nav">
    <div class="nav-container">
      <a href="#" class="logo">
        <span class="logo-mark">MK</span>
        <span class="logo-text">WHOLESALE</span>
      </a>
      <div class="nav-links">
        <a href="#home" class="nav-link active">Home</a>
        <a href="#about" class="nav-link">About</a>
        <a href="#products" class="nav-link">Products</a>
        <a href="#contact" class="nav-link">Contact</a>
      </div>
      <a href="#contact" class="nav-cta">Get Quote</a>
    </div>
  </nav>

  <!-- Hero Section -->
  <section id="home" class="hero">
    <div class="hero-bg">
      <div class="gradient-orb orb-1"></div>
      <div class="gradient-orb orb-2"></div>
    </div>
    <div class="hero-content">
      <div class="badge">
        <span class="badge-dot"></span>
        Premium Wholesale Supplier
      </div>
      <h1 class="hero-title">
        <span class="line">Your Gateway to</span>
        <span class="line gradient-text">Global Wholesale</span>
      </h1>
      <p class="hero-subtitle">
        Connecting manufacturers with retailers worldwide. 
        Quality products, competitive pricing, seamless logistics.
      </p>
      <div class="hero-cta">
        <a href="#products" class="btn btn-primary">
          Explore Products
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M5 12h14M12 5l7 7-7 7" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </a>
        <a href="#about" class="btn btn-secondary">Learn More</a>
      </div>
      <div class="hero-stats">
        <div class="stat">
          <span class="stat-value" data-count="500">0</span><span class="stat-suffix">+</span>
          <span class="stat-label">Products</span>
        </div>
        <div class="stat">
          <span class="stat-value" data-count="50">0</span><span class="stat-suffix">+</span>
          <span class="stat-label">Partners</span>
        </div>
        <div class="stat">
          <span class="stat-value" data-count="25">0</span><span class="stat-suffix">+</span>
          <span class="stat-label">Countries</span>
        </div>
      </div>
    </div>
    <div class="scroll-indicator">
      <div class="mouse">
        <div class="wheel"></div>
      </div>
    </div>
  </section>

  <!-- Features Section -->
  <section id="about" class="features">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Why Choose Us</span>
        <h2 class="section-title">Built for Modern Business</h2>
      </div>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke-width="1.5"/>
            </svg>
          </div>
          <h3>Global Sourcing</h3>
          <p>Access to verified manufacturers across Asia, Europe, and Americas.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke-width="1.5"/>
            </svg>
          </div>
          <h3>Fast Fulfillment</h3>
          <p>24-48 hour processing with real-time tracking on all orders.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-width="1.5"/>
            </svg>
          </div>
          <h3>Quality Assured</h3>
          <p>Rigorous quality control with 100% satisfaction guarantee.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke-width="1.5"/>
            </svg>
          </div>
          <h3>Dedicated Support</h3>
          <p>Personal account manager for every partnership.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Products Section -->
  <section id="products" class="products">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Our Range</span>
        <h2 class="section-title">Product Categories</h2>
      </div>
      <div class="products-grid">
        <div class="product-card large">
          <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800" alt="Home & Garden" />
          <div class="product-overlay">
            <h3>Home & Garden</h3>
            <p>Premium home essentials</p>
            <a href="#contact" class="product-link">Explore →</a>
          </div>
        </div>
        <div class="product-card">
          <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600" alt="Baby Products" />
          <div class="product-overlay">
            <h3>Baby & Kids</h3>
            <a href="#contact" class="product-link">Explore →</a>
          </div>
        </div>
        <div class="product-card">
          <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600" alt="Beauty" />
          <div class="product-overlay">
            <h3>Beauty & Care</h3>
            <a href="#contact" class="product-link">Explore →</a>
          </div>
        </div>
        <div class="product-card">
          <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600" alt="Sports" />
          <div class="product-overlay">
            <h3>Sports & Outdoor</h3>
            <a href="#contact" class="product-link">Explore →</a>
          </div>
        </div>
        <div class="product-card">
          <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600" alt="Electronics" />
          <div class="product-overlay">
            <h3>Electronics</h3>
            <a href="#contact" class="product-link">Explore →</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section id="contact" class="cta">
    <div class="cta-bg"></div>
    <div class="container">
      <div class="cta-content">
        <h2>Ready to Scale Your Business?</h2>
        <p>Join hundreds of successful retailers and distributors working with MK Wholesale.</p>
        <a href="mailto:info@mkwholesale.com" class="btn btn-white">
          Get in Touch
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M5 12h14M12 5l7 7-7 7" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </a>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-logo">
            <span class="logo-mark">MK</span>
            <span class="logo-text">WHOLESALE</span>
          </div>
          <p>Premium wholesale distribution for modern businesses.</p>
        </div>
        <div class="footer-links">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </div>
        <div class="footer-links">
          <h4>Contact</h4>
          <a href="mailto:info@mkwholesale.com">info@mkwholesale.com</a>
          <a href="tel:+441234567890">+44 123 456 7890</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 MK Wholesale. All rights reserved.</p>
      </div>
    </div>
  </footer>
`

// Initialize animations
initAnimations()