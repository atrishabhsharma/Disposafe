import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Privacy Policy' };
export default function PrivacyPage() {
  return (
    <div className="pt-36 pb-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      <h1 className="font-heading font-bold text-3xl mb-6">Privacy Policy</h1>
      <p className="text-sm leading-relaxed" style={{color:"#52707F"}}>Privacy policy content for Disposafe Health and Life Care Ltd will appear here.</p>
    </div>
  );
}
