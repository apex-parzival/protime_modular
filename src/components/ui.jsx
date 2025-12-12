import React from 'react';
export const Badge = ({children}) => (
  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-blue-400 text-white text-sm font-semibold">{children}</div>
);
