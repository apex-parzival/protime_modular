import React from 'react';
import aiSuggestionsImg from '../assets/ai_suggestions.png';
import calendarSyncImg from '../assets/calendar_sync.png';
import homeDashboardImg from '../assets/home_dashboard.png';

const FeatureCard = ({ title, body, image, icon }) => (
  <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
    <div className="aspect-w-16 aspect-h-9 w-full overflow-hidden">
      <img 
        src={image} 
        alt={title}
        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
    <div className="p-6">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 flex items-center justify-center text-white text-lg">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
      </div>
      <p className="text-gray-600 dark:text-gray-300 text-sm">{body}</p>
    </div>
  </div>
);

const features = [
  {
    title: "AI-Powered Suggestions",
    body: "Get personalized meal recommendations based on your schedule and preferences.",
    icon: "🤖",
    image: aiSuggestionsImg
  },
  {
    title: "Smart Calendar Sync",
    body: "Your meals automatically adjust based on your daily schedule changes.",
    icon: "🗓️",
    image: calendarSyncImg
  },
  {
    title: "Personalized Dashboard",
    body: "Track your nutrition and meal plans in one convenient place.",
    icon: "📊",
    image: homeDashboardImg
  }
];

export default function Features() {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">How PROTIME Works</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Smart meal planning that adapts to your busy schedule
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              title={feature.title}
              body={feature.body}
              icon={feature.icon}
              image={feature.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
