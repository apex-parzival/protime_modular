import React from 'react';
import { LogoNeon, LogoGradient, Logo3D } from './Logos';

export default function LogoGallery() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h2 className="text-2xl font-bold">Logos & Assets</h2>
      <p className="text-gray-500 mt-2">Three variants ready for presentations and icons.</p>
      <div className="mt-6 flex gap-6 items-center">
        <div className="p-6 rounded-xl bg-white/5 text-center">
          <div className="mb-3">Neon</div>
          <div className="w-48 h-48 mx-auto"><LogoNeon size={160} /></div>
        </div>
        <div className="p-6 rounded-xl bg-white/5 text-center">
          <div className="mb-3">Gradient</div>
          <div className="w-48 h-48 mx-auto"><LogoGradient size={160} /></div>
        </div>
        <div className="p-6 rounded-xl bg-white/5 text-center">
          <div className="mb-3">3D Minimal</div>
          <div className="w-48 h-48 mx-auto"><Logo3D size={160} /></div>
        </div>
      </div>
      <div className="mt-6 text-sm text-gray-400">Tip: Run <code>npm run export-svgs</code> to copy SVGs to <code>/public/assets</code> for easy exporting.</div>
    </section>
  );
}
