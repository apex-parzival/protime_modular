import React from 'react';

const MealCard = ({ title, time }) => (
  <div className="p-3 bg-white/6 rounded-lg flex items-center justify-between">
    <div>
      <div className="font-semibold">{title}</div>
      <div className="text-xs text-gray-300">{time} • ~18g protein</div>
    </div>
    <div className="flex gap-2">
      <button className="px-3 py-1 rounded-lg bg-white/10">Save</button>
      <button className="px-3 py-1 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 text-white">Use</button>
    </div>
  </div>
);

export default function MockPhone() {
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="w-64 bg-gradient-to-b from-white/4 to-white/3 rounded-3xl p-4 shadow-inner">
        <div className="h-12 flex items-center justify-between">
          <div className="w-8 h-8 rounded-lg bg-white/6" />
          <div className="text-sm text-white/80">09:41</div>
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-200">Daily Protein</div>
              <div className="text-3xl font-bold">112g / 140g</div>
            </div>
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 flex items-center justify-center text-white font-bold">80%</div>
          </div>

          <div className="mt-6 grid gap-3">
            <div className="flex gap-2">
              <button className="flex-1 py-2 rounded-lg bg-white/6">2 min</button>
              <button className="flex-1 py-2 rounded-lg bg-white/6">5 min</button>
              <button className="flex-1 py-2 rounded-lg bg-white/6">10 min</button>
            </div>

            <MealCard title="Protein Shake + Banana" time="2 min" />
            <MealCard title="Microwave Omelette" time="5 min" />
            <MealCard title="Quick Chicken Wrap" time="10 min" />
          </div>
        </div>
      </div>
    </div>
  );
}
