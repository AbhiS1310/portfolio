import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const manrope = localFont({
  src: '../../public/fonts/manrope.ttf',
  variable: '--font-manrope',
  display: 'swap',
  weight: '200 800',
});
export const metadata: Metadata = {
  metadataBase: new URL('https://abhis1310.github.io'),
  title: 'Abhishek Chaudhary — AI/ML Engineer',
  description: 'Abhishek Chaudhary is an AI/ML Engineer in Gurugram, India, building LLM agents, document and floor-plan analysis, and machine learning services.',
  authors: [{ name: 'Abhishek Chaudhary' }],
  alternates: { canonical: '/portfolio/' },
  openGraph: {
    title: 'Abhishek Chaudhary — AI/ML Engineer',
    description: 'AI/ML Engineer building LLM agents, document and floor-plan analysis, and machine learning services. See projects and experience.',
    type: 'website',
    url: '/portfolio/',
    images: [{ url: '/portfolio/og.png', width: 1200, height: 630, alt: 'Abhishek Chaudhary, AI/ML Engineer. I turn AI models into software people can use.' }],
  },
  twitter: { card: 'summary_large_image' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable}>
      <head><meta name="theme-color" content="#f8f7f3" /></head>
      <body>{children}</body>
    </html>
  );
}
