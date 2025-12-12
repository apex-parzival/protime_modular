import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#050012] text-gray-300 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 flex items-center justify-center text-white">P</div>
          <div>
            <div className="font-semibold">PROTIME</div>
            <div className="text-xs text-gray-500">Eat Smart. Train Fast. Manage Time.</div>
          </div>
        </div>
        <div className="text-sm text-gray-500">Made with ♥ for the hackathon. Pitch-ready and export-friendly.</div>
      </div>
    </footer>
  );
}
