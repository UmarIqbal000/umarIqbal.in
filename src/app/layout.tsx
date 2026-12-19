import type { Metadata } from 'next';
import React from 'react';
import { siteMeta } from '@content/site';
import { SiteNav } from '@/components/SiteNav';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteMeta.url),
  title: {
    default: siteMeta.title,
    template: '%s | Umar Iqbal',
  },
  description: siteMeta.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteMeta.url,
    title: siteMeta.title,
    description: siteMeta.description,
    siteName: siteMeta.name,
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Umar Iqbal: AI products and research systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteMeta.title,
    description: siteMeta.description,
    images: ['/og.png'],
  },
  icons: {
    icon: '/favicon.png',
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteMeta.name,
  url: siteMeta.url,
  email: `mailto:${siteMeta.email}`,
  jobTitle: 'Data science student, founder and researcher',
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: siteMeta.university,
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Greater Noida',
    addressCountry: 'IN',
  },
  sameAs: siteMeta.socials.map((s) => s.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--canvas)] text-ink antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
