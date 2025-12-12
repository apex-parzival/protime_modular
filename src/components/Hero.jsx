import React, { useState } from 'react';
import { Badge } from './ui';
import MockPhone from './MockPhone';

// Mock data for the app
const mockFeatures = [
  { id: 1, title: 'Smart Meal Planning', description: 'Get personalized meal suggestions based on your schedule' },
  { id: 2, title: 'Quick Recipes', description: '2/5/10 minute recipes for when you\'re in a hurry' },
  { id: 3, title: 'Calendar Sync', description: 'Automatically adjust meal plans when your schedule changes' },
];

// Mock function for demo button
const handleDemoClick = () => {
  alert('🚀 Launching interactive demo...');
  // Here you would typically open a modal or navigate to a demo page
};

// Mock function for download button
const handleDownloadPitch = () => {
  alert('📥 Downloading pitch deck...');
  // This would typically trigger a file download
};

export default function Hero() {
  const [activeFeature, setActiveFeature] = useState(1);

  return (
    <section className="w-full py-16 md:py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1">
          <Badge>Hackathon: Education · Health · Fitness</Badge>
          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500 dark:from-purple-400 dark:to-blue-400">
            PROTIME — Eat Smart. Train Fast. Manage Time.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl">
            AI-first app that recommends protein-rich meals based on your real schedule. 
            Instant 2/5/10 min suggestions, calendar sync, and running-late recalculation.
          </p>
          
          {/* Features List */}
          <div className="mt-8 space-y-4">
            {mockFeatures.map((feature) => (
              <div 
                key={feature.id}
                onClick={() => setActiveFeature(feature.id)}
                className={`p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                  activeFeature === feature.id 
                    ? 'bg-purple-50 dark:bg-gray-800 border-l-4 border-purple-500' 
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'
                }`}
              >
                <h3 className="font-semibold text-gray-900 dark:text-white">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <button 
              onClick={handleDemoClick}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 text-white font-semibold hover:opacity-90 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              🚀 Live Demo
            </button>
            <button 
              onClick={handleDownloadPitch}
              className="px-6 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-medium hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors"
            >
              📥 Download Pitch
            </button>
          </div>
        </div>

        {/* App Preview */}
        <div className="flex-1 w-full max-w-md">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-2 shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="w-full aspect-[9/16] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-900">
              <MockPhone />
            </div>
          </div>
          
          {/* Feature Indicator */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {activeFeature === 1 && '📅 Smart scheduling for your meals'}
              {activeFeature === 2 && '⚡ Quick recipes for busy schedules'}
              {activeFeature === 3 && '🔄 Syncs with your calendar automatically'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
