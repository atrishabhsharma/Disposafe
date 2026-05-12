import type { Metadata } from 'next';
import { Barlow_Condensed, IBM_Plex_Sans } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { EnquiryFloatingButton } from '@/components/layout/EnquiryFloatingButton';
import { EnquiryProvider } from '@/lib/context/enquiry-context';

const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const ibmPlex = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Disposafe Health and Life Care Ltd — Medical Device Manufacturer',
    template: '%s | Disposafe',
  },
  description:
    'ISO 13485 · FDA 510(k) · CE Marked disposable medical device manufacturer from India. Supplying hospitals and distributors in 40+ countries across vascular access, infusion, surgery, respiratory care, and more.',
  keywords: ['medical devices', 'IV cannula', 'disposable medical', 'ISO 13485', 'FDA 510k', 'CE marked', 'India manufacturer', 'OEM medical'],
  openGraph: {
    siteName: 'Disposafe Health and Life Care Ltd',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlow.variable} ${ibmPlex.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-dark">
        <EnquiryProvider>
          <div className="fixed top-0 left-0 right-0 z-50">
            <AnnouncementBar />
            <Navbar />
          </div>
          <main className="flex-1">{children}</main>
          <Footer />
          <EnquiryFloatingButton />
        </EnquiryProvider>
      </body>
    </html>
  );
}
