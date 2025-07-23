'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function RegisterPage() {
  const [activeRole, setActiveRole] = useState('buyer');
  const searchParams = useSearchParams();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const urlRole = searchParams.get('role');
    if (urlRole && ['buyer', 'seller', 'auctioneer'].includes(urlRole)) {
      setActiveRole(urlRole);
    }
  }, []);

  const handleRoleChange = (role: string) => {
    setActiveRole(role);
  };

  const showNotification = (message: string, type: 'success' | 'error') => {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 25px;
      border-radius: 8px;
      color: white;
      font-weight: bold;
      z-index: 10000;
      animation: slideIn 0.3s ease-out;
      background-color: ${type === 'success' ? '#38a169' : '#e53e3e'};
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-in';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  };

  const handleSubmit = (e: React.FormEvent, role: string) => {
    e.preventDefault();
    showNotification(`${role.charAt(0).toUpperCase() + role.slice(1)} registration successful!`, 'success');
  };

  // 3D Carousel logic and handlers for roles
  const roles = ['buyer', 'seller', 'auctioneer'];
  const getCardPosition = (role: string) => {
    const idx = roles.indexOf(role);
    const activeIdx = roles.indexOf(activeRole);
    if (idx === activeIdx) return 'center';
    if ((idx + 1) % 3 === activeIdx) return 'left';
    if ((idx + 2) % 3 === activeIdx) return 'right';
    return '';
  };

  // Touch swipe handlers for carousel
  useEffect(() => {
    let startX = 0;
    let endX = 0;
    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
    };
    const handleTouchMove = (e: TouchEvent) => {
      endX = e.touches[0].clientX;
    };
    const handleTouchEnd = () => {
      if (startX - endX > 50) {
        // Swipe left
        const idx = roles.indexOf(activeRole);
        setActiveRole(roles[(idx + 1) % 3]);
      } else if (endX - startX > 50) {
        // Swipe right
        const idx = roles.indexOf(activeRole);
        setActiveRole(roles[(idx + 2) % 3]);
      }
    };
    const container = document.getElementById('register-carousel-container');
    if (container) {
      container.addEventListener('touchstart', handleTouchStart);
      container.addEventListener('touchmove', handleTouchMove);
      container.addEventListener('touchend', handleTouchEnd);
    }
    return () => {
      if (container) {
        container.removeEventListener('touchstart', handleTouchStart);
        container.removeEventListener('touchmove', handleTouchMove);
        container.removeEventListener('touchend', handleTouchEnd);
      }
    };
  }, [activeRole]);

  // Keyboard navigation (left/right)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const idx = roles.indexOf(activeRole);
      if (e.key === 'ArrowLeft') {
        setActiveRole(roles[(idx + 2) % 3]);
      } else if (e.key === 'ArrowRight') {
        setActiveRole(roles[(idx + 1) % 3]);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeRole]);

  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(135deg, 
        ${activeRole === 'buyer' ? '#1a1a2e, #16213e' : 
          activeRole === 'seller' ? '#1a2e1a, #162e16' : 
          '#2e1a1a, #3e1616'})`,
      padding: '40px 20px',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1
      }}>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 10 + 10}s linear infinite`,
              animationDelay: Math.random() * 5 + 's'
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0px',
        maxWidth: '1400px',
        width: '100%',
        margin: '0 auto'
      }}>
        {/* 3D Carousel Cards Container */}
        <div
          id="register-carousel-container"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            width: '100%',
            height: '420px',
            minHeight: '320px',
            marginBottom: '0px',
            perspective: '1200px',
            userSelect: 'none',
          }}
        >
          {roles.map((role) => {
            const pos = getCardPosition(role);
            let transform = '';
            let zIndex = 1;
            let opacity = 0.5;
            let pointer = 'pointer';
            if (pos === 'center') {
              transform = 'translateX(0) scale(1.1) rotateY(0deg)';
              zIndex = 10;
              opacity = 1;
              pointer = 'default';
            } else if (pos === 'left') {
              transform = 'translateX(-60%) scale(0.9) rotateY(30deg)';
              zIndex = 5;
            } else if (pos === 'right') {
              transform = 'translateX(60%) scale(0.9) rotateY(-30deg)';
              zIndex = 5;
            }
            // Card content for each role
            let icon = '🛒', title = 'BUYER', desc = 'Join as a buyer to bid on unique items and discover amazing deals';
            if (role === 'seller') {
              icon = '🏪';
              title = 'SELLER';
              desc = 'Start selling your items and reach a global audience of buyers';
            } else if (role === 'auctioneer') {
              icon = '🎭';
              title = 'AUCTIONEER';
              desc = 'Conduct professional auctions and manage bidding processes';
            }
            return (
              <div
                key={role}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: 0,
                  width: 350,
                  minWidth: 260,
                  maxWidth: '90vw',
                  background: 'rgba(255,255,255,0.10)',
                  borderRadius: 25,
                  border: pos === 'center' ? '3px solid rgba(255,255,255,0.4)' : '2px solid transparent',
                  boxShadow: pos === 'center' ? '0 20px 40px rgba(0,0,0,0.3)' : '0 10px 20px rgba(0,0,0,0.2)',
                  filter: pos === 'center' ? 'none' : 'blur(3px)',
                  zIndex,
                  opacity,
                  cursor: pointer,
                  transform: `translate(-50%, 0) ${transform}`,
                  transition: 'transform 0.7s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.5s',
                  pointerEvents: pos === 'center' ? 'auto' : 'auto',
                  padding: 40,
                  overflow: 'hidden',
                  textAlign: 'center',
                }}
                onClick={() => pos !== 'center' && setActiveRole(role)}
              >
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>{icon}</div>
                <h2 style={{ color: 'white', fontSize: '24px', fontWeight: 'bold', marginBottom: '10px' }}>{title}</h2>
                <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px', lineHeight: '1.5' }}>{desc}</p>
              </div>
            );
          })}
        </div>
        {/* Indicator Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
          {roles.map((role) => (
            <div
              key={role}
              onClick={() => setActiveRole(role)}
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: activeRole === role ? 'white' : 'rgba(255,255,255,0.3)',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
                transform: activeRole === role ? 'scale(1.3)' : 'scale(1)',
                boxShadow: activeRole === role ? '0 0 10px rgba(255,255,255,0.5)' : 'none',
              }}
            />
          ))}
        </div>
        {/* Registration Form */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(15px)',
          borderRadius: '25px',
          padding: '50px',
          border: '2px solid rgba(255, 255, 255, 0.2)',
          width: '100%',
          maxWidth: '800px',
          animation: activeRole ? 'slideUp 0.6s ease-out' : 'none',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)'
        }}>
          <h2 style={{
            color: 'white',
            fontSize: '28px',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '30px',
            textTransform: 'uppercase'
          }}>
            {activeRole.toUpperCase()} Registration
          </h2>

          <form onSubmit={(e) => handleSubmit(e, activeRole)}>
            {activeRole === 'buyer' && (
              <div style={{ display: 'grid', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <input
                    type="text"
                    placeholder="First Name"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  />
                </div>
                <input
                  type="date"
                  placeholder="Date of Birth"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
                <input
                  type="text"
                  placeholder="Residence Address"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
                <input
                  type="text"
                  placeholder="Street Address"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
                  <input
                    type="text"
                    placeholder="City"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="State/Province"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Zip Code"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
                <input
                  type="password"
                  placeholder="Password"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
              </div>
            )}

            {activeRole === 'seller' && (
              <div style={{ display: 'grid', gap: '20px' }}>
                <input
                  type="text"
                  placeholder="Company Name"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
                <select
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                >
                  <option value="">Select Business Type</option>
                  <option value="retail">Retail</option>
                  <option value="wholesale">Wholesale</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="service">Service</option>
                  <option value="other">Other</option>
                </select>
                <input
                  type="text"
                  placeholder="Bank Account Number"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
                <input
                  type="text"
                  placeholder="Residence Address"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
                <input
                  type="text"
                  placeholder="Street Address"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
                  <input
                    type="text"
                    placeholder="City"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="State/Province"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Zip Code"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px'
                    }}
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
                <input
                  type="password"
                  placeholder="Password"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  required
                  style={{
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    fontSize: '14px'
                  }}
                />
              </div>
            )}

            {activeRole === 'auctioneer' && (
              <div style={{ display: 'grid', gap: '20px' }}>
                {/* Full Name/Business Name */}
                <div>
                  <label style={{
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    display: 'block'
                  }}>
                    Full Name/Business Name
                  </label>
                  <input
                    type="text"
                    placeholder="Full Name/Business Name"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px',
                      width: '100%',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                {/* Contact Number */}
                <div>
                  <label style={{
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    display: 'block'
                  }}>
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    placeholder="eg. +91 1234567"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px',
                      width: '100%',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                {/* Bank Account Number */}
                <div>
                  <label style={{
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    display: 'block'
                  }}>
                    Bank Account number
                  </label>
                  <input
                    type="text"
                    placeholder="eg. HH HHHHHHH"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px',
                      width: '100%',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                {/* Business Address */}
                <div>
                  <label style={{
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    display: 'block'
                  }}>
                    Business Address
                  </label>
                  <div style={{ display: 'grid', gap: '15px' }}>
                    <input
                      type="text"
                      placeholder="Street Address"
                      required
                      style={{
                        padding: '12px 15px',
                        borderRadius: '8px',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        fontSize: '14px',
                        width: '100%',
                        boxSizing: 'border-box'
                      }}
                    />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
                      <input
                        type="text"
                        placeholder="City"
                        required
                        style={{
                          padding: '12px 15px',
                          borderRadius: '8px',
                          border: '1px solid rgba(255, 255, 255, 0.3)',
                          background: 'rgba(255, 255, 255, 0.1)',
                          color: 'white',
                          fontSize: '14px',
                          width: '100%',
                          boxSizing: 'border-box'
                        }}
                      />
                      <input
                        type="text"
                        placeholder="State/Province"
                        required
                        style={{
                          padding: '12px 15px',
                          borderRadius: '8px',
                          border: '1px solid rgba(255, 255, 255, 0.3)',
                          background: 'rgba(255, 255, 255, 0.1)',
                          color: 'white',
                          fontSize: '14px',
                          width: '100%',
                          boxSizing: 'border-box'
                        }}
                      />
                      <input
                        type="text"
                        placeholder="Zip Code"
                        required
                        style={{
                          padding: '12px 15px',
                          borderRadius: '8px',
                          border: '1px solid rgba(255, 255, 255, 0.3)',
                          background: 'rgba(255, 255, 255, 0.1)',
                          color: 'white',
                          fontSize: '14px',
                          width: '100%',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label style={{
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    display: 'block'
                  }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px',
                      width: '100%',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                {/* Password */}
                <div>
                  <label style={{
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    display: 'block'
                  }}>
                    Password
                  </label>
                  <input
                    type="password"
                    placeholder="Password"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px',
                      width: '100%',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                {/* Confirm Password */}
                <div>
                  <label style={{
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    display: 'block'
                  }}>
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px',
                      width: '100%',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                {/* Auctioneer License Number */}
                <div>
                  <label style={{
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    display: 'block'
                  }}>
                    Auctioneer License Number
                  </label>
                  <input
                    type="text"
                    placeholder="eg. CA-123456"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px',
                      width: '100%',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                {/* License Issue Date */}
                <div>
                  <label style={{
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    display: 'block'
                  }}>
                    License Issue Date
                  </label>
                  <input
                    type="date"
                    placeholder="dd - mm - yyyy"
                    required
                    style={{
                      padding: '12px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '14px',
                      width: '100%',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                {/* Upload License Document */}
                <div>
                  <label style={{
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    display: 'block'
                  }}>
                    Upload License Document
                  </label>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '5px'
                  }}>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      style={{
                        color: 'white',
                        fontSize: '14px',
                        flex: 1,
                        padding: '8px',
                        borderRadius: '6px',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        background: 'rgba(255, 255, 255, 0.1)'
                      }}
                    />
                    <span style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>
                      No file chosen
                    </span>
                  </div>
                  <div style={{
                    color: 'rgba(255, 255, 255, 0.6)',
                    fontSize: '11px',
                    marginTop: '5px'
                  }}>
                    Accepted formats: PDF, JPG, PNG (MAX 5MB).
                  </div>
                </div>

                {/* Don't have license link */}
                <div style={{
                  textAlign: 'center',
                  marginTop: '10px'
                }}>
                  <Link href="/get-auctioneer-license" style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    textDecoration: 'none',
                    fontSize: '13px',
                    fontStyle: 'italic'
                  }}>
                    Don't have an auctioneer license?
                  </Link>
                </div>
              </div>
            )}

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '15px',
                background: 'linear-gradient(135deg, #8A2BE2, #6A1EB2)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginTop: '20px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.02)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(138, 43, 226, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Register
            </button>
          </form>

          <div style={{
            textAlign: 'center',
            marginTop: '20px'
          }}>
            <Link href="/buyer-login-app" style={{
              color: 'rgba(255, 255, 255, 0.8)',
              textDecoration: 'none',
              fontSize: '14px'
            }}>
              Already have an account? Login here
            </Link>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes slideUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(100%); opacity: 0; }
        }
      `}</style>
    </div>
  );
} 