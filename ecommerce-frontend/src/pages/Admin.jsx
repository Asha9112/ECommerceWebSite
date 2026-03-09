import { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

function Admin() {
  const [view, setView] = useState("add");
  const [editingId, setEditingId] = useState(null);

  const [product, setProduct] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
    description: "",
    image: "",
    trending: false,
  });

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 6;

  // 🔥 Fetch products from Firestore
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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct({
      ...product,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setProduct({
      name: "",
      price: "",
      stock: "",
      category: "",
      description: "",
      image: "",
      trending: false,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formattedProduct = {
      ...product,
      price: Number(product.price),
      stock: Number(product.stock),
      createdAt: new Date(),
    };

    if (editingId) {
      await updateDoc(doc(db, "products", editingId), formattedProduct);
    } else {
      await addDoc(collection(db, "products"), formattedProduct);
    }

    resetForm();
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await deleteDoc(doc(db, "products", id));
    fetchProducts();
  };

  const editProduct = (p) => {
    setEditingId(p.id);
    setProduct(p);
    setView("add");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 🔍 Search + Filter
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (filterCategory ? p.category === filterCategory : true)
  );

  // 📄 Pagination
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirst,
    indexOfLast
  );
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <div style={styles.page}>
      {/* Toggle */}
      <div style={styles.topButtons}>
        <button
          style={view === "add" ? styles.activeBtn : styles.switchBtn}
          onClick={() => setView("add")}
        >
          Add Product
        </button>
        <button
          style={view === "products" ? styles.activeBtn : styles.switchBtn}
          onClick={() => setView("products")}
        >
          All Products
        </button>
      </div>

      {/* Add Product */}
      {view === "add" && (
        <div style={styles.card}>
          <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>

          <form onSubmit={handleSubmit} style={styles.form}>
            <input name="name" placeholder="Product Name" value={product.name} onChange={handleChange} required />
            <input name="price" placeholder="Price" value={product.price} onChange={handleChange} required />
            <input name="stock" placeholder="Stock" value={product.stock} onChange={handleChange} />

            {/* Category Dropdown */}
            <select name="category" value={product.category} onChange={handleChange} required>
              <option value="">Select Category</option>
              <option value="Women">Women</option>
              <option value="Men">Men</option>
              <option value="Kids">Kids</option>
              <option value="Ethnic">Ethnic</option>
              <option value="Western">Western</option>
              <option value="Accessories">Accessories</option>
            </select>

            <textarea name="description" placeholder="Description" value={product.description} onChange={handleChange} />
            <input name="image" placeholder="Image URL" value={product.image} onChange={handleChange} required />

            {/* Trending Checkbox */}
            <label>
              <input
                type="checkbox"
                name="trending"
                checked={product.trending}
                onChange={handleChange}
              />
              Mark as Trending
            </label>

            <button type="submit">
              {editingId ? "Update Product" : "Add Product"}
            </button>
          </form>
        </div>
      )}

      {/* Product List */}
      {view === "products" && (
        <>
          <div style={styles.filterRow}>
            <input
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {[...new Set(products.map((p) => p.category))].map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div style={styles.grid}>
            {currentProducts.map((p) => (
              <div key={p.id} style={styles.productCard}>
                <img src={p.image} alt={p.name} style={styles.image} />
                <h4>{p.name}</h4>
                <p>₹{p.price}</p>
                <p>{p.category}</p>
                {p.trending && <span style={{ color: "green" }}>Trending</span>}

                <div style={styles.actionRow}>
                  <button onClick={() => editProduct(p)}>Edit</button>
                  <button onClick={() => deleteProduct(p.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div style={styles.pagination}>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  page: { padding: "40px", background: "#f4f6f9", minHeight: "100vh" },
  topButtons: { display: "flex", justifyContent: "center", gap: "15px", marginBottom: "25px" },
  switchBtn: { padding: "8px 16px", cursor: "pointer" },
  activeBtn: { padding: "8px 16px", background: "black", color: "white" },
  card: { maxWidth: "650px", margin: "0 auto", background: "white", padding: "30px", borderRadius: "14px" },
  form: { display: "flex", flexDirection: "column", gap: "12px" },
  grid: { marginTop: "20px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px" },
  productCard: { background: "white", padding: "15px", borderRadius: "10px", textAlign: "center" },
  image: { width: "100%", height: "150px", objectFit: "cover", borderRadius: "6px" },
  actionRow: { display: "flex", justifyContent: "space-between", marginTop: "10px" },
  filterRow: { display: "flex", justifyContent: "center", gap: "15px", marginBottom: "20px" },
  pagination: { marginTop: "20px", textAlign: "center" },
};

export default Admin;