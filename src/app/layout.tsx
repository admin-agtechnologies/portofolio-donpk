// src/app/layout.tsx — HENDRIX PENKA
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import "@/styles/global.css";
import type { Metadata, Viewport } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Inter, JetBrains_Mono } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Hendrix Penka | Ingenieure Mobile & Fullstack | Flutter - React Native - Next.js",
  description: "Portfolio de Hendrix Penka, ingenieure Mobile et Fullstack specialisee en Flutter, React Native et Next.js. Competente en IA appliquee et securite des systemes d'information.",
  keywords: [
    "Ingenieure Mobile",
    "Fullstack Developer",
    "Hendrix Penka",
    "Flutter",
    "React Native",
    "Next.js",
    "Spring Boot",
    "ENSPY",
    "Cameroun",
    "Machine Learning",
    "Deep Learning",
    "Mobile Development",
  ],
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: "Hendrix Penka | Ingenieure Mobile & Fullstack",
    description: "Applications mobiles robustes et solutions web modernes — Flutter, React Native, Next.js, IA Appliquee.",
    siteName: "Portfolio Hendrix Penka",
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0f' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${jetbrainsMono.variable} bg-light-background dark:bg-dark-background`} suppressHydrationWarning>
      <body className="bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text font-sans min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <Header />
            <main>
              {children}
            </main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
