import React, { useState, useEffect } from "react";

const HeroSection = () => {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  // 🔹 Update screen width on resize
  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🔹 Conditions for responsiveness
  const isMobile = screenWidth < 768;
  const isTablet = screenWidth >= 768 && screenWidth < 1024;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: "100px",
        gap: isMobile ? "2rem" : isTablet ? "3rem" : "4rem",
        padding: isMobile
          ? "30px 15px"
          : isTablet
          ? "60px 40px"
          : "80px 80px 120px 80px",
        background:
          "linear-gradient(135deg, #004d40 0%, #008274 70%, #00bfa5 100%)",
        borderRadius: "1.5rem",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
        color: "#e0f2f1",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Left Content */}
      <div style={{ maxWidth: isMobile ? "100%" : isTablet ? "500px" : "600px" }}>
        <h1
          style={{
            fontSize: isMobile ? "2rem" : isTablet ? "3rem" : "3.8rem",
            fontWeight: "900",
            marginBottom: "1rem",
            lineHeight: 1.1,
            textShadow: "2px 2px 8px rgba(0, 0, 0, 0.3)",
          }}
        >
          Discover Your Dream
          <br />
          Property Today
        </h1>

        <p
          style={{
            fontSize: isMobile ? "1rem" : "1.2rem",
            marginBottom: "2rem",
            color: "rgba(224, 242, 241, 0.85)",
            fontWeight: "500",
            lineHeight: 1.5,
            maxWidth: "480px",
            textShadow: "1px 1px 4px rgba(0,0,0,0.2)",
          }}
        >
          Whether buying, selling, or exploring, we guide you every step toward
          your perfect home.
        </p>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: isMobile ? "3rem" : "5rem",
          }}
        >
          <button
            style={{
              backgroundColor: "#fff",
              border: "none",
              color: "#00796b",
              fontWeight: "700",
              padding: isMobile ? "0.6rem 1.2rem" : "0.75rem 1.8rem",
              borderRadius: "12px",
              cursor: "pointer",
              boxShadow: "0 5px 15px rgba(0, 121, 107, 0.4)",
              transition: "all 0.3s ease",
              flex: isMobile ? "1 1 100%" : "unset",
            }}
          >
            10% OFF On All Properties
          </button>

          <button
            style={{
              backgroundColor: "#004d40",
              border: "2px solid #00bfa5",
              color: "#00bfa5",
              fontWeight: "700",
              padding: isMobile ? "0.6rem 1.2rem" : "0.75rem 1.8rem",
              borderRadius: "12px",
              cursor: "pointer",
              boxShadow: "0 5px 15px rgba(0, 191, 165, 0.5)",
              transition: "all 0.3s ease",
              flex: isMobile ? "1 1 100%" : "unset",
            }}
          >
            Explore
          </button>
        </div>

        {/* User Avatars + Reviews */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              position: "relative",
            }}
          >
            {["/OIP (1).jpeg", "/vector-users-icon.jpg", "/user-icon-7.jpg"].map(
              (img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="user"
                  style={{
                    width: isMobile ? "36px" : "42px",
                    height: isMobile ? "36px" : "42px",
                    borderRadius: "50%",
                    border: "2.5px solid #004d40",
                    objectFit: "cover",
                    position: "relative",
                    left: `-${i * 14}px`,
                    boxShadow: "0 0 6px rgba(0,0,0,0.3)",
                  }}
                />
              )
            )}
            <div
              style={{
                width: isMobile ? "36px" : "42px",
                height: isMobile ? "36px" : "42px",
                backgroundColor: "#004d40",
                borderRadius: "50%",
                marginLeft: "-14px",
                color: "#a7ffeb",
                fontWeight: "900",
                fontSize: "0.9rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 0 6px rgba(0,0,0,0.4)",
              }}
            >
              210K+
            </div>
          </div>

          <div style={{ maxWidth: isMobile ? "100%" : "350px" }}>
            <p
              style={{
                fontWeight: "700",
                fontSize: isMobile ? "1rem" : "1.2rem",
                margin: "0 0 6px 0",
              }}
            >
              People successfully got their dream homes
            </p>
            <p style={{ margin: "0 0 4px 0", fontSize: "1rem", color: "#a7ffeb" }}>
              ⭐⭐⭐⭐⭐
            </p>
            <p
              style={{
                margin: 0,
                fontWeight: "600",
                fontSize: isMobile ? "0.9rem" : "1rem",
                color: "#a7ffeb",
              }}
            >
              127k Excellent Reviews
            </p>
          </div>
        </div>
      </div>

      {/* Right Image */}
      <img
        src="https://is1-3.housingcdn.com/4f2250e8/c8072369f0f7294ed7e8d1c8efeeb76f/v0/fs/my_home_dreams-nagondanahalli-bengaluru-my_home_infra_project.jpeg"
        alt="house"
        style={{
          width: isMobile ? "100%" : isTablet ? "50%" : "45%",
          borderRadius: "1.5rem",
          objectFit: "cover",
          boxShadow: "0 15px 30px rgba(0,0,0,0.35)",
        }}
      />
    </div>
  );
};

export default HeroSection;
