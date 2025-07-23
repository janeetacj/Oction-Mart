"use client";

import React from 'react';

const AboutPage = () => (
  <main style={{
    minHeight: '100vh',
    width: '100vw',
    background: 'linear-gradient(135deg, #181a2a 0%, #23243a 100%)',
    color: '#f3f4f6',
    padding: '0',
    margin: '0',
    fontFamily: 'Inter, Arial, sans-serif',
  }}>
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '4rem 2rem 3rem 2rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '2.5rem',
    }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', marginBottom: '1rem', letterSpacing: '0.01em' }}>
        Oction Mart: Your Premier Licensed Live Auction Management System
      </h1>
      <p style={{ fontSize: '1.15rem', color: '#e0e0e0', lineHeight: 1.8 }}>
        Oction Mart is an innovative and highly structured digital platform designed to facilitate live, competitive bidding for various items. It distinguishes itself through a unique licensing model that governs how products are listed and who can conduct auctions. The platform ensures a transparent, efficient, and engaging experience for its four primary user roles: <b>Admins, Buyers, Licensed Sellers, and Licensed Auctioneers</b>.
      </p>
      <section>
        <h2 style={{ fontSize: '1.4rem', color: '#8A2BE2', fontWeight: 700, marginBottom: '1rem' }}>Core Principles &amp; Foundational Characteristics</h2>
        <ul style={{ marginLeft: '2rem', color: '#d1d5db', fontSize: '1.08rem', lineHeight: 1.7 }}>
          <li><b>Structured Access:</b> A clear system of roles and licensing dictates user privileges and capabilities.</li>
          <li><b>Transparency &amp; Fairness:</b> The platform is built to ensure a clear and equitable bidding process for all participants.</li>
          <li><b>Efficiency:</b> Streamlined processes for bidding, listing, and managing auctions.</li>
          <li><b>Seamless Transactions:</b> A focus on smooth and secure payment and item transfer procedures post-auction.</li>
          <li><b>Robust Account Management:</b> Comprehensive tools for user registration, login, and profile maintenance.</li>
          <li><b>Controlled Product Listing:</b> A unique system ensuring that only verified products from authorized sources enter the auction pipeline.</li>
          <li><b>Competitive Environment:</b> Designed to foster dynamic bidding and active user engagement.</li>
        </ul>
      </section>
      <section>
        <h2 style={{ fontSize: '1.4rem', color: '#8A2BE2', fontWeight: 700, marginBottom: '1rem' }}>Navigational Flow &amp; User Experience</h2>
        <ul style={{ marginLeft: '2rem', color: '#d1d5db', fontSize: '1.08rem', lineHeight: 1.7 }}>
          <li><b>Home Page:</b> The central gateway to Oction Mart. It provides an overview of the platform and key entry points.</li>
          <li><b>Unified Registration/Login:</b> Prominently located at the top of the Home page, a single button serves as the entry point for both new user registration and existing user login.</li>
          <li><b>Role Selection:</b> During the registration or login process, users are prompted to explicitly select their intended role: 'as a buyer', 'as a seller', or 'as an auctioneer'.</li>
          <li><b>Role-Specific Launching Pages:</b> Upon successful login, users are not directed to a generic dashboard. Instead, they are taken to a distinct, personalized "launching page" or dashboard meticulously tailored to their specific role, offering immediate access to their most relevant functionalities and information.</li>
          <li><b>Explore Page:</b> Accessible via a button on the Home page, this is the hub for discovering auctions. Users can browse all available items and utilize robust filtering options to view: Past Auctions, Upcoming Auctions, Live Auctions.</li>
        </ul>
      </section>
      <section>
        <h2 style={{ fontSize: '1.4rem', color: '#8A2BE2', fontWeight: 700, marginBottom: '1rem' }}>Unique Licensing Model</h2>
        <p style={{ color: '#d1d5db', fontSize: '1.08rem', lineHeight: 1.7 }}><b>Auctioneer Licensing:</b> Individuals wishing to operate as auctioneers on Oction Mart must obtain a license. This involves paying a specified amount and completing a comprehensive "Oction Mart auctioneer form." Only licensed auctioneers are authorized to formally list products on the platform and conduct auctions.</p>
        <p style={{ color: '#d1d5db', fontSize: '1.08rem', lineHeight: 1.7 }}><b>Seller Product Listing Pathways:</b></p>
        <ul style={{ marginLeft: '2rem', color: '#d1d5db', fontSize: '1.08rem', lineHeight: 1.7 }}>
          <li><b>Via Licensed Auctioneers (Standard Path):</b> Sellers cannot directly list their products onto the platform. Instead, they must prepare their product details and submit them to a licensed Oction Mart auctioneer, who then takes responsibility for listing the item.</li>
          <li><b>Direct Listing (Licensed Seller Path):</b> Sellers who wish to bypass the auctioneer intermediary and list products themselves can purchase a specific "seller listing license" by paying a certain amount to Oction Mart. This license grants them direct access to the product listing features.</li>
        </ul>
      </section>
      <section>
        <h2 style={{ fontSize: '1.4rem', color: '#8A2BE2', fontWeight: 700, marginBottom: '1rem' }}>Comprehensive Features by User Role</h2>
        <div style={{ marginLeft: '2rem', marginBottom: '1.5rem' }}>
          <b>1. Admin Features:</b>
          <ul style={{ marginLeft: '1.5rem', color: '#d1d5db', fontSize: '1.08rem', lineHeight: 1.7 }}>
            <li>User Management: Full control over all user accounts (registration, roles, status) across all user types, including managing and tracking both Seller Listing Licenses and Auctioneer Licenses.</li>
            <li>Product Approval: Oversees the product listing pipeline, potentially approving product details submitted by licensed auctioneers or verifying product information from directly licensed sellers.</li>
            <li>Reports Generation: Creates detailed analytical reports on platform performance, user activities, auction outcomes, and financial transactions.</li>
            <li>Auction Monitoring: Provides a bird's-eye view and real-time oversight of all live auctions to ensure smooth operation.</li>
            <li>System Settings: Manages and configures platform-wide rules, policies, fees, and technical parameters.</li>
            <li>Item Assignment: Assigns items to specific auctioneers or categories for management and auction.</li>
            <li>Transaction Validation: Ensures the integrity and successful completion of all auction transactions and payments.</li>
            <li>Activity Logs: Maintains detailed records of all user actions and system events for auditing and troubleshooting.</li>
          </ul>
        </div>
        <div style={{ marginLeft: '2rem', marginBottom: '1.5rem' }}>
          <b>2. Buyer Features:</b>
          <ul style={{ marginLeft: '1.5rem', color: '#d1d5db', fontSize: '1.08rem', lineHeight: 1.7 }}>
            <li>Browse &amp; Discover Auctions: Navigate and search through a wide variety of items listed for auction.</li>
            <li>Place Bids: Submit offers on desired items within the auction's active period.</li>
            <li>Track Bid History: Access a personal record of all past bids placed, auction outcomes, and purchased items.</li>
            <li>Personal Watchlist: Add items of interest to a dedicated watchlist. This feature provides live updates on the auction's progress, including the current highest bids, and sends notifications for watched items (e.g., when the item is about to close, or if the user is outbid).</li>
            <li>Bid Notifications: Receive automated alerts for critical auction events relevant to their bids (e.g., being outbid, auction ending soon, winning an item).</li>
            <li>Account Management: Manage personal profile details, shipping addresses, and payment methods.</li>
            <li>Advanced Auction Filters: Utilize robust filtering options (e.g., by category, price range, remaining time, auction status) to refine their search for specific auctions.</li>
            <li>Item Insights: Access detailed descriptions, high-resolution images, and relevant information about individual auction items.</li>
            <li>Auto-Bidding: Set a maximum bid limit, allowing the system to automatically place incremental bids on their behalf up to that ceiling.</li>
          </ul>
        </div>
        <div style={{ marginLeft: '2rem', marginBottom: '1.5rem' }}>
          <b>3. Seller Features:</b>
          <ul style={{ marginLeft: '1.5rem', color: '#d1d5db', fontSize: '1.08rem', lineHeight: 1.7 }}>
            <li>Product Submission (Standard Path): Prepare and securely send comprehensive product details (descriptions, images, specifications) to licensed Oction Mart auctioneers for official listing on the platform.</li>
            <li>Direct Listing (Licensed Path): For sellers who have purchased a Seller Listing License, they gain direct access to a dedicated interface for: Product Upload, Manage Listings, Monitor Bids, Set Auction Parameters, Seller Notifications, Bid Tracking, Payment Confirmation.</li>
          </ul>
        </div>
        <div style={{ marginLeft: '2rem', marginBottom: '1.5rem' }}>
          <b>4. Auctioneer Features:</b>
          <ul style={{ marginLeft: '1.5rem', color: '#d1d5db', fontSize: '1.08rem', lineHeight: 1.7 }}>
            <li>Licensing &amp; Authorization: Must first successfully apply for and obtain an "Oction Mart auctioneer license" (via payment and form submission) to gain full operational capabilities.</li>
            <li>Product Listing (Primary Role): As licensed gatekeepers, auctioneers are primarily responsible for formally listing products onto the 'Oction Mart' platform, whether these details were submitted by standard sellers or originated from their own clients.</li>
            <li>Listing Verification: A critical step where auctioneers meticulously review and confirm the authenticity, completeness, and readiness of items before they go live for auction.</li>
            <li>Monitor Live Auctions: Oversee ongoing auctions in real-time to ensure smooth operation, fair play, and adherence to rules.</li>
            <li>Close Auctions: Officially conclude auctions, declare winning bidders, and finalize outcomes.</li>
            <li>Manage Schedules: Create, modify, and oversee the timing and sequence of upcoming auction events.</li>
            <li>Resolve Conflicts: Address any disputes, technical issues, or irregularities that may arise during an auction.</li>
            <li>Auction Scheduling: Plan and set up precise start and end times for new auction events.</li>
            <li>Auction Control: Live management capabilities during an auction, such as extending bidding time, pausing the auction, or intervening as needed.</li>
            <li>Live Monitoring &amp; Dashboards: Access to real-time dashboards and detailed views to track auction progress, current bids, participant activity, and other vital metrics for immediate insights and decision-making.</li>
          </ul>
        </div>
      </section>
      <section>
        <h2 style={{ fontSize: '1.4rem', color: '#8A2BE2', fontWeight: 700, marginBottom: '1rem' }}>General Platform Utilities</h2>
        <ul style={{ marginLeft: '2rem', color: '#d1d5db', fontSize: '1.08rem', lineHeight: 1.7 }}>
          <li><b>Live Chatting Option:</b> A built-in communication feature to facilitate real-time interactions, potentially between buyers and sellers, or for general support.</li>
        </ul>
      </section>
    </div>
  </main>
);

export default AboutPage; 