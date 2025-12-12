import React from 'react';
import MockPhone from './MockPhone';

export default function ScreensSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h2 className="text-2xl font-bold">Design & Screens</h2>
      <p className="text-gray-500 mt-2">Pitch-ready mockups to show judges how the app works visually.</p>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <div className="rounded-lg p-4 bg-white/5">
          <div className="h-56 rounded-md overflow-hidden border border-white/6"><MockPhone /></div>
          <div className="mt-3 font-semibold">Home Dashboard</div>
          <div className="text-sm text-gray-300">Protein ring, quick actions and upcoming slots.</div>
        </div>
        <div className="rounded-lg p-4 bg-white/5">
          <div className="h-56 rounded-md overflow-hidden border border-white/6 flex items-center justify-center">
            <div className="text-gray-300">Calendar Sync
              <div className="text-xs text-gray-400">Shows free slots highlighted</div>
            </div>
          </div>
          <div className="mt-3 font-semibold">Calendar Sync</div>
          <div className="text-sm text-gray-300">Detects empty windows for meals.</div>
        </div>
        <div className="rounded-lg p-4 bg-white/5">
          <div className="h-56 rounded-md overflow-hidden border border-white/6 flex items-center justify-center">AI Meal Suggestions</div>
          <div className="mt-3 font-semibold">AI Suggestions</div>
          <div className="text-sm text-gray-300">Adaptive recipes: 2/5/10 minute options.</div>
        </div>
      </div>
    </section>
  );
}
