import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';
import { 
  IconAlertTriangle, IconCircleCheck, 
  IconCircleX, IconInfoCircle 
} from '@tabler/icons-react';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'MifariRaw',
    template: '%s | MifariRaw'
  },
  
  description: 'Photography and visual stories. A collection of moments, places and perspectives through many lens.',

  keywords: ['MifariRaw', 'photographer', 'Mihai Rapa', 'photography', 'mifari.raw', 'stdio photography', 'concert photgraphy', 'street photography', 'editorial', 'studio'],

  authors: [{ name: 'Mihai Rapa' }],
  creator: 'MifariRaw',
  
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.mifairiraw.com',
    title: 'MifariRaw',
    description: 'Discover MifariRaw for [core offering/service]. High-quality [industry/product] designed to help you [key benefit].',
    siteName: 'MifariRaw',
    images: [
      {
        url: '/og-image.jpg', 
        width: 1200,
        height: 630,
        alt: 'MifariRaw Preview',
      },
    ],
  },

  icons: {
    icon: '/favicon.png',
    apple: '/apple-touch-icon.png',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = 'width=device-width, initial-scale=1';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-x-hidden`}
    >
      <body className='flex flex-col bg-black relative overflow-hidden overflow-x-hidden'>
        {/* <MobileNavbar /> */}
        <video
          autoPlay
          loop
          muted
          playsInline
          controls={false}
          disablePictureInPicture
          controlsList='nodownload nofullscreen noremoteplayback'
          className='absolute inset-0 w-full h-full object-cover'
        >
          <source src='/videos/hero.mp4' type='video/mp4' />
        </video>
        <div className='absolute inset-0 bg-black/50' />

        <div className='flex flex-col min-h-screen w-dvw overflow-x-hidden relative'>
          {children}

          <Toaster
            icons={{
              success: <IconCircleCheck color='green' size={20} />,
              info: <IconInfoCircle color='blue' size={20} />,
              warning: <IconAlertTriangle color='#dbac02' size={20} />,
              error: <IconCircleX color='red' size={20} />,
            }}
            toastOptions={{
              style: {
                fontSize: '16px'
              }
            }}
          />
        </div>
      </body>
    </html>
  );
}
