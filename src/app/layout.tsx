import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
});

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
});

const jetbrains = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Edinburgh IELTS Studio',
  description:
    'Integrated IELTS Listening, Reading, Writing & Speaking LMS with adaptive feedback and Edinburgh glass design.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f2ede2',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${jakarta.variable} ${cormorant.variable} ${jetbrains.variable} h-full`}
    >
      <body className="font-sans antialiased selection:bg-[#d4a373]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
