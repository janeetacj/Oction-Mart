"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Mock data for featured auctions
const featuredAuctions = [
  {
    id: '1',
    title: 'Android TV',
    description: 'Modern Android TV with smart features and high resolution display.',
    timeLeft: '02h 30m',
    currentBid: '$450',
    imageUrl: '/products/product1.jpg', // swapped with handbag
  },
  {
    id: '2',
    title: 'Premium Sneakers',
    description: 'Premium quality sneakers with comfortable design and stylish look.',
    timeLeft: '1d 15h 05m',
    currentBid: '$120',
    imageUrl: '/products/product2.jpg',
  },
  {
    id: '3',
    title: 'Designer Handbag',
    description: 'Elegant quilted handbag with chain strap and premium materials.',
    timeLeft: '0h 20m 15s',
    currentBid: '$280',
    imageUrl: '/products/product3.webp', // swapped with android tv
  },
];

const feedbackData = [
  {
    id: '1',
    quote: 'Amazing platform! I found exactly what I was looking for at great prices.',
    name: 'Sarah Johnson',
    description: 'Verified Buyer',
    avatar: 'https://placehold.co/50x50/8A2BE2/white?text=S'
  },
  {
    id: '2',
    quote: 'Selling my items was so easy and I got better prices than expected.',
    name: 'Mike Chen',
    description: 'Verified Seller',
    avatar: 'https://placehold.co/50x50/8A2BE2/white?text=M'
  },
  {
    id: '3',
    quote: 'Professional auctioneering services with excellent customer support.',
    name: 'Emma Davis',
    description: 'Auctioneer',
    avatar: 'https://placehold.co/50x50/8A2BE2/white?text=E'
  },
];

