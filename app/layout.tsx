import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EcoPack AI - Sustainable Packaging Recommendations',
  description: 'AI-powered sustainable packaging recommendations',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
        <meta httpEquiv="Pragma" content="no-cache" />
        <meta httpEquiv="Expires" content="0" />
      </head>
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}

