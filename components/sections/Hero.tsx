'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const stats = [
  { value: '40+', label: 'Countries' },
  { value: '200+', label: 'SKUs' },
  { value: 'ISO 13485', label: 'Certified' },
  { value: 'FDA 510(k)', label: 'Cleared' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: '100vh' }}>

      {/* ── Full-bleed background video ── */}
      <video
        src="/Dissection_video_showing_IV_cath…_202605102058.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0" style={{
        zIndex: 1,
        background: 'linear-gradient(to right, rgba(6,14,26,0.80) 0%, rgba(6,14,26,0.60) 50%, rgba(6,14,26,0.25) 100%)',
      }} />

      {/* Bottom fade to white (for smooth transition into next section) */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none" style={{
        zIndex: 2,
        background: 'linear-gradient(to bottom, transparent, rgba(6,14,26,0.6))',
      }} />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center" style={{ minHeight: '100vh' }}>
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.1 }}
          className="flex flex-col gap-7 max-w-2xl pt-32 pb-24"
        >
          {/* H1 */}
          <motion.h1 variants={fadeUp}
            className="font-heading font-extrabold leading-[0.92]"
            style={{ fontSize: 'clamp(48px, 6vw, 88px)', color: '#FFFFFF', letterSpacing: '-0.02em' }}>
            Precision Medical<br />
            <span style={{ WebkitTextStroke: '2px #12B3D8', color: 'transparent' }}>Devices</span>
            <br />
            <span style={{ color: '#FFFFFF' }}>for the World</span>
          </motion.h1>

          {/* Body */}
          <motion.p variants={fadeUp}
            style={{ fontSize: '17px', lineHeight: 1.75, color: 'rgba(255,255,255,0.72)', maxWidth: '560px' }}>
            Supplying hospitals, distributors and OEM partners across 40+ countries from our ISO 13485-certified facility in Faridabad, India.
          </motion.p>

          {/* Single CTA + text link */}
          <motion.div variants={fadeUp} className="flex items-center gap-6">
            <Button variant="primary" size="lg" href="/products">
              Explore Products →
            </Button>
            <Link href="/contact"
              className="text-sm font-medium hover:underline underline-offset-4 transition-colors"
              style={{ color: 'rgba(255,255,255,0.6)' }}>
              Request a Quote
            </Link>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
