import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">ShopNow</div>
        <ul className="nav-links">
          <li>Women</li>
          <li>Men</li>
          <li>Kids</li>
          <li>Ethnic</li>
          <li>Western</li>
          <li>Accessories</li>
        </ul>
        <div className="nav-icons">
          <span>🔍</span>
          <span>👤</span>
          <span>🛒</span>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Summer Collection 2026</h1>
          <p>Fresh styles. Soft vibes. Elegant fashion.</p>
          <button>Shop Now</button>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="categories">
        <h2>Shop By Category</h2>
        <div className="category-grid">
          <div className="category-card">Women</div>
          <div className="category-card">Men</div>
          <div className="category-card">Kids</div>
          <div className="category-card">Ethnic</div>
        </div>
      </section>

      {/* TRENDING PRODUCTS */}
      <section className="products">
        <h2>Trending Now</h2>
        <div className="product-grid">

          <div className="product-card">
            <span className="discount">30% OFF</span>
            <img src="https://images.unsplash.com/photo-1520975916090-3105956dac38" alt="product"/>
            <h4>Floral Dress</h4>
            <p className="price">
              ₹1499 <span>₹1999</span>
            </p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <span className="discount">20% OFF</span>
            <img src="https://images.unsplash.com/photo-1520975682031-a4d8db07f9db" alt="product"/>
            <h4>Classic Kurti</h4>
            <p className="price">
              ₹999 <span>₹1299</span>
            </p>
            <button>Add to Cart</button>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 ShopNow | Designed with 💕</p>
      </footer>

    </div>
  );
};

export default Home;
