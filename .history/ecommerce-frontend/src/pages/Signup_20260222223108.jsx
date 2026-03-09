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

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    signup(formData.email);
    navigate("/");
  };

  return (
    <div style={styles.container}>
      {/* Left Branding */}
      <div style={styles.left}>
        <h1 style={styles.brandTitle}>Vastré</h1>
        <p style={styles.tagline}>
          Join the Style Revolution.
        </p>
      </div>

      {/* Right Form */}
      <div style={styles.right}>
        <div style={styles.card}>
          <h2>Create Account</h2>
          <p style={{ marginBottom: "25px" }}>
            Start your fashion journey
          </p>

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

          <p style={{ marginTop: "20px" }}>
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
    width: "400px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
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

export default Signup;