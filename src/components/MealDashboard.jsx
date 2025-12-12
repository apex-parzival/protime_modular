// src/components/MealDashboard.jsx
import React, { useState, useEffect } from 'react';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';

const MealDashboard = () => {
  const [meals, setMeals] = useState([]);
  const [waterIntake, setWaterIntake] = useState(0);
  const [proteinIntake, setProteinIntake] = useState(0);
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [activeTab, setActiveTab] = useState('today');

  // Dummy data for demo
  const dummyMeals = [
    { id: 1, name: 'Breakfast', time: '08:00 AM', type: 'eaten', calories: 450, protein: 20 },
    { id: 2, name: 'Lunch', time: '01:00 PM', type: 'missed', calories: 0, protein: 0 },
    { id: 3, name: 'Snack', time: '04:30 PM', type: 'rescheduled', newTime: '05:00 PM', calories: 200, protein: 5 },
    { id: 4, name: 'Dinner', time: '08:00 PM', type: 'scheduled', calories: 600, protein: 30 }
  ];

  const dummyAiSuggestions = [
    { id: 1, text: 'Consider adding more leafy greens to your dinner', type: 'nutrition' },
    { id: 2, text: 'Your protein intake is low. Try adding a protein shake', type: 'protein' },
    { id: 3, text: 'You\'re doing great with water intake today!', type: 'hydration' }
  ];

  useEffect(() => {
    // In a real app, fetch from Firestore
    setMeals(dummyMeals);
    setWaterIntake(5); // 5 glasses
    setProteinIntake(55); // 55g
    setAiSuggestions(dummyAiSuggestions);
  }, []);

  const handleMealAction = (mealId, action) => {
    // In a real app, update Firestore
    console.log(`Meal ${mealId}: ${action}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column - Meal Tracking */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Today's Meals</h2>
            <div className="space-y-4">
              {meals.map((meal) => (
                <div key={meal.id} className="border-b border-gray-200 dark:border-gray-700 pb-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white">{meal.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {meal.time} {meal.newTime && `→ ${meal.newTime}`}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      {meal.type === 'eaten' && (
                        <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          Eaten
                        </span>
                      )}
                      {meal.type === 'missed' && (
                        <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                          Missed
                        </span>
                      )}
                      {meal.type === 'rescheduled' && (
                        <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                          Rescheduled
                        </span>
                      )}
                      {meal.type === 'scheduled' && (
                        <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                          Upcoming
                        </span>
                      )}
                    </div>
                  </div>
                  {meal.calories > 0 && (
                    <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                      {meal.calories} kcal • {meal.protein}g protein
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Water Intake */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="font-medium text-gray-900 dark:text-white mb-4">Water Intake</h3>
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="3"
                    />
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="3"
                      strokeDasharray={`${(waterIntake / 8) * 100}, 100`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {waterIntake}/8
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">glasses</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Protein Intake */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="font-medium text-gray-900 dark:text-white mb-4">Protein Intake</h3>
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="3"
                    />
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="3"
                      strokeDasharray={`${(proteinIntake / 120) * 100}, 100`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      {proteinIntake}g
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">of 120g goal</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - AI Suggestions */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">AI Suggestions</h2>
            <div className="space-y-4">
              {aiSuggestions.map((suggestion) => (
                <div
                  key={suggestion.id}
                  className="p-4 rounded-lg border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 pt-0.5">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-gray-800 dark:text-gray-200">{suggestion.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h3 className="font-medium text-gray-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 text-sm font-medium text-left text-white bg-purple-600 rounded-md hover:bg-purple-700">
                Log a Meal
              </button>
              <button className="w-full px-4 py-2 text-sm font-medium text-left text-white bg-blue-600 rounded-md hover:bg-blue-700">
                Add Water
              </button>
              <button className="w-full px-4 py-2 text-sm font-medium text-left text-white bg-green-600 rounded-md hover:bg-green-700">
                Generate Meal Plan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealDashboard;