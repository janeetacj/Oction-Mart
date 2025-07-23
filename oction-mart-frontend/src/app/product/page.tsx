"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const product = {
  title: 'Designer Handbag',
  subtitle: 'Bid on unique items, from vintage collectibles to modern electronics, all from the comfort of your home',
  description: 'Elegant quilted handbag with chain strap and premium materials. Perfect for any occasion. Includes dust bag and authenticity card. Dimensions: 25cm x 15cm x 8cm.',
  currentBid: '$280',
  timeLeft: '0h 20m 15s',
  imageUrl: '/products/product1.jpg',
  thumbnails: ['/products/product1.jpg', '/products/product2.jpg', '/products/product3.webp'],
  bidHistory: [
    { user: 'alice', amount: '$280' },
    { user: 'bob', amount: '$270' },
    { user: 'carol', amount: '$260' },
    { user: 'dave', amount: '$250' },
    { user: 'eve', amount: '$240' },
    { user: 'frank', amount: '$230' },
    { user: 'grace', amount: '$220' },
    { user: 'heidi', amount: '$210' },
    { user: 'ivan', amount: '$200' },
    { user: 'judy', amount: '$190' },
  ],
  seller: {
    name: 'LuxuryBags Store',
    memberSince: 'March 2021',
    rating: 4.8,
    ratingCount: 87,
  },
};

const IMAGE_SIZE = 470;
const THUMB_SIZE = 60;
const CARD_RADIUS = 18;
const CARD_SHADOW = '0 0 32px 0 #8A2BE233'; // purple shadow
const AUCTION_CARD_WIDTH = 600;
const AUCTION_CARD_HEIGHT = 500;

