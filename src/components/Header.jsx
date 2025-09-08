import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [hovered, setHovered] = useState("");
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setDropdownOpen(false);
    navigate("/");
  };

  const isLoggedIn = !!user;
  const isBroker = user?.role === "broker";

  const styles = {
    header: {
      background:
        "linear-gradient(135deg, #3a1c71 0%, #d76d77 50%, #ffaf7b 100%)",
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      width: "100%",
      zIndex: 1000,
      padding: "0.6rem 1rem",
      boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      userSelect: "none",
    },
    headerContainer: {
      maxWidth: "1200px",
      margin: "0 auto",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
    },
    leftNav: {
      display: "flex",
      gap: "1.2rem",
      alignItems: "center",
    },
    centerLogo: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      cursor: "pointer",
      color: "white",
      textShadow: "0 0 5px rgba(0,0,0,0.4)",
      gap: "0.5rem",
    },
    logoImg: { height: "45px" },
    logoText: {
      fontSize: "1.4rem",
      fontWeight: "900",
      letterSpacing: "0.05em",
      textTransform: "uppercase",
      fontFamily: "'Poppins', sans-serif",
    },
    rightGroup: {
      display: "flex",
      justifyContent: "flex-end",
      alignItems: "center",
      gap: "0.8rem",
    },
    navLink: {
      color: "rgba(255, 255, 255, 0.9)",
      fontSize: "0.95rem",
      textDecoration: "none",
      fontWeight: "600",
      transition: "all 0.3s ease",
    },
    navLinkHovered: {
      color: "#ffebcd",
      borderBottom: "2px solid #ffebcd",
    },
    button: {
      backgroundColor: "rgba(255, 255, 255, 0.2)",
      color: "white",
      padding: "0.5rem 1rem",
      borderRadius: "25px",
      cursor: "pointer",
      border: "none",
      fontSize: "0.9rem",
      fontWeight: "600",
      transition: "all 0.3s ease",
    },
    hamburger: {
      display: "none",
      fontSize: "1.8rem",
      color: "white",
      cursor: "pointer",
      background: "transparent",
      border: "none",
    },
    mobileMenu: {
      position: "absolute",
      top: "100%",
      left: 0,
      width: "100%",
      background: "rgba(0,0,0,0.9)",
      display: "flex",
      flexDirection: "column",
      padding: "1rem",
      gap: "1rem",
    },
  };

  return (
    <>
      <style>
        {`
          @media (max-width: 768px) {
            .desktop-nav {
              display: none !important;
            }
            .right-group {
              display: none !important;
            }
            .hamburger {
              display: block !important;
            }
          }
        `}
      </style>

      <header style={styles.header}>
        <div style={styles.headerContainer} className="header-container">
          {/* Left Nav */}
          <nav style={styles.leftNav} className="desktop-nav">
            {["Home", "Listing", "Contact", "Lead"].map((item, idx) => {
              const path =
                item === "Home"
                  ? "/"
                  : `/${item.toLowerCase().replace(/\s/g, "-")}`;
              return (
                <Link
                  key={idx}
                  to={path}
                  style={
                    hovered === item ? styles.navLinkHovered : styles.navLink
                  }
                  onMouseEnter={() => setHovered(item)}
                  onMouseLeave={() => setHovered("")}
                >
                  {item}
                </Link>
              );
            })}
          </nav>

          {/* Center Logo */}
          <div style={styles.centerLogo} onClick={() => navigate("/")}>
            <img src="/home.png" alt="Logo" style={styles.logoImg} />
            <span style={styles.logoText}>My Dream Home</span>
          </div>

          {/* Right Side */}
          <div style={styles.rightGroup} className="right-group">
            {!isLoggedIn || isBroker ? (
              <>
                <Link to="/admin">
                  <button style={styles.button}>Admin Login</button>
                </Link>
                <Link to="/login">
                  <button style={styles.button}>Log In</button>
                </Link>
              </>
            ) : (
              <div ref={dropdownRef} style={{ position: "relative" }}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  style={styles.button}
                >
                  {user.name} ▼
                </button>
                {dropdownOpen && (
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      background: "white",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                      padding: "0.5rem",
                      zIndex: 1000,
                    }}
                  >
                    {[
                      { label: "Profile", path: "/profile" },
                      { label: "Favourites", path: "/favourites" },
                      { label: "Bookings", path: "/bookings" },
                      { label: "My Testimonials", path: "/my-testimonial" },
                      {
                        label: "Post Testimonials",
                        path: "/post-testimonial",
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        style={{ padding: "0.5rem", cursor: "pointer" }}
                        onClick={() => {
                          setDropdownOpen(false);
                          navigate(item.path);
                        }}
                      >
                        {item.label}
                      </div>
                    ))}
                    <div
                      style={{
                        padding: "0.5rem",
                        cursor: "pointer",
                        color: "red",
                      }}
                      onClick={handleLogout}
                    >
                      Logout
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Hamburger for mobile */}
          <button
            className="hamburger"
            style={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={styles.mobileMenu}>
            {["Home", "Listing", "Contact", "Lead"].map((item, idx) => {
              const path =
                item === "Home"
                  ? "/"
                  : `/${item.toLowerCase().replace(/\s/g, "-")}`;
              return (
                <Link
                  key={idx}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    color: "white",
                    textDecoration: "none",
                    fontSize: "1rem",
                  }}
                >
                  {item}
                </Link>
              );
            })}
            {!isLoggedIn || isBroker ? (
              <>
                <Link to="/admin" onClick={() => setMenuOpen(false)}>
                  <button style={styles.button}>Admin Login</button>
                </Link>
                <Link to="/login" onClick={() => setMenuOpen(false)}>
                  <button style={styles.button}>Log In</button>
                </Link>
              </>
            ) : (
              <button
                onClick={() => {
                  setMenuOpen(false);
                  handleLogout();
                }}
                style={styles.button}
              >
                Logout
              </button>
            )}
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
