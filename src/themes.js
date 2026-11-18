// day-12-jwtinspector/src/themes.js
// Crimson Monokai primary theme and alternate security auditing themes

export const THEMES = {
  crimsonMonokai: {
    id: 'crimsonMonokai',
    name: 'Crimson Monokai',
    isPrimary: true,
    colors: {
      primary: '#e11d48',       // Blood Ruby
      secondary: '#f97316',     // Fire Orange
      accent: '#f59e0b',        // Honey Amber
      bg: '#14090b',            // Pitch Coal
      card: '#1c0d10',          // Deep Crimson Charcoal
      cardHover: '#2b1419',     // Lifted Surface
      border: '#541520',        // Crimson Border
      text: '#ffe4e6',          // Rose White
      textMuted: '#fda4af',     // Soft Crimson Muted
      badge: 'rgba(225, 29, 72, 0.15)',
      glow: 'rgba(225, 29, 72, 0.25)'
    }
  },
  obsidianGold: {
    id: 'obsidianGold',
    name: 'Obsidian Gold',
    colors: {
      primary: '#eab308',
      secondary: '#ca8a04',
      accent: '#f59e0b',
      bg: '#12110c',
      card: '#1c1912',
      cardHover: '#292418',
      border: '#4d3f18',
      text: '#fef9c3',
      textMuted: '#d4af37',
      badge: 'rgba(234, 179, 8, 0.15)',
      glow: 'rgba(234, 179, 8, 0.25)'
    }
  },
  cyberpunkNeon: {
    id: 'cyberpunkNeon',
    name: 'Cyberpunk Neon',
    colors: {
      primary: '#00f2fe',
      secondary: '#ff007f',
      accent: '#39ff14',
      bg: '#060814',
      card: '#0c1024',
      cardHover: '#161c3b',
      border: '#1f2a58',
      text: '#e2f8ff',
      textMuted: '#7dd3fc',
      badge: 'rgba(0, 242, 254, 0.15)',
      glow: 'rgba(0, 242, 254, 0.25)'
    }
  },
  nordicGlacier: {
    id: 'nordicGlacier',
    name: 'Nordic Glacier',
    colors: {
      primary: '#38bdf8',
      secondary: '#67e8f9',
      accent: '#818cf8',
      bg: '#08111e',
      card: '#0f1f38',
      cardHover: '#162e54',
      border: '#1e3a8a',
      text: '#f0f9ff',
      textMuted: '#93c5fd',
      badge: 'rgba(56, 189, 248, 0.15)',
      glow: 'rgba(56, 189, 248, 0.25)'
    }
  }
};

export const DEFAULT_THEME_ID = 'crimsonMonokai';
