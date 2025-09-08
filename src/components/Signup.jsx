import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const getResponsiveStyles = (screenWidth) => {
  if (screenWidth < 768) {
    // 📱 Mobile
    return {
      card: { flexDirection: "column", minHeight: "auto" },
      right: { padding: "2rem", width: "100%" },
      heading: { fontSize: "1.5rem" },
      input: { fontSize: "0.9rem", padding: "0.7rem" },
      button: { fontSize: "0.95rem", padding: "0.8rem" }
    };
  } else if (screenWidth >= 768 && screenWidth <= 1024) {
    // 📱 Tablet
    return {
      card: { flexDirection: "column", minHeight: "auto" },
      right: { padding: "2.5rem" },
      heading: { fontSize: "1.8rem" },
      input: { fontSize: "1rem", padding: "0.8rem" },
      button: { fontSize: "1rem", padding: "0.9rem" }
    };
  } else {
    // 💻 Desktop
    return {
      card: { flexDirection: "column", minHeight: "auto", maxWidth: "600px" },
      right: { padding: "3rem" },
      heading: { fontSize: "2rem" },
      input: { fontSize: "1rem", padding: "0.9rem" },
      button: { fontSize: "1rem", padding: "1rem" }
    };
  }
};

const baseStyles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    padding: "1rem",
    background:
      "linear-gradient(135deg, #1f1c2c, #928dab, #00c6ff, #ff758c, #42e695)",
    backgroundSize: "400% 400%",
    animation: "gradientBG 15s ease infinite",
    fontFamily: "Arial, sans-serif"
  },
  card: {
    display: "flex",
    width: "100%",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 0 30px rgba(0, 0, 0, 0.4)",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(10px)",
    color: "#fff"
  },
  right: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    background:
      "linear-gradient(135deg, rgba(0,198,255,0.7), rgba(0,114,255,0.7), rgba(255,117,140,0.7), rgba(66,230,149,0.7), rgba(146,141,171,0.7))",
    backgroundSize: "400% 400%",
    animation: "gradientForm 15s ease infinite",
    borderRadius: "20px"
  },
  form: { display: "flex", flexDirection: "column", gap: "1rem" },
  input: {
    borderRadius: "10px",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    color: "#fff",
    outline: "none",
    transition: "border 0.3s ease"
  },
  button: {
    background: "linear-gradient(135deg, #00c6ff, #0072ff, #ff758c, #42e695)",
    backgroundSize: "200% 200%",
    animation: "gradientBtn 6s ease infinite",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "transform 0.3s ease"
  },
  error: { color: "#ff4d4d", textAlign: "center", fontSize: "0.9rem" },
  label: { fontSize: "0.95rem", fontWeight: "bold" },
  link: { color: "#00c6ff", textDecoration: "none" },
  footerText: { marginTop: "1rem", textAlign: "center", fontSize: "0.9rem" },
};

// ✅ Animations for gradient background
const gradientStyles = `
@keyframes gradientBG {
  0% {background-position: 0% 50%;}
  50% {background-position: 100% 50%;}
  100% {background-position: 0% 50%;}
}
@keyframes gradientForm {
  0% {background-position: 0% 50%;}
  50% {background-position: 100% 50%;}
  100% {background-position: 0% 50%;}
}
@keyframes gradientBtn {
  0% {background-position: 0% 50%;}
  50% {background-position: 100% 50%;}
  100% {background-position: 0% 50%;}
}
`;

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    password: "",
    confirmPassword: "",
    city: "",
    country: "",
    role: "user",
    agency: "",
    experience: "",
    address: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const navigate = useNavigate();

  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = gradientStyles;
    document.head.appendChild(styleSheet);

    const updateWidth = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const { password, confirmPassword } = formData;
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const endpoint =
        formData.role === "broker" ? "/broker/signup" : "/signup";
      await axios.post(`http://localhost:5500${endpoint}`, formData, {
        withCredentials: true
      });
      alert(
        `${formData.role === "broker" ? "Agent" : "User"} Signup Successful`
      );
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  // 📱 Merge base styles with responsive styles
  const responsive = getResponsiveStyles(screenWidth);

  return (
    <div style={baseStyles.container}>
      <div style={{ ...baseStyles.card, ...responsive.card }}>
        <div style={{ ...baseStyles.right, ...responsive.right }}>
          <h2 style={{ ...responsive.heading }}>Create Your Account</h2>
          <form onSubmit={handleSignup} style={baseStyles.form}>
            <input
              type="text"
              name="name"
              placeholder="Full Name*"
              required
              onChange={handleChange}
              style={{ ...baseStyles.input, ...responsive.input }}
            />
            <input
              type="email"
              name="email"
              placeholder="Email*"
              required
              onChange={handleChange}
              style={{ ...baseStyles.input, ...responsive.input }}
            />
            <input
              type="text"
              name="contact"
              placeholder="Contact*"
              required
              onChange={handleChange}
              style={{ ...baseStyles.input, ...responsive.input }}
            />
            <input
              type="text"
              name="city"
              placeholder="City*"
              required
              onChange={handleChange}
              style={{ ...baseStyles.input, ...responsive.input }}
            />
            <input
              type="text"
              name="country"
              placeholder="Country*"
              required
              onChange={handleChange}
              style={{ ...baseStyles.input, ...responsive.input }}
            />
            <input
              type="password"
              name="password"
              placeholder="Password*"
              required
              onChange={handleChange}
              style={{ ...baseStyles.input, ...responsive.input }}
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password*"
              required
              onChange={handleChange}
              style={{ ...baseStyles.input, ...responsive.input }}
            />

            <label style={baseStyles.label}>Select Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              style={{ ...baseStyles.input, ...responsive.input }}
            >
  <option value="user" style={{ backgroundColor: "gray", color: "white" }}>
    User
  </option>
  <option value="broker" style={{ backgroundColor: "gray", color: "white" }}>
    Agent
  </option>
            </select>

            {formData.role === "broker" && (
              <>
                <input
                  type="text"
                  name="agency"
                  placeholder="Agency Name*"
                  required
                  onChange={handleChange}
                  style={{ ...baseStyles.input, ...responsive.input }}
                />
                <input
                  type="text"
                  name="experience"
                  placeholder="Experience*"
                  required
                  onChange={handleChange}
                  style={{ ...baseStyles.input, ...responsive.input }}
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Office Address*"
                  required
                  onChange={handleChange}
                  style={{ ...baseStyles.input, ...responsive.input }}
                />
              </>
            )}

            {error && <div style={baseStyles.error}>{error}</div>}

            <button
              type="submit"
              disabled={loading}
              style={{ ...baseStyles.button, ...responsive.button }}
            >
              {loading ? "Signing up..." : "Sign Up"}
            </button>
          </form>

          <p style={baseStyles.footerText}>
            Already have an account?{" "}
            <a href="/login" style={baseStyles.link}>
              Log in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
