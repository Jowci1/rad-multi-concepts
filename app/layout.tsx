import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'RAD Multi Concepts | Shopping Centres, Events Hall & Table Water',
  description: 'Global service provider in Nigeria offering RAD Shopping Centres, RAD Events Hall, and RAD Table Water.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ scrollBehavior: 'smooth' }}>
      <body style={{ margin: 0, padding: 0, backgroundColor: '#0A192F' }}>
        {children}
      </body>
    </html>
  );
}
