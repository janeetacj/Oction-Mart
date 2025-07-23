"use client";

import React from 'react';

const SellPage = () => (
  <main style={{
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f7eaea 0%, #e0caca 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3rem 1rem',
  }}>
    <div style={{
      width: '100%',
      maxWidth: '700px',
      background: 'white',
      borderRadius: '1.25rem',
      boxShadow: '0 8px 32px rgba(138,43,226,0.10)',
      padding: '2.5rem 2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '2rem',
    }}>
      <div style={{ width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
          <span style={{ display: 'inline-block', width: '8px', height: '40px', background: 'linear-gradient(to bottom, #8A2BE2, #e0caca)', borderRadius: '8px', marginRight: '1rem' }}></span>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#1a1a2e', margin: 0 }}>Sell with Oction Mart</h1>
        </div>
        <h2 style={{ fontSize: '1.15rem', color: '#555', marginBottom: '2rem', fontWeight: 500 }}>Reach more buyers and maximize your auction success</h2>
        <section style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: '#8A2BE2', fontWeight: 700, marginBottom: '0.5rem' }}>How Selling Works</h3>
          <p style={{ color: '#444', marginBottom: '0.5rem' }}>Oction Mart offers two secure, transparent ways to sell your items:</p>
          <ol style={{ color: '#444', marginLeft: '1.5rem', marginBottom: '1rem' }}>
            <li style={{ marginBottom: '0.5rem' }}><b>Via Licensed Auctioneers:</b> Submit your product details to a licensed Oction Mart auctioneer. They will review, verify, and list your item for auction, handling all the details for you.</li>
            <li><b>Direct Listing (Seller License):</b> Want more control? Purchase a Seller Listing License to list and manage your own auctions directly on the platform.</li>
          </ol>
        </section>
        <section style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: '#8A2BE2', fontWeight: 700, marginBottom: '0.5rem' }}>Get Your Seller License</h3>
          <p style={{ color: '#444', marginBottom: '0.5rem' }}>To become a licensed seller and list your own products, simply:</p>
          <ul style={{ color: '#444', marginLeft: '1.5rem', marginBottom: '0.5rem' }}>
            <li>Apply for a Seller Listing License through your Oction Mart account</li>
            <li>Pay the one-time licensing fee</li>
            <li>Access your dedicated seller dashboard to upload, manage, and track your auctions</li>
          </ul>
          <p style={{ color: '#444' }}>Licensed sellers enjoy full control over their listings, real-time bid tracking, and direct communication with buyers.</p>
        </section>
        <section style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: '#8A2BE2', fontWeight: 700, marginBottom: '0.5rem' }}>Why Sell with Us?</h3>
          <ul style={{ color: '#444', marginLeft: '1.5rem' }}>
            <li>Access a large, engaged audience of verified buyers</li>
            <li>Benefit from a transparent, fair auction process</li>
            <li>Secure payments and streamlined post-auction logistics</li>
            <li>Comprehensive support for both new and experienced sellers</li>
          </ul>
        </section>
      </div>
      <div style={{ width: '100%', textAlign: 'center' }}>
        <a href="/register?role=seller" style={{
          display: 'inline-block',
          background: 'linear-gradient(90deg, #8A2BE2 60%, #e0caca 100%)',
          color: 'white',
          fontWeight: 700,
          fontSize: '1.1rem',
          padding: '1rem 2.5rem',
          borderRadius: '0.5rem',
          boxShadow: '0 4px 16px rgba(138,43,226,0.10)',
          textDecoration: 'none',
          transition: 'background 0.2s, transform 0.2s',
        }}>Get Started as a Seller</a>
      </div>
    </div>
  </main>
);

export default SellPage; 