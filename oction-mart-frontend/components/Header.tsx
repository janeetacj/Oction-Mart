"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/explore-auctions', label: 'Explore Auctions' },
  { href: '/sell', label: 'Sell with Us' },
  { href: '/about', label: 'About' },
];

const Header = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header style={{
      backgroundColor: 'rgba(26, 26, 46, 0.4)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      color: '#d1d5db',
      padding: '1rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        flexWrap: 'nowrap',
      }}>
        {/* Logo/Brand */}
        <Link href="/" style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: 'white',
          textDecoration: 'none',
          flexShrink: 0,
        }}>
          Oction Mart
        </Link>

        {/* Navigation Links - Desktop */}
        {!isMobile && (
          <nav style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
            flex: 1,
            justifyContent: 'center',
          }}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  color: '#d1d5db',
                  textDecoration: 'none',
                  fontWeight: 500,
                  fontSize: '0.95rem',
                  transition: 'color 0.3s',
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Auth Buttons - Always Visible */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          flexShrink: 0,
        }}>
          <Link href="/buyer-login-app" style={{
            backgroundColor: 'transparent',
            color: 'white',
            fontWeight: 'bold',
            padding: '0.75rem 1.5rem',
            borderRadius: '0.25rem',
            fontSize: '0.95rem',
            textDecoration: 'none',
            border: '2px solid white',
            transition: 'all 0.3s',
          }}>
            Login
          </Link>
          <Link href="/register" style={{
            backgroundColor: '#8A2BE2',
            color: 'white',
            fontWeight: 'bold',
            padding: '0.75rem 1.5rem',
            borderRadius: '0.25rem',
            fontSize: '0.95rem',
            textDecoration: 'none',
            transition: 'all 0.3s',
            boxShadow: '0 2px 4px rgba(138, 43, 226, 0.3)',
          }}>
            Register
          </Link>
        </div>

        {/* Hamburger Button for Mobile */}
        {isMobile && (
          <button
            onClick={() => setMenuOpen((open) => !open)}
            style={{
              color: 'white',
              fontSize: '2rem',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              marginLeft: '1rem',
              zIndex: 2001,
            }}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        )}

        {/* Mobile Dropdown Menu */}
        {isMobile && menuOpen && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              width: '100%',
              background: 'rgba(26,26,46,0.97)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
              padding: '2rem 1rem 1rem 1rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem',
              zIndex: 2000,
            }}
          >
            <nav style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.25rem',
              width: '100%',
            }}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    color: '#d1d5db',
                    textDecoration: 'none',
                    fontWeight: 500,
                    fontSize: '0.95rem',
                    transition: 'color 0.3s',
                    width: '100%',
                    textAlign: 'center',
                    padding: '0.5rem 0',
                  }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
              width: '100%',
              marginTop: '1rem',
            }}>
              <Link href="/buyer-login-app" style={{
                backgroundColor: 'transparent',
                color: 'white',
                fontWeight: 'bold',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.25rem',
                fontSize: '0.95rem',
                textDecoration: 'none',
                border: '2px solid white',
                transition: 'all 0.3s',
                width: '100%',
                textAlign: 'center',
              }}
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
              <Link href="/register" style={{
                backgroundColor: '#8A2BE2',
                color: 'white',
                fontWeight: 'bold',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.25rem',
                fontSize: '0.95rem',
                textDecoration: 'none',
                transition: 'all 0.3s',
                boxShadow: '0 2px 4px rgba(138, 43, 226, 0.3)',
                width: '100%',
                textAlign: 'center',
              }}
                onClick={() => setMenuOpen(false)}
              >
                Register
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