export default function HomePage() {
  const router = useRouter();
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #1a1a2e 0%, rgba(138, 43, 226, 0.2) 50%, #1a1a2e 100%)',
        padding: '8rem 1rem 4rem',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '70vh'
      }}>
        <div style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h1 style={{ 
            fontSize: '4rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '1.5rem',
            letterSpacing: '0.1em'
          }}>
            OCTION MART
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: '#d1d5db',
            marginBottom: '3rem',
            lineHeight: '1.6'
          }}>
            The premier online auction platform connecting buyers, sellers, and auctioneers. 
            Discover unique items, bid with confidence, and sell with ease.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link 
              href="/explore-auctions"
              style={{
                backgroundColor: '#8A2BE2',
                color: 'white',
                fontWeight: 'bold',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                fontSize: '1.125rem',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#6A1EB2';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#8A2BE2';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              Explore Auctions
            </Link>
            <Link 
              href="/sell"
              style={{
                backgroundColor: 'transparent',
                color: 'white',
                fontWeight: 'bold',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                fontSize: '1.125rem',
                textDecoration: 'none',
                border: '2px solid white',
                transition: 'all 0.3s ease',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#1a1a2e';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'white';
              }}
            >
              Start Selling
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Auction Section */}
      <section style={{ 
        padding: '4rem 1rem',
        backgroundColor: '#1a1a2e'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ 
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>Featured Auctions</h2>
          <p style={{
            color: '#d1d5db',
            fontSize: '1.125rem',
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            Discover trending items with competitive bidding
          </p>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem'
          }}>
            {featuredAuctions.map((auction) => (
              <div key={auction.id} style={{
                backgroundColor: '#2c2c4a',
                borderRadius: '0.75rem',
                overflow: 'hidden',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.02)';
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
              }}
              >
                <div style={{ height: '200px', backgroundColor: '#374151', overflow: 'hidden' }}>
                  <img
                    src={auction.imageUrl}
                    alt={auction.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                    color: 'white',
                    marginBottom: '0.5rem'
                  }}>
                    {auction.title}
                  </h3>
                  <p style={{
                    color: '#d1d5db',
                    fontSize: '0.875rem',
                    marginBottom: '1rem'
                  }}>
                    {auction.description}
                  </p>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '1rem'
                  }}>
                    <div>
                      <span style={{ color: '#FFD700', fontSize: '1rem', fontWeight: 'bold' }}>
                        Current Bid: {auction.currentBid}
                      </span>
                    </div>
                    <span style={{ color: '#FF6B6B', fontSize: '0.875rem', fontWeight: 'bold' }}>
                      Ends in {auction.timeLeft}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => router.push('/buyer-login-app?role=buyer')}
                    style={{
                      backgroundColor: '#8A2BE2',
                      color: 'white',
                      fontWeight: 'bold',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.875rem',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'background-color 0.3s ease',
                      width: '100%'
                    }}
                  >
                    Place Bid
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section style={{ 
        padding: '4rem 1rem',
        backgroundColor: '#2c2c4a'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ 
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: '#FFD700',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>How It Works</h2>
          <p style={{
            color: '#d1d5db',
            fontSize: '1.125rem',
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            Simple steps to start bidding and selling
          </p>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{
                width: '80px',
                height: '80px',
                backgroundColor: '#8A2BE2',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                fontSize: '2rem',
                color: 'white',
                fontWeight: 'bold'
              }}>
                1
              </div>
              <h3 style={{ color: 'white', fontWeight: 'bold', marginBottom: '1rem' }}>Register</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.875rem' }}>
                Create your account as a buyer, seller, or auctioneer to get started.
              </p>
            </div>
            
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{
                width: '80px',
                height: '80px',
                backgroundColor: '#8A2BE2',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                fontSize: '2rem',
                color: 'white',
                fontWeight: 'bold'
              }}>
                2
              </div>
              <h3 style={{ color: 'white', fontWeight: 'bold', marginBottom: '1rem' }}>Browse or List</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.875rem' }}>
                Explore auctions or list your items for sale with detailed descriptions.
              </p>
            </div>
            
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{
                width: '80px',
                height: '80px',
                backgroundColor: '#8A2BE2',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                fontSize: '2rem',
                color: 'white',
                fontWeight: 'bold'
              }}>
                3
              </div>
              <h3 style={{ color: 'white', fontWeight: 'bold', marginBottom: '1rem' }}>Bid & Win</h3>
              <p style={{ color: '#d1d5db', fontSize: '0.875rem' }}>
                Place bids on items you love and win auctions with competitive pricing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section style={{ position: 'relative', padding: '4rem 1rem', overflow: 'hidden' }}>
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
            pointerEvents: 'none',
            opacity: 1
          }}
        >
          <source src="/wallpaper/10.mp4" type="video/mp4" />
        </video>
        {/* Overlay for readability */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(26,26,46,0.7)',
          zIndex: 1
        }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <h2 style={{ 
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: '#FFD700',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>Popular Categories</h2>
          <p style={{
            color: '#d1d5db',
            fontSize: '1.125rem',
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            Find what you're looking for in our diverse categories
          </p>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem'
          }}>
            {['Electronics', 'Fashion', 'Art & Collectibles', 'Home & Garden', 'Sports', 'Jewelry'].map((category) => (
              <div key={category} style={{
                backgroundColor: '#2c2c4a',
                borderRadius: '0.5rem',
                padding: '2rem',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#3a3a5a';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#2c2c4a';
                e.currentTarget.style.transform = 'scale(1)';
              }}
              >
                <h3 style={{ color: 'white', fontWeight: 'bold', fontSize: '1.125rem' }}>
                  {category}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section style={{ 
        padding: '4rem 1rem',
        backgroundColor: '#2c2c4a'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ 
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: '#FFD700',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>What Our Users Say</h2>
          <p style={{
            color: '#d1d5db',
            fontSize: '1.125rem',
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            Trusted by thousands of buyers, sellers, and auctioneers
          </p>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {feedbackData.map((feedback) => (
              <div key={feedback.id} style={{
                backgroundColor: '#1a1a2e',
                borderRadius: '0.75rem',
                padding: '2rem',
                textAlign: 'center',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <p style={{
                  color: 'white',
                  fontSize: '1rem',
                  marginBottom: '1.5rem',
                  fontStyle: 'italic',
                  lineHeight: '1.6'
                }}>
                  "{feedback.quote}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                  <img
                    src={feedback.avatar}
                    alt={feedback.name}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      objectFit: 'cover'
                    }}
                  />
                  <div>
                    <p style={{ color: 'white', fontWeight: 'bold', margin: 0 }}>{feedback.name}</p>
                    <p style={{ color: '#d1d5db', fontSize: '0.875rem', margin: 0 }}>{feedback.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ 
        padding: '4rem 1rem',
        backgroundColor: '#1a1a2e',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ 
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '1.5rem'
          }}>Ready to Start?</h2>
          <p style={{
            color: '#d1d5db',
            fontSize: '1.125rem',
            marginBottom: '2rem',
            lineHeight: '1.6'
          }}>
            Join thousands of users who are already buying, selling, and auctioning on our platform.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link 
              href="/register"
              style={{
                backgroundColor: '#8A2BE2',
                color: 'white',
                fontWeight: 'bold',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                fontSize: '1.125rem',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#6A1EB2';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#8A2BE2';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              Get Started
            </Link>
            <Link 
              href="/explore-auctions"
              style={{
                backgroundColor: 'transparent',
                color: 'white',
                fontWeight: 'bold',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                fontSize: '1.125rem',
                textDecoration: 'none',
                border: '2px solid white',
                transition: 'all 0.3s ease',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#1a1a2e';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'white';
              }}
            >
              Browse Auctions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
