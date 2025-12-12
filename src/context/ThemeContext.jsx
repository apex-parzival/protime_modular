import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check for saved theme preference or use system preference
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      // Only update if there's no explicit user preference
      if (!localStorage.getItem('theme')) {
        setIsDarkMode(e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Apply theme class to document element
  useEffect(() => {
    const root = window.document.documentElement;
    
    if (isDarkMode) {
      root.classList.add('dark');
      root.style.setProperty('--color-primary', '147, 51, 234'); // purple-600
      root.style.setProperty('--color-secondary', '59, 130, 246'); // blue-500
      root.style.setProperty('--color-background', '17, 24, 39'); // gray-900
      root.style.setProperty('--color-surface', '31, 41, 55'); // gray-800
      root.style.setProperty('--color-text', '249, 250, 251'); // gray-50
      root.style.setProperty('--color-text-muted', '209, 213, 219'); // gray-300
      root.style.setProperty('--color-border', '55, 65, 81'); // gray-700
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.style.setProperty('--color-primary', '124, 58, 237'); // purple-600
      root.style.setProperty('--color-secondary', '59, 130, 246'); // blue-500
      root.style.setProperty('--color-background', '255, 255, 255'); // white
      root.style.setProperty('--color-surface', '249, 250, 251'); // gray-50
      root.style.setProperty('--color-text', '17, 24, 39'); // gray-900
      root.style.setProperty('--color-text-muted', '75, 85, 99'); // gray-600
      root.style.setProperty('--color-border', '229, 231, 235'); // gray-200
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = useCallback(() => {
    setIsDarkMode(prev => !prev);
    // Clear any system preference override
    localStorage.setItem('theme', isDarkMode ? 'light' : 'dark');
  }, [isDarkMode]);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeContextConsumer = ThemeContext.Consumer;
export default ThemeContext;
