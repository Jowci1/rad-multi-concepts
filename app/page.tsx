"use client";
import React, { useState, useEffect } from 'react';

// =========================================================================
// IMAGE PATHS MATCHING /public/shopping-centres, /events-hall, /table-water
// =========================================================================
const BRANCH_IMAGES: Record<string, string[]> = {
  shopping: [
    "/shopping-centres/1.jpeg",
    "/shopping-centres/2.jpeg",
    "/shopping-centres/3.jpeg",
    "/shopping-centres/4.jpeg",
    "/shopping-centres/5.jpeg",
  ],
  events: [
    "/events-hall/1.jpeg",
    "/events-hall/2.jpeg",
    "/events-hall/3.jpeg",
    "/events-hall/4.jpeg",
    "/events-hall/5.jpeg",
    "/events-hall/6.jpeg",
    "/events-hall/7.jpeg",
  ],
  water: [
    "/table-water/1.jpeg",
    "/table-water/2.jpeg",
    "/table-water/3.jpeg",
    "/table-water/4.jpeg",
    "/table-water/5.jpeg",
    "/table-water/6.jpeg",
    "/table-water/7.jpeg",
  ],
};

// Reusable Sleek Slideshow Modal / Viewer Component
function ImageSlideshow({
  title,
  images,
  onClose,
}: {
  title: string;
  images: string[];
  onClose: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        backgroundColor: 'rgba(10, 25, 47, 0.88)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '900px',
          background: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: '24px',
          padding: '24px',
          boxShadow: '0 30px 70px rgba(0, 0, 0, 0.5)',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
          }}
        >
          <h3 style={{ margin: 0, color: '#FFFFFF', fontSize: '18px', fontWeight: 700, letterSpacing: '-0.01em' }}>
            {title} — Gallery ({currentIndex + 1}/{images.length})
          </h3>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#FFFFFF',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 600,
            }}
          >
            ✕
          </button>
        </div>

        <div
          style={{
            position: 'relative',
            borderRadius: '16px',
            overflow: 'hidden',
            backgroundColor: 'rgba(10, 25, 47, 0.6)',
            aspectRatio: '16 / 10',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src={images[currentIndex]}
            alt={`${title} slide ${currentIndex + 1}`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />

          <button
            onClick={prevSlide}
            aria-label="Previous image"
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(10, 25, 47, 0.72)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#FFFFFF',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              cursor: 'pointer',
              fontSize: '18px',
            }}
          >
            ‹
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next image"
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(10, 25, 47, 0.72)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#FFFFFF',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              cursor: 'pointer',
              fontSize: '18px',
            }}
          >
            ›
          </button>
        </div>

        {/* Dot Indicators */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '8px',
            marginTop: '16px',
          }}
        >
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              style={{
                width: idx === currentIndex ? '24px' : '8px',
                height: '8px',
                borderRadius: '100px',
                border: 'none',
                backgroundColor: idx === currentIndex ? '#64B5F6' : 'rgba(255,255,255,0.28)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'all' | 'shopping' | 'events' | 'water'>('all');
  const [modalGallery, setModalGallery] = useState<{ title: string; images: string[] } | null>(null);

  // Color Palette: Deep Navy (#0A192F), Mist Grey (#CBD5E1), Soft Teal (#4FD1C5), White (#FFFFFF)
  const pageStyle: React.CSSProperties = {
    minHeight: '100vh',
    backgroundColor: '#0A192F',
    backgroundImage:
      'radial-gradient(circle at 15% 10%, rgba(79, 209, 197, 0.14) 0%, rgba(10, 25, 47, 0) 45%), radial-gradient(circle at 85% 80%, rgba(79, 209, 197, 0.10) 0%, rgba(10, 25, 47, 0) 50%)',
    color: '#FFFFFF',
    fontFamily: '-apple-system, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale',
    padding: '24px 20px 80px 20px',
  };

  const glassCardStyle: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.045)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255, 255, 255, 0.10)',
    borderRadius: '24px',
    padding: '32px',
    boxShadow: '0 24px 48px rgba(0, 0, 0, 0.28)',
  };

  const badgeStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: '6px 14px',
    borderRadius: '100px',
    background: 'rgba(79, 209, 197, 0.12)',
    border: '1px solid rgba(79, 209, 197, 0.30)',
    color: '#4FD1C5',
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  };

  const primaryBtnStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '13px 22px',
    borderRadius: '12px',
    backgroundColor: '#4FD1C5',
    color: '#0A192F',
    fontSize: '13.5px',
    fontWeight: 700,
    textDecoration: 'none',
    border: 'none',
    cursor: 'pointer',
    letterSpacing: '0.01em',
  };

  const secondaryBtnStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '13px 22px',
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.07)',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    color: '#FFFFFF',
    fontSize: '13.5px',
    fontWeight: 600,
    textDecoration: 'none',
    cursor: 'pointer',
  };

  const chipStyle: React.CSSProperties = {
    padding: '8px 14px',
    borderRadius: '10px',
    background: 'rgba(203, 213, 225, 0.07)',
    border: '1px solid rgba(203, 213, 225, 0.14)',
    color: '#E2E8F0',
    fontSize: '13px',
    fontWeight: 500,
  };

  const phonePillStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '9px 14px',
    borderRadius: '10px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    color: '#FFFFFF',
    textDecoration: 'none',
    fontSize: '13.5px',
    fontWeight: 600,
  };

  return (
    <main style={pageStyle}>
      {/* Sticky Minimal Glass Navigation */}
      <header
        style={{
          maxWidth: '1160px',
          margin: '0 auto 56px auto',
          background: 'rgba(10, 25, 47, 0.65)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.09)',
          borderRadius: '18px',
          padding: '16px 24px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          position: 'sticky',
          top: '16px',
          zIndex: 50,
        }}
      >
        <div>
          <span style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '0.06em', color: '#FFFFFF' }}>
            RAD <span style={{ color: '#4FD1C5' }}>MULTI CONCEPTS</span>
          </span>
        </div>

        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {[
            { id: 'all', label: 'All Divisions' },
            { id: 'shopping', label: 'Shopping Centres' },
            { id: 'events', label: 'Events Hall' },
            { id: 'water', label: 'Table Water' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as 'all' | 'shopping' | 'events' | 'water')}
              style={{
                padding: '8px 16px',
                borderRadius: '10px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 600,
                background: activeTab === item.id ? '#4FD1C5' : 'transparent',
                color: activeTab === item.id ? '#0A192F' : '#CBD5E1',
                transition: 'all 0.2s ease',
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <div style={{ maxWidth: '1160px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        {/* HERO / ABOUT THE COMPANY */}
        <section style={{ ...glassCardStyle, padding: '44px 36px' }}>
          <span style={badgeStyle}>About the Company</span>
          <h1
            style={{
              fontSize: 'clamp(28px, 5vw, 46px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              margin: '18px 0 20px 0',
              color: '#FFFFFF',
            }}
          >
            WELCOMING YOU TO THE WORLD OF{' '}
            <span style={{ color: '#4FD1C5' }}>RAD MULTI CONCEPTS</span>
          </h1>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              color: '#CBD5E1',
              fontSize: '15.5px',
              lineHeight: 1.7,
              maxWidth: '820px',
            }}
          >
            <p style={{ margin: 0 }}>
              RAD Multi Concepts is a global service provider whose headquarters is located in Nigeria.
            </p>
            <p style={{ margin: 0 }}>
              RAD is poised to provide world-class products and unique services for the optimum enjoyment of its customers.
            </p>
            <p style={{ margin: 0 }}>
              The uniqueness of our products and services is second to none.
            </p>
            <p style={{ margin: 0 }}>
              We are pleased to introduce to you, our esteemed customers, our products and services for your enjoyment.
            </p>
            <p style={{ margin: 0, color: '#FFFFFF', fontWeight: 500 }}>
              It is our primary objective to always seek maximum value for every dime you spend at RAD Multi Concepts.
            </p>
          </div>
        </section>

        {/* BRANCH 1: RAD SHOPPING CENTRES */}
        {(activeTab === 'all' || activeTab === 'shopping') && (
          <section style={glassCardStyle}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '36px', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <span style={badgeStyle}>Branch 01</span>
                  <h2 style={{ fontSize: '30px', fontWeight: 800, margin: '12px 0 8px 0', letterSpacing: '-0.02em' }}>
                    RAD SHOPPING CENTRES
                  </h2>
                </div>

                <p style={{ margin: 0, color: '#CBD5E1', fontSize: '15px', lineHeight: 1.65 }}>
                  RAD Multi Concepts is an all-encompassing outfit designed to cater to the needs of discerning customers.
                </p>
                <p style={{ margin: 0, color: '#CBD5E1', fontSize: '15px', lineHeight: 1.65 }}>
                  In fulfilling this mission, RAD Multi Concepts has established a modern shopping centre for prospective businessmen and women who seek a place where they can enjoy booming patronage.
                </p>

                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#4FD1C5', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 12px 0' }}>
                    RAD Shopping Centres have:
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {[
                      '24 standard shops',
                      '8 spacious offices',
                      '24/7 active CCTV cameras',
                      'Big parking space for convenience',
                      'Other conveniences',
                    ].map((feature, i) => (
                      <span key={i} style={chipStyle}>{feature}</span>
                    ))}
                  </div>
                </div>

                <p style={{ margin: 0, color: '#CBD5E1', fontSize: '14.5px', lineHeight: 1.6 }}>
                  The centre is located opposite the main road of Akobo – Ojuirin Ibadan, making the shopping centre conspicuous to customers.
                </p>

                <div style={{ paddingTop: '6px' }}>
                  <p style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#CBD5E1', fontWeight: 600 }}>
                    For any information on the RAD Shopping Centre, contact Seun:
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    <a
                      href="https://wa.me/2348060803939?text=Hello%20Seun%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20RAD%20Shopping%20Centres."
                      target="_blank"
                      rel="noopener noreferrer"
                      style={primaryBtnStyle}
                    >
                      WhatsApp Seun
                    </a>
                    <a href="tel:08060803939" style={secondaryBtnStyle}>
                      Call 08060803939
                    </a>
                  </div>
                </div>
              </div>

              {/* Clickable Slideshow Preview Card */}
              <div
                onClick={() => setModalGallery({ title: 'RAD Shopping Centres', images: BRANCH_IMAGES.shopping })}
                style={{
                  cursor: 'pointer',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.12)',
                  background: 'rgba(10, 25, 47, 0.5)',
                  position: 'relative',
                }}
              >
                <img
                  src={BRANCH_IMAGES.shopping[0]}
                  alt="RAD Shopping Centres"
                  style={{ width: '100%', height: '320px', objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 'auto 14px 14px 14px',
                    background: 'rgba(10, 25, 47, 0.78)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.16)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#FFFFFF' }}>View Slideshow</span>
                  <span style={{ fontSize: '12px', color: '#4FD1C5', fontWeight: 700 }}>
                    {BRANCH_IMAGES.shopping.length} Photos →
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* BRANCH 2: RAD EVENTS HALL */}
        {(activeTab === 'all' || activeTab === 'events') && (
          <section style={glassCardStyle}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '36px', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <span style={badgeStyle}>Branch 02</span>
                  <h2 style={{ fontSize: '30px', fontWeight: 800, margin: '12px 0 8px 0', letterSpacing: '-0.02em' }}>
                    RAD EVENTS HALL
                  </h2>
                </div>

                <p style={{ margin: 0, color: '#CBD5E1', fontSize: '15px', lineHeight: 1.65 }}>
                  RAD Events Hall is located in a serene environment for your occasions – weddings, birthdays, etc.
                </p>
                <p style={{ margin: 0, color: '#CBD5E1', fontSize: '15px', lineHeight: 1.65 }}>
                  It is designed for patrons whose goal is peace of mind.
                </p>

                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#4FD1C5', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 12px 0' }}>
                    Why do you need to choose RAD Events Hall for your next occasion?
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {[
                      '300 seating capacity',
                      'Fully air-conditioned hall',
                      'Uninterrupted power supply',
                      'Wi-Fi',
                      'Changing rooms',
                      'CCTV',
                      'Real-time coverage equipment',
                      'Parking lots',
                      'Public address system',
                      'Maximum security',
                    ].map((feature, i) => (
                      <span key={i} style={chipStyle}>{feature}</span>
                    ))}
                  </div>
                </div>

                <p style={{ margin: 0, color: '#CBD5E1', fontSize: '14.5px', lineHeight: 1.6 }}>
                  All these features and many more come at relatively affordable prices.
                </p>

                <div style={{ paddingTop: '6px' }}>
                  <p style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#CBD5E1', fontWeight: 600 }}>
                    For any enquiries, please contact the following numbers:
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                    {['08023201518', '08033338784', '08039123511', '08033378554'].map((num) => (
                      <a key={num} href={`tel:${num}`} style={phonePillStyle}>
                        Call {num}
                      </a>
                    ))}
                  </div>
                  <a
                    href="https://wa.me/2348023201518?text=Hello%2C%20I%20would%20like%20to%20book%20or%20enquire%20about%20RAD%20Events%20Hall."
                    target="_blank"
                    rel="noopener noreferrer"
                    style={primaryBtnStyle}
                  >
                    Book / Enquire on WhatsApp
                  </a>
                </div>
              </div>

              {/* Clickable Slideshow Preview Card */}
              <div
                onClick={() => setModalGallery({ title: 'RAD Events Hall', images: BRANCH_IMAGES.events })}
                style={{
                  cursor: 'pointer',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.12)',
                  background: 'rgba(10, 25, 47, 0.5)',
                  position: 'relative',
                }}
              >
                <img
                  src={BRANCH_IMAGES.events[0]}
                  alt="RAD Events Hall"
                  style={{ width: '100%', height: '320px', objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 'auto 14px 14px 14px',
                    background: 'rgba(10, 25, 47, 0.78)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.16)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#FFFFFF' }}>View Slideshow</span>
                  <span style={{ fontSize: '12px', color: '#4FD1C5', fontWeight: 700 }}>
                    {BRANCH_IMAGES.events.length} Photos →
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* BRANCH 3: RAD TABLE WATER */}
        {(activeTab === 'all' || activeTab === 'water') && (
          <section style={glassCardStyle}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '36px', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <span style={badgeStyle}>Branch 03</span>
                  <h2 style={{ fontSize: '30px', fontWeight: 800, margin: '12px 0 8px 0', letterSpacing: '-0.02em' }}>
                    RAD TABLE WATER
                  </h2>
                </div>

                <p style={{ margin: 0, color: '#CBD5E1', fontSize: '15px', lineHeight: 1.65 }}>
                  There is a popular saying: Water is life. This prompted RAD Multi Concepts to envision factories where bottled and sachet water are produced to cater to your need for potable water.
                </p>
                <p style={{ margin: 0, color: '#CBD5E1', fontSize: '15px', lineHeight: 1.65 }}>
                  The factories are located in a clean and hygienic environment which meets international standards.
                </p>

                <div
                  style={{
                    padding: '14px 18px',
                    borderRadius: '12px',
                    background: 'rgba(79, 209, 197, 0.08)',
                    border: '1px solid rgba(79, 209, 197, 0.25)',
                    fontSize: '14px',
                    color: '#FFFFFF',
                  }}
                >
                  <span style={{ color: '#4FD1C5', fontWeight: 700 }}>NAFDAC Registration No.: </span>
                  A1-104725L
                </div>

                <p style={{ margin: 0, color: '#CBD5E1', fontSize: '15px', lineHeight: 1.65 }}>
                  RAD Table Water is available for your household and party needs. Place your orders and they will be delivered to your doorstep by our efficient and ever-ready vans.
                </p>

                <p style={{ margin: 0, color: '#CBD5E1', fontSize: '14px', lineHeight: 1.6 }}>
                  <strong style={{ color: '#FFFFFF' }}>Address:</strong> Road B, No. 1, Gbagi Estate, Akobo - Ojuirin, Ibadan
                </p>

                <div style={{ paddingTop: '6px' }}>
                  <p style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#CBD5E1', fontWeight: 600 }}>
                    To place your orders or become our distributor, contact:
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                    <a href="tel:08033338784" style={phonePillStyle}>Call 08033338784</a>
                    <a href="tel:08022286180" style={phonePillStyle}>Call 08022286180</a>
                  </div>
                  <a
                    href="https://wa.me/2348023201518?text=Hello%2C%20I%20would%20like%20to%20place%20an%20order%20for%20RAD%20Table%20Water%20or%20enquire%20about%20distributorship."
                    target="_blank"
                    rel="noopener noreferrer"
                    style={primaryBtnStyle}
                  >
                    Order via WhatsApp (08023201518)
                  </a>
                </div>
              </div>

              {/* Clickable Slideshow Preview Card */}
              <div
                onClick={() => setModalGallery({ title: 'RAD Table Water', images: BRANCH_IMAGES.water })}
                style={{
                  cursor: 'pointer',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.12)',
                  background: 'rgba(10, 25, 47, 0.5)',
                  position: 'relative',
                }}
              >
                <img
                  src={BRANCH_IMAGES.water[0]}
                  alt="RAD Table Water"
                  style={{ width: '100%', height: '320px', objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 'auto 14px 14px 14px',
                    background: 'rgba(10, 25, 47, 0.78)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.16)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#FFFFFF' }}>View Slideshow</span>
                  <span style={{ fontSize: '12px', color: '#4FD1C5', fontWeight: 700 }}>
                    {BRANCH_IMAGES.water.length} Photos →
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer
        style={{
          maxWidth: '1160px',
          margin: '72px auto 0 auto',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          textAlign: 'center',
          color: '#94A3B8',
          fontSize: '12px',
          letterSpacing: '0.04em',
        }}
      >
        © 2026 RAD MULTI CONCEPTS. ALL RIGHTS RESERVED.
      </footer>

      {/* Active Slideshow Lightbox Modal */}
      {modalGallery && (
        <ImageSlideshow
          title={modalGallery.title}
          images={modalGallery.images}
          onClose={() => setModalGallery(null)}
        />
      )}
    </main>
  );
}
