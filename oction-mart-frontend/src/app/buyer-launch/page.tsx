"use client";

import React, { useState } from "react";
import Link from 'next/link';

export default function BuyerLaunch() {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#f5f6fa", fontFamily: 'sans-serif', margin: 0, padding: 0 }}>
      {/* Header Area with BG image */}
      <header style={{
        width: "100%",
        minHeight: 580,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "stretch",
        background: `url('/products/III.png') center/cover no-repeat`,
        boxSizing: "border-box",
      }}>
        {/* Overlay for better text contrast */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(255,255,255,0.55)",
          zIndex: 0,
        }} />
        {/* Navbar */}
        <nav style={{
          backgroundColor: 'rgba(26, 26, 46, 0.4)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          color: '#d1d5db',
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1.2rem 2.5rem 0.5rem 2.5rem",
          //padding: '1rem',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
          //width: "100%",
          //display: "flex",
          //alignItems: "center",
          //justifyContent: "space-between",
          //padding: "1.2rem 2.5rem 0.5rem 2.5rem",
          //position: "relative",
          //zIndex: 2,
          //background: "transparent",
        }}>
          {/* Left: Logo text */}
          <div style={{ fontWeight: 700, fontSize: 22, letterSpacing: 1, color: "white" }}>Oction Mart</div>
          {/* Center: Nav links */}
          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            <div style={{ position: "relative" }}>
              <button style={navBtnStyle} title="Notifications">
                Notifications
                <span style={{
                  position: "absolute",
                  top: -8,
                  right: -16,
                  background: "#e53935",
                  color: "white",
                  borderRadius: "50%",
                  fontSize: 13,
                  fontWeight: 700,
                  width: 20,
                  height: 20,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
                  border: "2px solid #fff",
                }}>1</span>
              </button>
            </div>
            <button style={navBtnStyle} title="How it Works">How it Works</button>
            <button style={navBtnStyle} title="Watchlist">Watchlist</button>
          </div>
          {/* Right: Dashboard button and profile icon */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <button style={dashboardBtnStyle}>Dashboard</button>
            <div style={{ position: "relative" }}>
              <button
                style={{ ...iconBtnStyle, padding: 0, borderRadius: "50%", width: 38, height: 38, overflow: "hidden", background: "#eee" }}
                onClick={() => setProfileOpen((v) => !v)}
                title="Profile"
              >
                <span style={{ fontSize: 22, display: "inline-block", width: 38, height: 38, borderRadius: "50%", lineHeight: "38px", textAlign: "center", color: "#222" }}>👤</span>
              </button>
              {profileOpen && (
                <div style={{
                  position: "absolute",
                  right: 0,
                  top: 45,
                  background: "#fff",
                  color: "#222",
                  borderRadius: 8,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                  minWidth: 140,
                  zIndex: 100,
                  overflow: "hidden",
                }}>
                  <button style={dropdownBtnStyle} onClick={() => setProfileOpen(false)}>View Profile</button>
                  <div style={{ height: 1, background: "#eee", margin: "0.5rem 0" }} />
                  <Link href="/" style={dropdownBtnStyle} onClick={() => setProfileOpen(false)}>Logout</Link>
                  <div style={{ height: 1, background: "#eee", margin: "0.5rem", position: "center" }} />
                </div>
              )}
            </div>
          </div>
        </nav>
        {/* Hero Content Centered */}
        <div style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          flex: 1,
          minHeight: 260,
          marginTop: 18,
        }}>
          <img src="/products/product1.jpg" alt="logo" style={{ width: 120, height: 120, borderRadius: 16, marginBottom: 12, background: "#fff", objectFit: "cover" }} />
          <h1 style={{ fontSize: 48, fontWeight: 700, color: "black ", margin: 0, letterSpacing: 1, textShadow: "0 2px 8px #fff8" }}>Oction Mart</h1>
          <div style={{ color: "black", fontSize: 22, margin: "10px 0 24px 0", fontWeight: 500, textShadow: "0 2px 8px #fff8" }}>Where Shopping Becomes a Winning Game</div>
          <button style={startBiddingBtnStyle}>Start Bidding</button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ background: "#181818", color: "#fff", padding: 0, margin: 0, minHeight: 900 }}>
        {/* Recently Viewed */}
        <section style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 1rem 0 1rem" }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 24 }}>Recently Viewed</h2>
          {/* Card 1 */}
          <div style={{ display: "flex", background: "#232323", borderRadius: 16, overflow: "hidden", marginBottom: 24 }}>
            <img src="/products/product2.jpg" alt="car" style={{ width: 220, height: 140, objectFit: "cover" }} />
            <div style={{ flex: 1, padding: 20, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>DQ's Porsche 911</div>
              <div style={{ color: "#bbb", fontSize: 14, marginBottom: 10 }}>Model 911 Sport. Dr. Qijian! Samman used Porsche 911 2020, 2000cc.</div>
              <button style={bidNowBtnStyle}>Bid Now</button>
              <span style={{ color: "#ffe066", fontWeight: 600, fontSize: 15, marginTop: 8 }}>2d 2h 23m 2s</span>
            </div>
          </div>
          {/* Card 2 */}
          <div style={{ display: "flex", background: "#232323", borderRadius: 16, overflow: "hidden", marginBottom: 24 }}>
            <div style={{ flex: 1, padding: 20, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>Rolex Gmt-Master</div>
              <div style={{ color: "#bbb", fontSize: 14, marginBottom: 10 }}>The Oyster Perpetual GMT-Master II in 18 ct Everose gold with a black dial and an Oyster bracelet.</div>
              <button style={bidNowBtnStyle}>Bid Now</button>
              <span style={{ color: "#ffe066", fontWeight: 600, fontSize: 15, marginTop: 8 }}>2d 2h 23m 2s</span>
            </div>
            <img src="/products/product3.webp" alt="fruit" style={{ width: 220, height: 140, objectFit: "cover" }} />
          </div>
        </section>

        {/* Section heading with two cards */}
        <section style={{ maxWidth: 900, margin: "0 auto", padding: "1rem 1rem 0 1rem" }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 24 }}>Section heading</h2>
          <div style={{ display: "flex", gap: 24, marginBottom: 32 }}>
            <div style={{ flex: 2, background: "#232323", borderRadius: 16, overflow: "hidden", padding: 0 }}>
              <img src="/products/III.png" alt="fruit" style={{ width: "100%", height: 220, objectFit: "cover" }} />
              <div style={{ padding: 18 }}>
                <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>Featured product</div>
                <div style={{ color: "#bbb", fontSize: 14, marginBottom: 10 }}>Description of featured product</div>
                <div style={{ color: "#fff", fontWeight: 600 }}>$10.00</div>
              </div>
            </div>
            <div style={{ flex: 1, background: "#232323", borderRadius: 16, overflow: "hidden", padding: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <img src="/products/wallp.jpg" alt="fruit" style={{ width: "100%", height: 100, objectFit: "cover" }} />
              <div style={{ padding: 18 }}>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Product</div>
                <div style={{ color: "#bbb", fontSize: 13, marginBottom: 10 }}>Description of this product</div>
                <div style={{ color: "#fff", fontWeight: 600 }}>$10.00</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section heading with three columns */}
        <section style={{ maxWidth: 900, margin: "0 auto", padding: "1rem 1rem 2rem 1rem" }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 24 }}>Section heading</h2>
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Subheading</div>
              <div style={{ color: "#bbb", fontSize: 14, marginBottom: 10 }}>Add some text here to help your visitors to buy. Add main features, value propositions, anecdotes, or even a very short story.</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Subheading</div>
              <div style={{ color: "#bbb", fontSize: 14, marginBottom: 10 }}>Add some text here to help your visitors to buy. Add main features, value propositions, anecdotes, or even a very short story.</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>Subheading</div>
              <div style={{ color: "#bbb", fontSize: 14, marginBottom: 10 }}>Add some text here to help your visitors to buy. Add main features, value propositions, anecdotes, or even a very short story.</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

const navBtnStyle = {
  background: "none",
  border: "none",
  color: "white",
  fontSize: 16,
  cursor: "pointer",
  padding: "0.5rem 0.75rem",
  borderRadius: 6,
  transition: "background 0.2s",
  outline: "none",
};

const contactBtnStyle = {
  background: "#222",
  color: "#fff",
  border: "none",
  fontSize: 16,
  fontWeight: 600,
  borderRadius: 6,
  padding: "0.5rem 1.1rem",
  cursor: "pointer",
  marginLeft: 8,
};

const iconBtnStyle = {
  background: "none",
  border: "none",
  color: "inherit",
  fontSize: 22,
  cursor: "pointer",
  padding: 8,
  borderRadius: 6,
  transition: "background 0.2s",
  outline: "none",
};

const dropdownBtnStyle = {
  width: "100%",
  background: "transparent",
  border: "none",
  color: "#1976d2",
  fontSize: 16,
  transition: 'color 0.3s',
  padding: "0.75rem 1rem",
  textAlign: "center" ,
  cursor: "pointer",
  outline: "none",
  textDecoration: "none",
  fontWeight: 500,
}; 

const startBiddingBtnStyle = {
  background: "#222",
  color: "#fff",
  border: "none",
  fontSize: 18,
  fontWeight: 600,
  borderRadius: 8,
  padding: "0.7rem 2.2rem",
  cursor: "pointer",
  marginTop: 8,
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
};

const bidNowBtnStyle = {
  background: "#fff",
  color: "#222",
  border: "none",
  fontSize: 15,
  fontWeight: 600,
  borderRadius: 6,
  padding: "0.4rem 1.2rem",
  cursor: "pointer",
  marginTop: 4,
};

const dashboardBtnStyle = {
  background: "#8A2BE2",
  color: "#fff",
  border: "none",
  fontSize: 16,
  fontWeight: 600,
  borderRadius: 6,
  padding: "0.5rem 1.5rem",
  cursor: "pointer",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
};
