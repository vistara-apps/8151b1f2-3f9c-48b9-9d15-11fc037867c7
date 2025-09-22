import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'TradeWeaver AI - Weave Profit with AI Trading Strategies',
  description: 'Discover, copy, and manage AI-generated trading strategies. Earn rewards for successful strategies on Base.',
  openGraph: {
    title: 'TradeWeaver AI',
    description: 'Weave Profit with AI Trading Strategies',
    images: ['/og-image.png'],
  },
  other: {
    'fc:frame': 'vNext',
    'fc:frame:image': '/og-image.png',
    'fc:frame:button:1': 'View Strategies',
    'fc:frame:button:1:action': 'post',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="app-shell">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
