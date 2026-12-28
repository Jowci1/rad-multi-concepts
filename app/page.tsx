"use client";
import React, { useState, useEffect } from 'react';

// Image paths matching /public/shopping-centres, /events-hall, /table-water
const BRANCH_IMAGES: Record<BranchId, string[]> = {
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

type BranchId = 'shopping' | 'events' | 'water';

interface BranchData {
  id: BranchId;
  name: string;
  tagline: string;
  summary: string[];
  featuresHeading: string;
  features: string[];
  extraNote?: string;
  nafdac?: string;
  address?: string;
  contactIntro: string;
  phones: string[];
  whatsappNumber: string;
  whatsappLabel: string;
  whatsappMessage: string;
}

const BRANCHES: Record<BranchId, BranchData> = {
  shopping: {
    id: 'shopping',
    name: 'RAD Shopping Centres',
    tagline: '24 standard shops & 8 spacious offices along Akobo–Ojuirin, Ibadan.',
    summary: [
      'RAD Multi Concepts is an all-encompassing outfit designed to cater to the needs of discerning customers.',
      'In fulfilling this mission, RAD Multi Concepts has established a modern shopping centre for prospective businessmen and women who seek a place where they can enjoy booming patronage.',
    ],
    featuresHeading: 'Inside the centre',
    features: [
      '24 standard shops',
      '8 spacious offices',
      '24/7 active CCTV cameras',
      'Big parking space for convenience',
      'Other conveniences',
    ],
    extraNote:
      'The centre is located opposite the main road of Akobo – Ojuirin Ibadan, making the shopping centre conspicuous to customers.',
    contactIntro: 'For any information on the RAD Shopping Centre, contact Seun:',
    phones: ['08060803939'],
    whatsappNumber: '2348060803939',
    whatsappLabel: 'WhatsApp Seun',
    whatsappMessage:
      'Hello Seun, I would like to make an enquiry about RAD Shopping Centres.',
  },
  events: {
    id: 'events',
    name: 'RAD Events Hall',
    tagline: '300-seat air-conditioned hall for weddings, birthdays and gatherings.',
    summary: [
      'RAD Events Hall is located in a serene environment for your occasions – weddings, birthdays, etc.',
      'It is designed for patrons whose goal is peace of mind.',
    ],
    featuresHeading: 'Why choose RAD Events Hall',
    features: [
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
    ],
    extraNote: 'All these features and many more come at relatively affordable prices.',
    contactIntro: 'For any enquiries, please contact the following numbers:',
    phones: ['08023201518', '08033338784', '08039123511', '08033378554'],
    whatsappNumber: '2348023201518',
    whatsappLabel: 'Book on WhatsApp',
    whatsappMessage:
      'Hello, I would like to book or enquire about RAD Events Hall.',
  },
  water: {
    id: 'water',
    name: 'RAD Table Water',
    tagline: 'NAFDAC-registered bottled and sachet water delivered to your doorstep.',
    summary: [
      'There is a popular saying: Water is life. This prompted RAD Multi Concepts to envision factories where bottled and sachet water are produced to cater to your need for potable water.',
      'The factories are located in a clean and hygienic environment which meets international standards.',
      'RAD Table Water is available for your household and party needs. Place your orders and they will be delivered to your doorstep by our efficient and ever-ready vans.',
    ],
    featuresHeading: 'Factory standard',
    features: [
      'Bottled & sachet water production',
      'Clean, hygienic factory environment',
      'Household & party supply',
      'Doorstep van delivery',
      'Distributorship available',
    ],
    nafdac: 'A1-104725L',
    address: 'Road B, No. 1, Gbagi Estate, Akobo - Ojuirin, Ibadan',
    contactIntro: 'To place your orders or become our distributor, contact:',
    phones: ['08033338784', '08022286180'],
    whatsappNumber: '2348023201518',
    whatsappLabel: 'Order on WhatsApp (08023201518)',
    whatsappMessage:
      'Hello, I would like to place an order for RAD Table Water or enquire about distributorship.',
  },
};

export default function Home() {
  const [selectedBranch, setSelectedBranch] = useState<BranchId | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  // Reset slideshow when opening a different branch
  const openBranch = (id: BranchId) => {
    setSelectedBranch(id);
    setSlideIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keyboard navigation when viewing a branch slideshow
  useEffect(() => {
    if (!selectedBranch) return;
    const total = BRANCH_IMAGES[selectedBranch].length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedBranch(null);
      if (e.key === 'ArrowRight') setSlideIndex((i) => (i + 1) % total);
      if (e.key === 'ArrowLeft') setSlideIndex((i) => (i - 1 + total) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedBranch]);

  const active = selectedBranch ? BRANCHES[selectedBranch] : null;
  const activeImages = selectedBranch ? BRANCH_IMAGES[selectedBranch] : [];

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#F1F5F9',
        color: '#0F172A',
        fontFamily: '"Radio Canada Big", -apple-system, BlinkMacSystemFont, sans-serif',
        WebkitFontSmoothing: 'antialiased',
        paddingBottom: '72px',
      }}
    >
      {/* Frosted Glass Top Navigation */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          backgroundColor: 'rgba(241, 245, 249, 0.72)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '16px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <button
            onClick={() => setSelectedBranch(null)}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              fontFamily: '"Bricolage Grotesque", sans-serif',
              fontSize: '20px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: '#0F172A',
            }}
          >
            RAD Multi Concepts
          </button>

          <nav style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {(
              [
                { id: 'shopping', label: 'Shopping Centres' },
                { id: 'events', label: 'Events Hall' },
                { id: 'water', label: 'Table Water' },
              ] as { id: BranchId; label: string }[]
            ).map((item) => {
              const isCurrent = selectedBranch === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => openBranch(item.id)}
                  style={{
                    padding: '10px 16px',
                    minHeight: '44px',
                    borderRadius: '10px',
                    border: isCurrent
                      ? '1px solid #0F172A'
                      : '1px solid rgba(15, 23, 42, 0.1)',
                    backgroundColor: isCurrent
                      ? '#0F172A'
                      : 'rgba(255, 255, 255, 0.65)',
                    color: isCurrent ? '#FFFFFF' : '#0F172A',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'transform 160ms ease, background-color 160ms ease',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px 0 24px' }}>
        {/* ================= HOME VIEW (CLEAN, NO DETAILS UNTIL CLICKED) ================= */}
        {!active ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '56px' }}>
            {/* Editorial Hero */}
            <section
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '32px',
                alignItems: 'end',
              }}
            >
              <div>
                <h1
                  style={{
                    fontFamily: '"Bricolage Grotesque", sans-serif',
                    fontSize: 'clamp(36px, 5.5vw, 62px)',
                    fontWeight: 800,
                    lineHeight: 1.02,
                    letterSpacing: '-0.03em',
                    margin: '0 0 20px 0',
                    color: '#0F172A',
                    maxWidth: '16ch',
                  }}
                >
                  Three businesses in Ibadan, built for daily value.
                </h1>
                <p
                  style={{
                    fontSize: '17px',
                    lineHeight: 1.55,
                    color: '#334155',
                    maxWidth: '58ch',
                    margin: 0,
                  }}
                >
                  Select a division below to explore photos, features, and direct WhatsApp or phone booking.
                </p>
              </div>

              {/* Frosted Glass About Card */}
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.72)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.9)',
                  borderRadius: '20px',
                  padding: '28px',
                  boxShadow: '0 12px 32px rgba(15, 23, 42, 0.06)',
                }}
              >
                <h2
                  style={{
                    fontFamily: '"Bricolage Grotesque", sans-serif',
                    fontSize: '19px',
                    fontWeight: 700,
                    margin: '0 0 12px 0',
                    color: '#0F172A',
                  }}
                >
                  Welcoming you to RAD Multi Concepts
                </h2>
                <p style={{ margin: '0 0 10px 0', fontSize: '15px', lineHeight: 1.6, color: '#334155' }}>
                  RAD Multi Concepts is a global service provider headquartered in Nigeria, poised to deliver unique products and services for the optimum enjoyment of its customers.
                </p>
                <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: '#0F172A', fontWeight: 600 }}>
                  It is our primary objective to always seek maximum value for every dime you spend at RAD Multi Concepts.
                </p>
              </div>
            </section>

            {/* 3 Glassmorphic Division Cards (Full details reveal on click) */}
            <section
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '24px',
              }}
            >
              {(['shopping', 'events', 'water'] as BranchId[]).map((id) => {
                const branch = BRANCHES[id];
                const cover = BRANCH_IMAGES[id][0];
                const count = BRANCH_IMAGES[id].length;

                return (
                  <button
                    key={id}
                    onClick={() => openBranch(id)}
                    style={{
                      position: 'relative',
                      borderRadius: '22px',
                      overflow: 'hidden',
                      border: '1px solid rgba(255, 255, 255, 0.85)',
                      padding: 0,
                      textAlign: 'left',
                      cursor: 'pointer',
                      height: '440px',
                      backgroundColor: '#CBD5E1',
                      boxShadow: '0 16px 40px rgba(15, 23, 42, 0.1)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                    }}
                  >
                    <img
                      src={cover}
                      alt={branch.name}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />

                    {/* Real Frosted Glass Panel sitting over the photograph */}
                    <div
                      style={{
                        position: 'relative',
                        margin: '16px',
                        padding: '22px',
                        borderRadius: '16px',
                        backgroundColor: 'rgba(255, 255, 255, 0.72)',
                        backdropFilter: 'blur(22px)',
                        WebkitBackdropFilter: 'blur(22px)',
                        border: '1px solid rgba(255, 255, 255, 0.85)',
                        color: '#0F172A',
                      }}
                    >
                      <h3
                        style={{
                          fontFamily: '"Bricolage Grotesque", sans-serif',
                          fontSize: '24px',
                          fontWeight: 800,
                          letterSpacing: '-0.02em',
                          margin: '0 0 6px 0',
                          color: '#0F172A',
                        }}
                      >
                        {branch.name}
                      </h3>
                      <p
                        style={{
                          margin: '0 0 16px 0',
                          fontSize: '14.5px',
                          lineHeight: 1.45,
                          color: '#1E293B',
                        }}
                      >
                        {branch.tagline}
                      </p>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '14px',
                          fontWeight: 700,
                          color: '#0F766E',
                        }}
                      >
                        <span>Explore details &amp; photos</span>
                        <span>{count} photos →</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </section>
          </div>
        ) : (
          /* ================= SELECTED BRANCH DETAIL VIEW ================= */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <button
              onClick={() => setSelectedBranch(null)}
              style={{
                alignSelf: 'flex-start',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                minHeight: '44px',
                padding: '10px 18px',
                borderRadius: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(15, 23, 42, 0.12)',
                color: '#0F172A',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              ← Back to all divisions
            </button>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '32px',
                alignItems: 'start',
              }}
            >
              {/* Interactive Slideshow */}
              <div
                style={{
                  borderRadius: '22px',
                  overflow: 'hidden',
                  backgroundColor: 'rgba(255, 255, 255, 0.78)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.9)',
                  padding: '14px',
                  boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    aspectRatio: '4 / 3',
                    backgroundColor: '#E2E8F0',
                  }}
                >
                  <img
                    src={activeImages[slideIndex]}
                    alt={`${active.name} photo ${slideIndex + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />

                  <button
                    onClick={() =>
                      setSlideIndex((i) => (i - 1 + activeImages.length) % activeImages.length)
                    }
                    aria-label="Previous photo"
                    style={{
                      position: 'absolute',
                      left: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      border: '1px solid rgba(255,255,255,0.6)',
                      backgroundColor: 'rgba(255, 255, 255, 0.78)',
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      color: '#0F172A',
                      fontSize: '20px',
                      cursor: 'pointer',
                    }}
                  >
                    ‹
                  </button>

                  <button
                    onClick={() => setSlideIndex((i) => (i + 1) % activeImages.length)}
                    aria-label="Next photo"
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      border: '1px solid rgba(255,255,255,0.6)',
                      backgroundColor: 'rgba(255, 255, 255, 0.78)',
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      color: '#0F172A',
                      fontSize: '20px',
                      cursor: 'pointer',
                    }}
                  >
                    ›
                  </button>
                </div>

                {/* Thumbnail Strip */}
                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    marginTop: '12px',
                    overflowX: 'auto',
                    paddingBottom: '4px',
                  }}
                >
                  {activeImages.map((src, idx) => (
                    <button
                      key={src}
                      onClick={() => setSlideIndex(idx)}
                      style={{
                        flexShrink: 0,
                        width: '68px',
                        height: '52px',
                        padding: 0,
                        borderRadius: '8px',
                        overflow: 'hidden',
                        border:
                          idx === slideIndex
                            ? '2px solid #0D9488'
                            : '2px solid transparent',
                        opacity: idx === slideIndex ? 1 : 0.65,
                        cursor: 'pointer',
                      }}
                    >
                      <img
                        src={src}
                        alt={`Thumbnail ${idx + 1}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Frosted Glass Details Panel */}
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.82)',
                  backdropFilter: 'blur(22px)',
                  WebkitBackdropFilter: 'blur(22px)',
                  border: '1px solid rgba(255, 255, 255, 0.95)',
                  borderRadius: '22px',
                  padding: '32px',
                  boxShadow: '0 16px 40px rgba(15, 23, 42, 0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '22px',
                }}
              >
                <h1
                  style={{
                    fontFamily: '"Bricolage Grotesque", sans-serif',
                    fontSize: 'clamp(28px, 4vw, 38px)',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    margin: 0,
                    color: '#0F172A',
                  }}
                >
                  {active.name}
                </h1>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: '#334155', fontSize: '16px', lineHeight: 1.6 }}>
                  {active.summary.map((line, idx) => (
                    <p key={idx} style={{ margin: 0 }}>{line}</p>
                  ))}
                </div>

                {active.nafdac && (
                  <div
                    style={{
                      padding: '14px 18px',
                      borderRadius: '12px',
                      backgroundColor: '#CCFBF1',
                      color: '#115E59',
                      fontSize: '15px',
                      fontWeight: 600,
                    }}
                  >
                    NAFDAC Registration No.: {active.nafdac}
                  </div>
                )}

                <div>
                  <h2
                    style={{
                      fontFamily: '"Bricolage Grotesque", sans-serif',
                      fontSize: '17px',
                      fontWeight: 700,
                      margin: '0 0 12px 0',
                      color: '#0F172A',
                    }}
                  >
                    {active.featuresHeading}
                  </h2>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: '20px',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: '8px 20px',
                      color: '#1E293B',
                      fontSize: '15px',
                      lineHeight: 1.5,
                    }}
                  >
                    {active.features.map((feat, i) => (
                      <li key={i}>{feat}</li>
                    ))}
                  </ul>
                </div>

                {active.extraNote && (
                  <p style={{ margin: 0, color: '#334155', fontSize: '15px', lineHeight: 1.6 }}>
                    {active.extraNote}
                  </p>
                )}

                {active.address && (
                  <p style={{ margin: 0, color: '#0F172A', fontSize: '15px', lineHeight: 1.5 }}>
                    <strong>Address:</strong> {active.address}
                  </p>
                )}

                {/* Direct Contact Actions */}
                <div
                  style={{
                    paddingTop: '18px',
                    borderTop: '1px solid rgba(15, 23, 42, 0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <p style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: '#334155' }}>
                    {active.contactIntro}
                  </p>

                  <a
                    href={`https://wa.me/${active.whatsappNumber}?text=${encodeURIComponent(
                      active.whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minHeight: '48px',
                      padding: '12px 24px',
                      borderRadius: '12px',
                      backgroundColor: '#0D9488',
                      color: '#FFFFFF',
                      fontSize: '15px',
                      fontWeight: 700,
                      textDecoration: 'none',
                    }}
                  >
                    {active.whatsappLabel}
                  </a>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {active.phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          minHeight: '44px',
                          padding: '10px 16px',
                          borderRadius: '10px',
                          backgroundColor: '#FFFFFF',
                          border: '1px solid rgba(15, 23, 42, 0.14)',
                          color: '#0F172A',
                          fontSize: '14px',
                          fontWeight: 600,
                          textDecoration: 'none',
                        }}
                      >
                        Call {num}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer
        style={{
          maxWidth: '1280px',
          margin: '72px auto 0 auto',
          padding: '24px 24px 0 24px',
          borderTop: '1px solid rgba(15, 23, 42, 0.08)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '12px',
          fontSize: '13px',
          color: '#475569',
        }}
      >
        <span>© 2026 RAD Multi Concepts. All rights reserved.</span>
        <span>Akobo – Ojuirin, Ibadan, Nigeria</span>
      </footer>
    </div>
  );
}
