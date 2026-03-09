import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { CartContext } from "../context/CartContext";
import "./Home.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  const fetchProducts = async () => {
    const snapshot = await getDocs(collection(db, "products"));
    const list = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setProducts(list);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="home">

      {/* TOP BLACK HEADER */}
      <div className="top-bar">
        <Link to="/">Home</Link>
        <a href="#categories">Categories</a>
        <a href="#products">Trending</a>
        <Link to="/cart">Cart</Link>
      </div>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">ShopNow</div>

        <ul className="nav-links">
          <li>Women</li>
          <li>Men</li>
          <li>Kids</li>
          <li>Ethnic</li>
        </ul>

        <div className="nav-icons">
          <Link to="/login">👤</Link>
          <Link to="/cart">🛒</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Your Signature Look</h1>
          <p>Elegant. Traditional. Timeless.</p>
          <button
            onClick={() =>
              document
                .getElementById("products")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Shop Now
          </button>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products" id="products">
        <h2>Our Products</h2>

        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h4>{product.name}</h4>
              <p>₹{product.price}</p>
              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 ShopNow | Designed with 💕</p>
      </footer>
    </div>
  );
};

export default Home;