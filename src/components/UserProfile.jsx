import React from 'react';
import { useTheme } from '../context/ThemeContext';

const UserProfile = ({ user, onSignOut }) => {
  const { isDarkMode } = useTheme();

  // Dummy user data
  const dummyUser = {
    displayName: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    photoURL: 'https://randomuser.me/api/portraits/men/32.jpg',
    emailVerified: true,
    metadata: {
      creationTime: '2023-01-15T10:30:00Z',
      lastSignInTime: '2025-12-04T12:00:00Z',
    },
    stats: {
      tasksCompleted: 128,
      projects: 12,
      streak: 7,
    },
  };

  return (
    <div className={`p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}>
      <div className="flex flex-col items-center mb-6">
        <img 
          src={dummyUser.photoURL} 
          alt={dummyUser.displayName} 
          className="w-24 h-24 rounded-full border-4 border-purple-500 mb-4"
        />
        <h2 className="text-2xl font-bold">{dummyUser.displayName}</h2>
        <p className="text-gray-500">{dummyUser.email}</p>
        {dummyUser.emailVerified && (
          <span className="mt-2 px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
            Verified
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6 text-center">
        <div className="p-3 rounded-lg bg-opacity-20 bg-purple-500">
          <div className="text-2xl font-bold">{dummyUser.stats.tasksCompleted}</div>
          <div className="text-sm text-gray-500">Tasks</div>
        </div>
        <div className="p-3 rounded-lg bg-opacity-20 bg-blue-500">
          <div className="text-2xl font-bold">{dummyUser.stats.projects}</div>
          <div className="text-sm text-gray-500">Projects</div>
        </div>
        <div className="p-3 rounded-lg bg-opacity-20 bg-green-500">
          <div className="text-2xl font-bold">{dummyUser.stats.streak} 🔥</div>
          <div className="text-sm text-gray-500">Day Streak</div>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <h3 className="font-medium mb-1">Account Created</h3>
          <p className="text-sm text-gray-500">
            {new Date(dummyUser.metadata.creationTime).toLocaleDateString()}
          </p>
        </div>
        <div>
          <h3 className="font-medium mb-1">Last Active</h3>
          <p className="text-sm text-gray-500">
            {new Date(dummyUser.metadata.lastSignInTime).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="flex justify-between">
        <button 
          onClick={onSignOut}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
        >
          Sign Out
        </button>
        <button 
          className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
