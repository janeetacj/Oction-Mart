'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';

// Mock users data
const mockUsers = [
  { loginId: 'buyer1', password: 'buyerpass', role: 'buyer' },
  { loginId: 'buyer2', password: 'pass123', role: 'buyer' },
  { loginId: 'buyer3', password: 'testbuyer', role: 'buyer' },
  { loginId: 'seller1', password: 'sellerpass', role: 'seller' },
  { loginId: 'seller2', password: 'pass456', role: 'seller' },
  { loginId: 'seller3', password: 'testseller', role: 'seller' },
  { loginId: 'auctioneer1', password: 'auctioneerpass', role: 'auctioneer' },
  { loginId: 'auctioneer2', password: 'pass789', role: 'auctioneer' },
  { loginId: 'auctioneer3', password: 'testauctioneer', role: 'auctioneer' },
];

export default function MultiRoleLoginPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [activeRole, setActiveRole] = useState('seller');
  const [isAnimating, setIsAnimating] = useState(false);
  const [formData, setFormData] = useState({
    buyer: { loginId: '', password: '', rememberMe: false },
    seller: { loginId: '', password: '', rememberMe: false },
    auctioneer: { loginId: '', password: '', rememberMe: false }
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam === 'buyer') setActiveRole('buyer');
    else if (roleParam === 'seller') setActiveRole('seller');
    else if (roleParam === 'auctioneer') setActiveRole('auctioneer');
  }, [searchParams]);

  const handleInputChange = (role: string, field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [role]: {
        ...prev[role as keyof typeof prev],
        [field]: value
      }
    }));
  };

  const handleRoleChange = (role: string) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveRole(role);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  const handleFormSubmit = (e: React.FormEvent, role: string) => {
    e.preventDefault();
    const data = formData[role as keyof typeof formData];
    setError(null);
    if (!data.loginId.trim() || !data.password.trim()) {
      setError('Please enter both Login ID and Password');
      showNotification('Please enter both Login ID and Password', 'error');
      return;
    }
    // Check credentials against mockUsers
    const found = mockUsers.find(
      (user) =>
        user.loginId === data.loginId &&
        user.password === data.password &&
        user.role === role
    );
    if (!found) {
      setError('Invalid username, password, or role.');
      showNotification('Invalid username, password, or role.', 'error');
      return;
    }
    // Simulate login process
    showNotification(`Successfully logged in as ${role}!`, 'success');
    // Reset form
    setFormData(prev => ({
      ...prev,
      [role]: { loginId: '', password: '', rememberMe: false }
    }));
    // Redirect if buyer
    if (role === 'buyer') {
      setTimeout(() => {
        router.push('/buyer-launch');
      }, 1000);
    }
    // Redirect if seller
    if (role === 'seller') {
      setTimeout(() => {
        router.push('/seller-dashboard');
      }, 800);
    }
    // Redirect if auctioneer
    if (role === 'auctioneer') {
      setTimeout(() => {
        router.push('/auctioneer-dashboard');
      }, 800);
    }
  };

  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    // Create notification element
    const notification = document.createElement('div');
    notification.innerHTML = `
      <div style="
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        max-width: 300px;
      ">
        <div style="display: flex; align-items: center; gap: 10px;">
          <span>${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}</span>
          <span>${message}</span>
        </div>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      const element = notification.firstElementChild as HTMLElement;
      if (element) element.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
      const element = notification.firstElementChild as HTMLElement;
      if (element) {
        element.style.transform = 'translateX(100%)';
        setTimeout(() => {
          if (document.body.contains(notification)) {
            document.body.removeChild(notification);
          }
        }, 300);
      }
    }, 3000);
  };

  // 3D Carousel logic and handlers
  const roles = ['buyer', 'seller', 'auctioneer'];
  const getCardPosition = (role: string) => {
    const idx = roles.indexOf(role);
    const activeIdx = roles.indexOf(activeRole);
    if (idx === activeIdx) return 'center';
    if ((idx + 1) % 3 === activeIdx) return 'left';
    if ((idx + 2) % 3 === activeIdx) return 'right';
    return '';
  };

  // Touch swipe handlers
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
    const container = document.getElementById('carousel-container');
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
    <div
      style={{
        minHeight: '100vh',
        background:
          activeRole === 'seller'
            ? 'linear-gradient(135deg, #1a472a 0%, #2d5a3d 100%)'
            : activeRole === 'buyer'
            ? 'linear-gradient(135deg, #1e3a8a 0%, #3b5998 100%)'
            : 'linear-gradient(135deg, #7f1d1d 0%, #991b1b 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        position: 'relative',
        fontFamily: 'Inter, sans-serif',
        overflow: 'hidden',
        transition: 'background 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
      }}
    >
      {/* Background Animation */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        overflow: 'hidden'
      }}>
        {/* Floating Shapes */}
        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
          <div key={i} style={{
            position: 'absolute',
            width: `${60 + i * 10}px`,
            height: `${60 + i * 10}px`,
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)',
            animation: `float 6s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
            top: `${10 + (i * 10) % 80}%`,
            left: `${5 + (i * 15) % 90}%`
          }} />
        ))}
        
        {/* Particles */}
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
          <div key={`particle-${i}`} style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            background: 'rgba(255, 255, 255, 0.6)',
            borderRadius: '50%',
            animation: `particleFloat 8s linear infinite`,
            animationDelay: `${i}s`,
            top: `${10 + (i * 10) % 80}%`,
            left: `${20 + (i * 15) % 80}%`
          }} />
        ))}
      </div>

      {/* Login Container */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
        borderRadius: '30px',
        padding: '40px',
        boxShadow: '0 25px 45px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        maxWidth: '1200px',
        width: '100%',
        animation: 'fadeInUp 0.6s ease-out'
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Link href="/" style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: 'white',
            textDecoration: 'none',
            display: 'block',
            marginBottom: '10px'
          }}>
            Oction Mart
          </Link>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            color: 'white',
            marginBottom: '10px'
          }}>
            Welcome Back
          </h1>
          <p style={{
            fontSize: '1.1rem',
            color: 'rgba(255, 255, 255, 0.8)'
          }}>
            Choose your role to continue
          </p>
        </div>

        {/* 3D Carousel Cards Container */}
        <div
          id="carousel-container"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            width: '100%',
            height: '420px',
            minHeight: '320px',
            marginBottom: '30px',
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
            return (
              <div
                key={role}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: 0,
                  width: 300,
                  minWidth: 260,
                  maxWidth: '90vw',
                  background: 'rgba(255,255,255,0.10)',
                  borderRadius: 20,
                  border: pos === 'center' ? '2px solid rgba(255,255,255,0.3)' : '2px solid transparent',
                  boxShadow: pos === 'center' ? '0 8px 32px rgba(0,0,0,0.25)' : '0 2px 8px rgba(0,0,0,0.10)',
                  filter: pos === 'center' ? 'none' : 'blur(1px)',
                  zIndex,
                  opacity,
                  cursor: pointer,
                  transform: `translate(-50%, 0) ${transform}`,
                  transition: 'transform 0.7s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.5s',
                  pointerEvents: pos === 'center' ? 'auto' : 'auto',
                  padding: 30,
                  overflow: 'hidden',
                }}
                onClick={() => pos !== 'center' && setActiveRole(role)}
              >
                {/* Card content: use your existing card content for each role, but use the role variable to select the right form and content. */}
                {role === 'buyer' && (
                  <form onSubmit={(e) => handleFormSubmit(e, 'buyer')} style={{ 
                    marginTop: '20px',
                    animation: 'slideInUp 1s cubic-bezier(0.23, 1, 0.32, 1)',
                    animationDelay: '0.3s',
                    animationFillMode: 'both'
                  }}>
                    <h4 style={{
                      color: 'white',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      marginBottom: '20px',
                      textAlign: 'center'
                    }}>
                      Login to Buyer Account
                    </h4>
                    
                    {error && (
                      <div style={{ color: '#f44336', background: 'rgba(255,255,255,0.15)', borderRadius: 8, padding: '8px 12px', marginBottom: 12, textAlign: 'center', fontWeight: 600 }}>
                        {error}
                      </div>
                    )}

                    <div style={{ marginBottom: '15px' }}>
                      <div style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        <span style={{
                          position: 'absolute',
                          left: '15px',
                          color: 'rgba(255, 255, 255, 0.7)',
                          fontSize: '16px'
                        }}>
                          👤
                        </span>
                        <input
                          type="text"
                          placeholder="Login ID"
                          value={formData.buyer.loginId}
                          onChange={(e) => handleInputChange('buyer', 'loginId', e.target.value)}
                          required
                          style={{
                            width: '100%',
                            padding: '12px 15px 12px 45px',
                            borderRadius: '10px',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                            background: 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            fontSize: '14px',
                            outline: 'none'
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                      <div style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        <span style={{
                          position: 'absolute',
                          left: '15px',
                          color: 'rgba(255, 255, 255, 0.7)',
                          fontSize: '16px'
                        }}>
                          🔒
                        </span>
                        <input
                          type="password"
                          placeholder="Password"
                          value={formData.buyer.password}
                          onChange={(e) => handleInputChange('buyer', 'password', e.target.value)}
                          required
                          style={{
                            width: '100%',
                            padding: '12px 15px 12px 45px',
                            borderRadius: '10px',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                            background: 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            fontSize: '14px',
                            outline: 'none'
                          }}
                        />
                      </div>
                    </div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '20px'
                    }}>
                      <label style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: 'rgba(255, 255, 255, 0.8)',
                        fontSize: '14px',
                        cursor: 'pointer'
                      }}>
                        <input
                          type="checkbox"
                          checked={formData.buyer.rememberMe}
                          onChange={(e) => handleInputChange('buyer', 'rememberMe', e.target.checked)}
                          style={{
                            width: '16px',
                            height: '16px',
                            accentColor: '#8A2BE2'
                          }}
                        />
                        Remember Me
                      </label>
                    </div>

                    <button
                      type="submit"
                      style={{
                        width: '100%',
                        background: 'linear-gradient(45deg, #8A2BE2, #6A1EB2)',
                        color: 'white',
                        fontWeight: '600',
                        padding: '12px',
                        borderRadius: '10px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '16px',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 25px rgba(138, 43, 226, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <span>Login</span>
                      <span>→</span>
                    </button>

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginTop: '15px',
                      fontSize: '14px'
                    }}>
                      <Link href="/forgot-password" style={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        textDecoration: 'none'
                      }}>
                        Forgot Password?
                      </Link>
                      <Link href="/register" style={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        textDecoration: 'none'
                      }}>
                        Create Account
                      </Link>
                    </div>
                  </form>
                )}
                {role === 'seller' && (
                  <form onSubmit={(e) => handleFormSubmit(e, 'seller')} style={{ 
                    marginTop: '20px',
                    animation: 'slideInUp 1s cubic-bezier(0.23, 1, 0.32, 1)',
                    animationDelay: '0.3s',
                    animationFillMode: 'both'
                  }}>
                    <h4 style={{
                      color: 'white',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      marginBottom: '20px',
                      textAlign: 'center'
                    }}>
                      Login to Seller Account
                    </h4>
                    
                    {error && (
                      <div style={{ color: '#f44336', background: 'rgba(255,255,255,0.15)', borderRadius: 8, padding: '8px 12px', marginBottom: 12, textAlign: 'center', fontWeight: 600 }}>
                        {error}
                      </div>
                    )}

                    <div style={{ marginBottom: '15px' }}>
                      <div style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        <span style={{
                          position: 'absolute',
                          left: '15px',
                          color: 'rgba(255, 255, 255, 0.7)',
                          fontSize: '16px'
                        }}>
                          👤
                        </span>
                        <input
                          type="text"
                          placeholder="Login ID"
                          value={formData.seller.loginId}
                          onChange={(e) => handleInputChange('seller', 'loginId', e.target.value)}
                          required
                          style={{
                            width: '100%',
                            padding: '12px 15px 12px 45px',
                            borderRadius: '10px',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                            background: 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            fontSize: '14px',
                            outline: 'none'
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                      <div style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        <span style={{
                          position: 'absolute',
                          left: '15px',
                          color: 'rgba(255, 255, 255, 0.7)',
                          fontSize: '16px'
                        }}>
                          🔒
                        </span>
                        <input
                          type="password"
                          placeholder="Password"
                          value={formData.seller.password}
                          onChange={(e) => handleInputChange('seller', 'password', e.target.value)}
                          required
                          style={{
                            width: '100%',
                            padding: '12px 15px 12px 45px',
                            borderRadius: '10px',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                            background: 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            fontSize: '14px',
                            outline: 'none'
                          }}
                        />
                      </div>
                    </div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '20px'
                    }}>
                      <label style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: 'rgba(255, 255, 255, 0.8)',
                        fontSize: '14px',
                        cursor: 'pointer'
                      }}>
                        <input
                          type="checkbox"
                          checked={formData.seller.rememberMe}
                          onChange={(e) => handleInputChange('seller', 'rememberMe', e.target.checked)}
                          style={{
                            width: '16px',
                            height: '16px',
                            accentColor: '#8A2BE2'
                          }}
                        />
                        Remember Me
                      </label>
                    </div>

                    <button
                      type="submit"
                      style={{
                        width: '100%',
                        background: 'linear-gradient(45deg, #8A2BE2, #6A1EB2)',
                        color: 'white',
                        fontWeight: '600',
                        padding: '12px',
                        borderRadius: '10px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '16px',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 25px rgba(138, 43, 226, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <span>Login</span>
                      <span>→</span>
                    </button>

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginTop: '15px',
                      fontSize: '14px'
                    }}>
                      <Link href="/forgot-password" style={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        textDecoration: 'none'
                      }}>
                        Forgot Password?
                      </Link>
                      <Link href="/register" style={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        textDecoration: 'none'
                      }}>
                        Create Account
                      </Link>
                    </div>
                  </form>
                )}
                {role === 'auctioneer' && (
                  <form onSubmit={(e) => handleFormSubmit(e, 'auctioneer')} style={{ 
                    marginTop: '20px',
                    animation: 'slideInUp 1s cubic-bezier(0.23, 1, 0.32, 1)',
                    animationDelay: '0.3s',
                    animationFillMode: 'both'
                  }}>
                    <h4 style={{
                      color: 'white',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      marginBottom: '20px',
                      textAlign: 'center'
                    }}>
                      Login to Auctioneer Account
                    </h4>
                    
                    {error && (
                      <div style={{ color: '#f44336', background: 'rgba(255,255,255,0.15)', borderRadius: 8, padding: '8px 12px', marginBottom: 12, textAlign: 'center', fontWeight: 600 }}>
                        {error}
                      </div>
                    )}

                    <div style={{ marginBottom: '15px' }}>
                      <div style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        <span style={{
                          position: 'absolute',
                          left: '15px',
                          color: 'rgba(255, 255, 255, 0.7)',
                          fontSize: '16px'
                        }}>
                          👤
                        </span>
                        <input
                          type="text"
                          placeholder="Login ID"
                          value={formData.auctioneer.loginId}
                          onChange={(e) => handleInputChange('auctioneer', 'loginId', e.target.value)}
                          required
                          style={{
                            width: '100%',
                            padding: '12px 15px 12px 45px',
                            borderRadius: '10px',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                            background: 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            fontSize: '14px',
                            outline: 'none'
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                      <div style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        <span style={{
                          position: 'absolute',
                          left: '15px',
                          color: 'rgba(255, 255, 255, 0.7)',
                          fontSize: '16px'
                        }}>
                          🔒
                        </span>
                        <input
                          type="password"
                          placeholder="Password"
                          value={formData.auctioneer.password}
                          onChange={(e) => handleInputChange('auctioneer', 'password', e.target.value)}
                          required
                          style={{
                            width: '100%',
                            padding: '12px 15px 12px 45px',
                            borderRadius: '10px',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                            background: 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            fontSize: '14px',
                            outline: 'none'
                          }}
                        />
                      </div>
                    </div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '20px'
                    }}>
                      <label style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: 'rgba(255, 255, 255, 0.8)',
                        fontSize: '14px',
                        cursor: 'pointer'
                      }}>
                        <input
                          type="checkbox"
                          checked={formData.auctioneer.rememberMe}
                          onChange={(e) => handleInputChange('auctioneer', 'rememberMe', e.target.checked)}
                          style={{
                            width: '16px',
                            height: '16px',
                            accentColor: '#8A2BE2'
                          }}
                        />
                        Remember Me
                      </label>
                    </div>

                    <button
                      type="submit"
                      style={{
                        width: '100%',
                        background: 'linear-gradient(45deg, #8A2BE2, #6A1EB2)',
                        color: 'white',
                        fontWeight: '600',
                        padding: '12px',
                        borderRadius: '10px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '16px',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 25px rgba(138, 43, 226, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <span>Login</span>
                      <span>→</span>
                    </button>

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginTop: '15px',
                      fontSize: '14px'
                    }}>
                      <Link href="/forgot-password" style={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        textDecoration: 'none'
                      }}>
                        Forgot Password?
                      </Link>
                      <Link href="/register" style={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        textDecoration: 'none'
                      }}>
                        Create Account
                      </Link>
                    </div>
                  </form>
                )}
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
        {/* Back to Home */}
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <Link href="/" style={{
            color: 'rgba(255, 255, 255, 0.8)',
            textDecoration: 'none',
            fontSize: '14px',
            transition: 'color 0.3s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'}>
            ← Back to Home
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }
        
        @keyframes particleFloat {
          0% {
            transform: translateY(100vh) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) translateX(100px);
            opacity: 0;
          }
        }
        
        @keyframes glow {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(50px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes cardSwap {
          0% {
            transform: scale(1) translateY(0);
          }
          50% {
            transform: scale(0.9) translateY(-20px);
          }
          100% {
            transform: scale(1.05) translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
} 