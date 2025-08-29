// src/pages/Home.js
import React, { useState } from "react";

// Components
import InputForm from "../components/InputForm/InputForm";
import MapComponent from "../components/MapComponent/MapComponent";
import Header from "../components/Layout/Header";
// import Footer from "../components/Layout/Footer";

// Services
import { getLocation as fetchLocationByNumber } from "../services/locationService";

/**
 * Home Page
 * - Handles user input for phone number
 * - Fetches mock location
 * - Displays location details and Google Map
 */
export default function Home() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLookup = async (phoneNumber) => {
    setError("");
    setLocation(null);
    setLoading(true);

    try {
      const result = await fetchLocationByNumber(phoneNumber);

      if (!result) {
        setError("⚠️ No location found for this number (mock).");
      } else {
        setLocation(result);
      }
    } catch (e) {
      console.error(e);
      setError("❌ Unexpected error while fetching location.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="home-container"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #dbeafe, #f3e8ff)", // Blue + Purple gradient
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <div
        className="card"
        style={{
          maxWidth: "1200px",
          width: "100%",
          background: "#ffffff",
          borderRadius: "20px",
          boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
          padding: "2.5rem",
        }}
      >
        {/* Header */}
        <Header
          title="📍 Mobile Location Checker"
          subtitle="Enter a number to view its mock location on map"
        />

        {/* Grid Layout */}
        <div
          className="grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "2rem",
            marginTop: "2rem",
          }}
        >
          {/* Left Column */}
          <div>
            <InputForm onLookup={handleLookup} loading={loading} />

            {error && (
              <p
                className="error-message"
                style={{
                  color: "#dc2626", // Tailwind Red-600
                  marginTop: "0.8rem",
                  fontSize: "1rem",
                  fontWeight: "600",
                }}
              >
                {error}
              </p>
            )}

            {location && (
              <div
                className="location-details"
                style={{
                  marginTop: "1.5rem",
                  background: "linear-gradient(135deg, #eef2ff, #fef9c3)",
                  padding: "1.2rem",
                  borderRadius: "12px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                }}
              >
                <h3
                  style={{
                    marginBottom: "0.8rem",
                    color: "#4f46e5", // Indigo
                    fontSize: "1.3rem",
                  }}
                >
                  🌍 Location Details
                </h3>
                <p>
                  <strong>🏙️ City:</strong> {location.city}
                </p>
                <p>
                  <strong>🌐 Country:</strong> {location.country}
                </p>
                <p>
                  <strong>📌 Coordinates:</strong> {location.lat}, {location.lng}
                </p>
                <p style={{ fontSize: "0.9rem", color: "#555" }}>
                  <strong>ℹ️ Source:</strong> Mock data
                  (services/mockLocations.json)
                </p>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div>
            <div
              className="map-wrapper"
              style={{
                border: "2px solid #e0e7ff",
                borderRadius: "14px",
                overflow: "hidden",
                minHeight: "380px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
              }}
            >
              <MapComponent location={location} />
            </div>
          </div>
        </div>

        {/* Footer */}
        {/* <div
          className="footer"
          style={{ marginTop: "2rem", textAlign: "center", color: "#6b7280" }}
        >
          <Footer />
        </div> */}
      </div>

      {/* Responsive CSS */}
      <style>{`
        @media (min-width: 768px) {
          .grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .home-container h3 {
          font-size: 1.2rem;
        }

        .location-details p {
          margin: 0.4rem 0;
        }
      `}</style>
    </div>
  );
}