const ProductPage = () => {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(product.imageUrl);
  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #181a2a 0%, #23243a 100%)',
      padding: 0,
      margin: 0,
      fontFamily: 'Inter, Arial, sans-serif',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2.5rem 2rem 2rem 2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2.5rem',
      }}>
        {/* Top: Centered Heading and Subline */}
        <div style={{ width: '100%', textAlign: 'center', marginBottom: '0.5rem' }}>
          <h1 style={{ fontSize: '2.7rem', fontWeight: 900, color: '#fff', marginBottom: '0.3rem', letterSpacing: '0.01em', fontFamily: 'Oswald, Arial, sans-serif', textShadow: '0 2px 8px #23243a55' }}>{product.title}</h1>
          <p style={{ color: '#e0e0e0', fontSize: '1.08rem', fontWeight: 500, marginTop: 0 }}>{product.subtitle}</p>
        </div>
        {/* Main Content: Image/Thumbnails + Auction Details */}
        <div style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '2.5rem',
        }}>
          {/* Left: Main image and thumbnails */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', minWidth: 0 }}>
            <div style={{ width: IMAGE_SIZE, height: IMAGE_SIZE, background: '#e5e7eb', borderRadius: CARD_RADIUS, boxShadow: CARD_SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img
                src={selectedImage}
                alt={product.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: CARD_RADIUS, boxShadow: '0 0 32px 0 #8A2BE255' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '1.2rem', marginBottom: '0.5rem', justifyContent: 'center', width: '100%' }}>
              {product.thumbnails.map((thumb, idx) => (
                <div
                  key={idx}
                  style={{
                    width: THUMB_SIZE,
                    height: THUMB_SIZE,
                    background: '#e5e7eb',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: thumb === selectedImage ? '3px solid #8A2BE2' : '3px solid transparent',
                    cursor: 'pointer',
                  }}
                  onClick={() => setSelectedImage(thumb)}
                >
                  <img src={thumb} alt="thumb" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>
          {/* Right: Auction Details */}
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'flex-end' }}>
            <div style={{ width: AUCTION_CARD_WIDTH, minHeight: AUCTION_CARD_HEIGHT, background: '#7A8D7E', borderRadius: CARD_RADIUS, boxShadow: CARD_SHADOW, padding: '1.5rem 1.2rem', color: '#23243a', display: 'flex', flexDirection: 'column', gap: '1.1rem', boxSizing: 'border-box' }}>
              <h2 style={{ fontSize: '1.18rem', fontWeight: 700, color: '#23243a', marginBottom: '0.7rem', fontFamily: 'Oswald, Arial, sans-serif', letterSpacing: '0.01em' }}>Auction Details</h2>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.7rem' }}>
                <div style={{ color: '#FFD700', fontWeight: 700, fontSize: '1.25rem', fontFamily: 'Oswald, Arial, sans-serif' }}>Current Bid: <span style={{ color: '#fbbf24' }}>{product.currentBid}</span></div>
                <div style={{ color: '#FF6B6B', fontWeight: 700, fontSize: '1.25rem', fontFamily: 'Oswald, Arial, sans-serif' }}>Time Remaining: <span style={{ color: '#740a27' }}>{product.timeLeft}</span></div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.7rem' }}>
                <input
                  type="text"
                  placeholder="Enter your bid"
                  style={{
                    flex: 1,
                    padding: '0.7rem 1rem',
                    borderRadius: '0.5rem',
                    border: '1px solid #ccc',
                    fontSize: '1rem',
                    background: '#fff',
                    color: '#23243a',
                    outline: 'none',
                  }}
                />
                <button
                  type="button"
                  onClick={() => router.push('/buyer-login-app?role=buyer')}
                  style={{
                    background: '#23243a',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '1.05rem',
                    padding: '0.7rem 1.2rem',
                    borderRadius: '0.5rem',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(138,43,226,0.10)',
                    transition: 'background 0.2s, transform 0.2s',
                  }}
                >
                  Place Bid
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.7rem' }}>
                <input type="checkbox" id="autobid" style={{ width: '18px', height: '18px' }} />
                <label htmlFor="autobid" style={{ color: '#23243a', fontSize: '1rem' }}>Enable Auto-Bid</label>
              </div>
              <div style={{ color: '#23243a', fontSize: '0.97rem', marginBottom: '0.7rem' }}>
                <span>Minimum Next Bid: <b>$285</b></span> &nbsp; | &nbsp;
                <span>Maximum Bid: <b>$1000</b></span>
              </div>
              <div style={{ marginBottom: '0.2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h4 style={{ color: '#23243a', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.3rem', fontFamily: 'Oswald, Arial, sans-serif' }}>Bid History</h4>
                <div style={{
                  background: '#2a3a2a',
                  borderRadius: '0.5rem',
                  maxHeight: '110px',
                  minHeight: '70px',
                  overflowY: 'auto',
                  border: '1px solid #333',
                  padding: '0.5rem 1rem',
                  color: '#d1d5db',
                  fontSize: '0.98rem',
                  flex: 1,
                }}>
                  {product.bidHistory.map((bid, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #333', padding: '2px 0' }}>
                      <span style={{ color: '#8A2BE2', fontWeight: 600 }}>{bid.user}</span>
                      <span>{bid.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Bottom: Description and Seller Info */}
        <div style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '2.5rem',
        }}>
          {/* Description */}
          <div style={{ flex: 1, minWidth: 0, marginTop: '0.5rem' }}>
            <h3 style={{ fontSize: '1.13rem', fontWeight: 700, color: '#8A2BE2', marginBottom: '0.5rem', letterSpacing: '0.01em', fontFamily: 'Oswald, Arial, sans-serif' }}>Description:</h3>
            <p style={{ color: '#d1d5db', fontSize: '1.05rem', lineHeight: 1.7 }}>{product.description}</p>
          </div>
          {/* Seller Info */}
          <div style={{ flex: 1, minWidth: 0, marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'flex-end' }}>
            <div style={{ width: 370, background: '#f3f4f6', borderRadius: CARD_RADIUS, padding: '1.2rem 1.2rem 1.5rem 1.2rem', color: '#23243a', boxShadow: CARD_SHADOW, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <h4 style={{ fontWeight: 700, fontSize: '1.08rem', marginBottom: '0.3rem', fontFamily: 'Oswald, Arial, sans-serif', color: '#23243a' }}>Seller Information</h4>
              <div style={{ fontSize: '1rem' }}><b>Sold by:</b> {product.seller.name}</div>
              <div style={{ fontSize: '1rem' }}><b>Member since:</b> {product.seller.memberSince}</div>
              <div style={{ fontSize: '1rem' }}><b>Rating:</b> <span style={{ color: '#FFD700', fontWeight: 700 }}>{'★'.repeat(Math.round(product.seller.rating))}</span> <span style={{ color: '#23243a' }}>({product.seller.rating.toFixed(1)}) based on {product.seller.ratingCount} votes</span></div>
              <button style={{
                background: '#3498f3',
                color: 'white',
                fontWeight: 700,
                fontSize: '1rem',
                padding: '0.7rem 1.5rem',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                marginTop: '0.5rem',
                width: '100%',
                boxShadow: '0 2px 8px #3498f355',
              }}>Live Chat with Seller</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductPage; 