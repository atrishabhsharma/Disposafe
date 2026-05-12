import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { StatsBand } from '@/components/sections/StatsBand';
import { CategoryGrid } from '@/components/sections/CategoryGrid';
import { FeaturedProduct } from '@/components/sections/FeaturedProduct';
import { CertBand } from '@/components/sections/CertBand';
import { GlobalReach } from '@/components/sections/GlobalReach';
import { CTABand } from '@/components/sections/CTABand';

export const metadata: Metadata = {
  title: 'Disposafe — Medical Device Manufacturer | ISO 13485 · FDA 510(k) · CE Marked',
  description:
    'Disposafe Health and Life Care Ltd manufactures precision disposable medical devices at our Faridabad, India facility. Trusted by healthcare providers in 40+ countries.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <CategoryGrid />
      <FeaturedProduct />
      <CertBand />
      <GlobalReach />
      <CTABand />
    </>
  );
}
