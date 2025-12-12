import React from 'react';

export function LogoNeon({ size = 120 }) {
  return <img src="/assets/logo neon.png" alt="ProTime Logo" style={{width: size, height: size}} />;
}

// Exporting LogoNeon as the default logo for consistency
export const Logo = LogoNeon;

export function LogoGradient({ size = 140 }) {
  return <LogoNeon size={size} />;
}

export function Logo3D({ size = 160 }) {
  return <LogoNeon size={size} />;
}
