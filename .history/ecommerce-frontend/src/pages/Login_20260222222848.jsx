import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    login(email);
    navigate("/");
  };

  return (
    <div style={styles.container}>
      {/* Left Branding */}
      <div style={styles.left}>
        <h1 style={styles.brandTitle}>Vastré</h1>
        <p style={styles.tagline}>
          Elevate Your Everyday Style.
        </p>
      </div>

      {/* Right Form */}
      <div style={styles.right}>
        <div style={styles.card}>
          <h2>Welcome Back</h2>
          <p style={{ marginBottom: "25px" }}>
            Login to continue shopping
          </p>

          <form onSubmit={handleLogin} style={styles.form}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
            />

            <button type="submit" style={styles.button}>
              Login
            </button>
          </form>

          <p style={{ marginTop: "20px" }}>
            Don’t have an account?{" "}
            <Link to="/signup" style={styles.link}>
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Poppins, sans-serif",
  },
  left: {
    flex: 1,
    background: "linear-gradient(135deg, #f7d9e3, #fbe4e6)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  brandTitle: {
    fontSize: "48px",
    color: "#b76e79",
  },
  tagline: {
    marginTop: "10px",
    fontSize: "18px",
  },
  right: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#fff7f3",
  },
  card: {
    background: "white",
    padding: "50px",
    borderRadius: "20px",
    width: "380px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
  },
  button: {
    padding: "12px",
    borderRadius: "30px",
    border: "none",
    background: "#b76e79",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
  },
  link: {
    color: "#b76e79",
    fontWeight: "600",
    textDecoration: "none",
  },
};

export default Login;