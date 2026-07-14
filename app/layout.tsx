import type { Metadata } from 'next';
import { siteConfig } from './site-config';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'TeaTalks | Street-Level Cup Advertising Network',
    template: '%s | TeaTalks',
  },
  description: siteConfig.description,
  keywords: [
    'TeaTalks',
    'cup advertising',
    'street marketing',
    'hyperlocal advertising',
    'paper cup branding',
    'offline marketing',
    'QR campaign',
  ],
  authors: [{ name: siteConfig.founder.name }],
  creator: siteConfig.founder.name,
  openGraph: {
    title: 'TeaTalks | Street-Level Cup Advertising Network',
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TeaTalks | Street-Level Cup Advertising Network',
    description: siteConfig.description,
  },
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
