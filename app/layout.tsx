import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'RAD Multi Concepts — Shopping Centres, Events Hall & Table Water',
  description:
    'RAD Multi Concepts in Akobo-Ojuirin, Ibadan: 24-shop commercial centre, 300-seat events hall, and NAFDAC-registered table water.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ scrollBehavior: 'smooth' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Radio+Canada+Big:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: '#F1F5F9',
          color: '#0F172A',
          fontFamily: '"Radio Canada Big", -apple-system, BlinkMacSystemFont, sans-serif',
        }}
      >
        {children}
      </body>
    </html>
  );
}
