import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);

  const fetchProduct = async () => {
    const docRef = doc(db, "products", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      setProduct({ id: docSnap.id, ...docSnap.data() });
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (!product) {
    return <p style={{ padding: "40px" }}>Loading...</p>;
  }

  return (
    <div style={styles.page}>
      <button style={styles.backBtn} onClick={() => navigate("/")}>
        ← Back
      </button>

      <div style={styles.container}>
        <img src={product.image} alt={product.name} style={styles.image} />

        <div style={styles.details}>
          <h2>{product.name}</h2>

          <p style={styles.price}>₹{product.price}</p>

          {product.discount && (
            <p style={styles.discount}>
              {product.discount}% OFF
            </p>
          )}

          {product.stock && (
            <p>Stock Available: {product.stock}</p>
          )}

          {product.description && (
            <p style={{ marginTop: "15px" }}>
              {product.description}
            </p>
          )}

          <button
            style={styles.cartBtn}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "40px",
    background: "#fff7f3",
    minHeight: "100vh",
  },
  backBtn: {
    marginBottom: "20px",
    border: "none",
    background: "none",
    cursor: "pointer",
    fontSize: "16px",
  },
  container: {
    display: "flex",
    gap: "60px",
    background: "white",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
  },
  image: {
    width: "400px",
    height: "500px",
    objectFit: "cover",
    borderRadius: "12px",
  },
  details: {
    flex: 1,
  },
  price: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#b76e79",
  },
  discount: {
    color: "green",
    fontWeight: "bold",
  },
  cartBtn: {
    marginTop: "25px",
    padding: "12px 30px",
    background: "#b76e79",
    color: "white",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
  },
};

export default ProductDetails;