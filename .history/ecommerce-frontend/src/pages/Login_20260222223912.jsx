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
      {/* LEFT SIDE - IMAGE SECTION */}
      <div style={styles.left}>
        <div style={styles.overlay}>
          <h1 style={styles.brandTitle}>Vastré</h1>
          <p style={styles.tagline}>Elevate Your Everyday Style</p>
        </div>
      </div>

      {/* RIGHT SIDE - FORM SECTION */}
      <div style={styles.right}>
        <div style={styles.card}>
          <h2 style={styles.heading}>Welcome Back</h2>
          <p style={styles.subtext}>Login to continue shopping</p>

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

          <p style={styles.footerText}>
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

  /* LEFT SIDE */
  left: {
    flex: 1,
    backgroundImage:
      "url('https://images.unsplash.com/photo-1520975916090-3105956dac38')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  overlay: {
    background: "rgba(0, 0, 0, 0.45)",
    padding: "50px",
    borderRadius: "20px",
    backdropFilter: "blur(6px)",
    textAlign: "center",
  },

  brandTitle: {
    fontSize: "48px",
    color: "white",
    marginBottom: "10px",
    letterSpacing: "2px",
  },

  tagline: {
    color: "white",
    fontSize: "18px",
  },

  /* RIGHT SIDE */
  right: {
    flex: 1,
    background: "#fdf6f2",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    background: "rgba(255,255,255,0.85)",
    padding: "50px",
    borderRadius: "25px",
    width: "400px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
    backdropFilter: "blur(8px)",
  },

  heading: {
    marginBottom: "8px",
  },

  subtext: {
    marginBottom: "25px",
    color: "#666",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  input: {
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "14px",
    outline: "none",
  },

  button: {
    padding: "14px",
    borderRadius: "30px",
    border: "none",
    background: "#b76e79",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "15px",
    transition: "0.3s",
  },

  footerText: {
    marginTop: "20px",
    textAlign: "center",
  },

  link: {
    color: "#b76e79",
    fontWeight: "600",
    textDecoration: "none",
  },
};

export default Login;