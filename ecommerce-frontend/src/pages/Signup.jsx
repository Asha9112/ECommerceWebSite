import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Signup() {
  const [formData, setFormData] = useState({
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    signup(formData.email);
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <div style={styles.left}>
        <div style={styles.overlay}>
          <h1 style={styles.brandTitle}>Vastré</h1>
          <p style={styles.tagline}>Join the Style Revolution</p>
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.card}>
          <h2>Create Account</h2>
          <p style={styles.subtext}>Start your fashion journey</p>

          <form onSubmit={handleSignup} style={styles.form}>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="tel"
              name="mobile"
              placeholder="Mobile number"
              value={formData.mobile}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <button type="submit" style={styles.button}>
              Sign Up
            </button>
          </form>

          <p style={styles.footerText}>
            Already have an account?{" "}
            <Link to="/login" style={styles.link}>
              Login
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
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
  },

  left: {
    flex: 1,
    backgroundImage:
      "url('https://images.unsplash.com/photo-1483985988355-763728e1935b')",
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
    color: "white",
  },

  brandTitle: {
    fontSize: "48px",
    marginBottom: "10px",
  },

  tagline: {
    fontSize: "18px",
  },

  right: {
    flex: 1,
    background: "#fdf6f2",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    background: "rgba(255,255,255,0.9)",
    padding: "50px",
    borderRadius: "25px",
    width: "90%",
    maxWidth: "400px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
  },

  subtext: {
    marginBottom: "25px",
    color: "#666",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #ddd",
  },

  button: {
    padding: "14px",
    borderRadius: "30px",
    border: "none",
    background: "#b76e79",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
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

export default Signup;