/**
 * Central Theme Configuration
 * 
 * All colors in the application MUST be defined here.
 * This is the single source of truth for all theme colors.
 * 
 * Architecture:
 * - Brightness: 'light' | 'dark' (with 'system' as an option in context)
 * - ThemeName: identifies the color palette (default, forest, ocean, sunset, midnight)
 * - themes[themeName][brightness] gives the full color set
 */

export type Brightness = 'light' | 'dark';
export type ThemeName = 'default' | 'forest' | 'ocean' | 'sunset' | 'midnight';

export interface ThemeColors {
  // Base colors
  background: { DEFAULT: string; foreground: string };
  card: { DEFAULT: string; foreground: string };
  popover: { DEFAULT: string; foreground: string };
  
  // Brand colors
  primary: { DEFAULT: string; foreground: string };
  secondary: { DEFAULT: string; foreground: string };
  
  // Semantic colors
  success: { DEFAULT: string; foreground: string };
  warning: { DEFAULT: string; foreground: string };
  info: { DEFAULT: string; foreground: string };
  destructive: { DEFAULT: string; foreground: string };
  
  // UI colors
  muted: { DEFAULT: string; foreground: string };
  accent: { DEFAULT: string; foreground: string };
  border: string;
  input: string;
  ring: string;
  
  // Component-specific
  hero: { gradientStart: string; gradientEnd: string };
  chatBubble: { user: string; userForeground: string; assistant: string; assistantForeground: string };
  quiz: { correct: string; incorrect: string; optionSelected: string };
  flashcard: { front: string; back: string; backBorder: string };
  status: { success: string; warning: string; locked: string; encrypted: string };
  
  // UI Elements
  summary: { gradientFrom: string; gradientTo: string; border: string };
  icon: { primary: string; secondary: string; muted: string };
  
  // Feedback (for essay questions)
  feedback: { background: string; text: string; label: string };
}

export interface Theme {
  name: string;
  colors: ThemeColors;
}

/**
 * Two-level theme definition.
 * themes[themeName][brightness] gives the full configuration.
 */
export const themes: Record<ThemeName, Record<Brightness, Theme>> = {
  // ========================
  // DEFAULT — Purple/Indigo (existing theme, unchanged)
  // ========================
  default: {
    light: {
      name: 'Default',
      colors: {
        background: { DEFAULT: '210 40% 98%', foreground: '222.2 84% 4.9%' },
        card: { DEFAULT: '0 0% 100%', foreground: '222.2 84% 4.9%' },
        popover: { DEFAULT: '0 0% 100%', foreground: '222.2 84% 4.9%' },
        primary: { DEFAULT: '239 84% 67%', foreground: '210 40% 98%' },
        secondary: { DEFAULT: '214 95% 93%', foreground: '222.2 47.4% 11.2%' },
        success: { DEFAULT: '142 76% 36%', foreground: '355.7 100% 97.3%' },
        warning: { DEFAULT: '48 96% 53%', foreground: '48 96% 10%' },
        info: { DEFAULT: '199 89% 48%', foreground: '210 40% 98%' },
        destructive: { DEFAULT: '0 84.2% 60.2%', foreground: '210 40% 98%' },
        muted: { DEFAULT: '210 40% 96.1%', foreground: '215.4 16.3% 46.9%' },
        accent: { DEFAULT: '210 40% 96.1%', foreground: '222.2 47.4% 11.2%' },
        border: '214.3 31.8% 91.4%',
        input: '214.3 31.8% 91.4%',
        ring: '239 84% 67%',
        hero: { gradientStart: '239 84% 67%', gradientEnd: '262 83% 58%' },
        chatBubble: {
          user: '239 84% 67%', userForeground: '210 40% 98%',
          assistant: '0 0% 100%', assistantForeground: '222.2 84% 4.9%'
        },
        quiz: { correct: '142 76% 36%', incorrect: '0 84.2% 60.2%', optionSelected: '239 84% 67%' },
        flashcard: { front: '0 0% 100%', back: '239 84% 67%', backBorder: '239 84% 67%' },
        status: { success: '142 76% 36%', warning: '48 96% 53%', locked: '48 96% 53%', encrypted: '142 76% 36%' },
        summary: { gradientFrom: '239 84% 67%', gradientTo: '262 83% 58%', border: '239 84% 67%' },
        icon: { primary: '239 84% 67%', secondary: '142 76% 36%', muted: '215.4 16.3% 46.9%' },
        feedback: { background: '239 84% 67%', text: '239 84% 90%', label: '239 84% 80%' },
      },
    },
    dark: {
      name: 'Default',
      colors: {
        background: { DEFAULT: '222 47% 11%', foreground: '210 40% 98%' },
        card: { DEFAULT: '222 47% 14%', foreground: '210 40% 98%' },
        popover: { DEFAULT: '222 47% 14%', foreground: '210 40% 98%' },
        primary: { DEFAULT: '239 84% 67%', foreground: '210 40% 98%' },
        secondary: { DEFAULT: '217 76% 20%', foreground: '210 40% 98%' },
        success: { DEFAULT: '142 76% 36%', foreground: '355.7 100% 97.3%' },
        warning: { DEFAULT: '48 96% 53%', foreground: '48 96% 10%' },
        info: { DEFAULT: '199 89% 48%', foreground: '210 40% 98%' },
        destructive: { DEFAULT: '0 63% 31%', foreground: '210 40% 98%' },
        muted: { DEFAULT: '217 33% 17%', foreground: '215 20% 65%' },
        accent: { DEFAULT: '217 33% 17%', foreground: '210 40% 98%' },
        border: '217 33% 17%',
        input: '217 33% 17%',
        ring: '239 84% 67%',
        hero: { gradientStart: '239 84% 67%', gradientEnd: '262 83% 58%' },
        chatBubble: {
          user: '239 84% 67%', userForeground: '210 40% 98%',
          assistant: '222 47% 14%', assistantForeground: '210 40% 98%'
        },
        quiz: { correct: '142 76% 36%', incorrect: '0 63% 31%', optionSelected: '239 84% 67%' },
        flashcard: { front: '222 47% 14%', back: '239 84% 67%', backBorder: '239 84% 67%' },
        status: { success: '142 76% 36%', warning: '48 96% 53%', locked: '48 96% 53%', encrypted: '142 76% 36%' },
        summary: { gradientFrom: '239 84% 67%', gradientTo: '262 83% 58%', border: '239 84% 67%' },
        icon: { primary: '239 84% 67%', secondary: '142 76% 36%', muted: '215 20% 65%' },
        feedback: { background: '239 84% 67%', text: '239 84% 90%', label: '239 84% 80%' },
      },
    },
  },

  // ========================
  // FOREST — Green/nature tones
  // ========================
  forest: {
    light: {
      name: 'Forest',
      colors: {
        background: { DEFAULT: '120 30% 98%', foreground: '120 50% 5%' },
        card: { DEFAULT: '0 0% 100%', foreground: '120 50% 5%' },
        popover: { DEFAULT: '0 0% 100%', foreground: '120 50% 5%' },
        primary: { DEFAULT: '142 76% 36%', foreground: '120 40% 97%' },
        secondary: { DEFAULT: '140 40% 90%', foreground: '142 50% 15%' },
        success: { DEFAULT: '142 76% 36%', foreground: '120 40% 97%' },
        warning: { DEFAULT: '38 92% 50%', foreground: '38 50% 10%' },
        info: { DEFAULT: '199 89% 48%', foreground: '210 40% 98%' },
        destructive: { DEFAULT: '0 70% 50%', foreground: '0 0% 98%' },
        muted: { DEFAULT: '120 20% 95%', foreground: '120 15% 40%' },
        accent: { DEFAULT: '140 30% 92%', foreground: '142 60% 15%' },
        border: '140 20% 88%',
        input: '140 20% 88%',
        ring: '142 76% 36%',
        hero: { gradientStart: '142 76% 36%', gradientEnd: '160 70% 30%' },
        chatBubble: {
          user: '142 76% 36%', userForeground: '120 40% 97%',
          assistant: '0 0% 100%', assistantForeground: '120 50% 5%'
        },
        quiz: { correct: '142 76% 36%', incorrect: '0 70% 50%', optionSelected: '142 76% 36%' },
        flashcard: { front: '0 0% 100%', back: '142 76% 36%', backBorder: '142 76% 36%' },
        status: { success: '142 76% 36%', warning: '38 92% 50%', locked: '38 92% 50%', encrypted: '142 76% 36%' },
        summary: { gradientFrom: '142 76% 36%', gradientTo: '160 70% 30%', border: '142 76% 36%' },
        icon: { primary: '142 76% 36%', secondary: '160 70% 30%', muted: '120 15% 40%' },
        feedback: { background: '142 76% 36%', text: '142 60% 90%', label: '142 50% 80%' },
      },
    },
    dark: {
      name: 'Forest',
      colors: {
        background: { DEFAULT: '140 50% 8%', foreground: '120 20% 95%' },
        card: { DEFAULT: '140 40% 12%', foreground: '120 20% 95%' },
        popover: { DEFAULT: '140 40% 12%', foreground: '120 20% 95%' },
        primary: { DEFAULT: '142 76% 36%', foreground: '120 40% 97%' },
        secondary: { DEFAULT: '142 50% 18%', foreground: '120 20% 95%' },
        success: { DEFAULT: '142 76% 36%', foreground: '120 40% 97%' },
        warning: { DEFAULT: '38 92% 50%', foreground: '38 50% 10%' },
        info: { DEFAULT: '199 89% 48%', foreground: '210 40% 98%' },
        destructive: { DEFAULT: '0 60% 40%', foreground: '0 0% 98%' },
        muted: { DEFAULT: '140 30% 15%', foreground: '120 15% 60%' },
        accent: { DEFAULT: '142 40% 16%', foreground: '120 20% 95%' },
        border: '140 30% 18%',
        input: '140 30% 18%',
        ring: '142 76% 36%',
        hero: { gradientStart: '142 76% 36%', gradientEnd: '160 70% 30%' },
        chatBubble: {
          user: '142 76% 36%', userForeground: '120 40% 97%',
          assistant: '140 40% 12%', assistantForeground: '120 20% 95%'
        },
        quiz: { correct: '142 76% 36%', incorrect: '0 60% 40%', optionSelected: '142 76% 36%' },
        flashcard: { front: '140 40% 12%', back: '142 76% 36%', backBorder: '142 76% 36%' },
        status: { success: '142 76% 36%', warning: '38 92% 50%', locked: '38 92% 50%', encrypted: '142 76% 36%' },
        summary: { gradientFrom: '142 76% 36%', gradientTo: '160 70% 30%', border: '142 76% 36%' },
        icon: { primary: '142 76% 36%', secondary: '160 70% 30%', muted: '120 15% 60%' },
        feedback: { background: '142 76% 36%', text: '142 60% 90%', label: '142 50% 80%' },
      },
    },
  },

  // ========================
  // OCEAN — Blue/teal cool tones
  // ========================
  ocean: {
    light: {
      name: 'Ocean',
      colors: {
        background: { DEFAULT: '210 40% 98%', foreground: '210 60% 5%' },
        card: { DEFAULT: '0 0% 100%', foreground: '210 60% 5%' },
        popover: { DEFAULT: '0 0% 100%', foreground: '210 60% 5%' },
        primary: { DEFAULT: '199 89% 48%', foreground: '210 40% 98%' },
        secondary: { DEFAULT: '199 60% 88%', foreground: '199 70% 15%' },
        success: { DEFAULT: '160 70% 40%', foreground: '160 30% 97%' },
        warning: { DEFAULT: '38 92% 50%', foreground: '38 50% 10%' },
        info: { DEFAULT: '199 89% 48%', foreground: '210 40% 98%' },
        destructive: { DEFAULT: '0 70% 50%', foreground: '0 0% 98%' },
        muted: { DEFAULT: '210 30% 95%', foreground: '210 15% 45%' },
        accent: { DEFAULT: '199 40% 92%', foreground: '199 70% 15%' },
        border: '210 25% 88%',
        input: '210 25% 88%',
        ring: '199 89% 48%',
        hero: { gradientStart: '199 89% 48%', gradientEnd: '220 80% 50%' },
        chatBubble: {
          user: '199 89% 48%', userForeground: '210 40% 98%',
          assistant: '0 0% 100%', assistantForeground: '210 60% 5%'
        },
        quiz: { correct: '160 70% 40%', incorrect: '0 70% 50%', optionSelected: '199 89% 48%' },
        flashcard: { front: '0 0% 100%', back: '199 89% 48%', backBorder: '199 89% 48%' },
        status: { success: '160 70% 40%', warning: '38 92% 50%', locked: '38 92% 50%', encrypted: '160 70% 40%' },
        summary: { gradientFrom: '199 89% 48%', gradientTo: '220 80% 50%', border: '199 89% 48%' },
        icon: { primary: '199 89% 48%', secondary: '160 70% 40%', muted: '210 15% 45%' },
        feedback: { background: '199 89% 48%', text: '199 70% 90%', label: '199 60% 80%' },
      },
    },
    dark: {
      name: 'Ocean',
      colors: {
        background: { DEFAULT: '210 50% 10%', foreground: '210 30% 95%' },
        card: { DEFAULT: '210 45% 13%', foreground: '210 30% 95%' },
        popover: { DEFAULT: '210 45% 13%', foreground: '210 30% 95%' },
        primary: { DEFAULT: '199 89% 48%', foreground: '210 40% 98%' },
        secondary: { DEFAULT: '199 60% 18%', foreground: '210 30% 95%' },
        success: { DEFAULT: '160 70% 40%', foreground: '160 30% 97%' },
        warning: { DEFAULT: '38 92% 50%', foreground: '38 50% 10%' },
        info: { DEFAULT: '199 89% 48%', foreground: '210 40% 98%' },
        destructive: { DEFAULT: '0 60% 40%', foreground: '0 0% 98%' },
        muted: { DEFAULT: '210 35% 16%', foreground: '210 15% 60%' },
        accent: { DEFAULT: '199 45% 18%', foreground: '210 30% 95%' },
        border: '210 35% 18%',
        input: '210 35% 18%',
        ring: '199 89% 48%',
        hero: { gradientStart: '199 89% 48%', gradientEnd: '220 80% 50%' },
        chatBubble: {
          user: '199 89% 48%', userForeground: '210 40% 98%',
          assistant: '210 45% 13%', assistantForeground: '210 30% 95%'
        },
        quiz: { correct: '160 70% 40%', incorrect: '0 60% 40%', optionSelected: '199 89% 48%' },
        flashcard: { front: '210 45% 13%', back: '199 89% 48%', backBorder: '199 89% 48%' },
        status: { success: '160 70% 40%', warning: '38 92% 50%', locked: '38 92% 50%', encrypted: '160 70% 40%' },
        summary: { gradientFrom: '199 89% 48%', gradientTo: '220 80% 50%', border: '199 89% 48%' },
        icon: { primary: '199 89% 48%', secondary: '160 70% 40%', muted: '210 15% 60%' },
        feedback: { background: '199 89% 48%', text: '199 70% 90%', label: '199 60% 80%' },
      },
    },
  },

  // ========================
  // SUNSET — Warm orange/amber tones
  // ========================
  sunset: {
    light: {
      name: 'Sunset',
      colors: {
        background: { DEFAULT: '30 40% 98%', foreground: '15 60% 10%' },
        card: { DEFAULT: '0 0% 100%', foreground: '15 60% 10%' },
        popover: { DEFAULT: '0 0% 100%', foreground: '15 60% 10%' },
        primary: { DEFAULT: '24 95% 53%', foreground: '30 40% 98%' },
        secondary: { DEFAULT: '30 70% 88%', foreground: '24 80% 15%' },
        success: { DEFAULT: '142 50% 40%', foreground: '120 30% 97%' },
        warning: { DEFAULT: '38 92% 50%', foreground: '38 50% 10%' },
        info: { DEFAULT: '199 70% 50%', foreground: '210 40% 98%' },
        destructive: { DEFAULT: '0 75% 50%', foreground: '0 0% 98%' },
        muted: { DEFAULT: '30 30% 94%', foreground: '15 20% 45%' },
        accent: { DEFAULT: '30 50% 92%', foreground: '24 80% 15%' },
        border: '30 30% 86%',
        input: '30 30% 86%',
        ring: '24 95% 53%',
        hero: { gradientStart: '24 95% 53%', gradientEnd: '15 85% 50%' },
        chatBubble: {
          user: '24 95% 53%', userForeground: '30 40% 98%',
          assistant: '0 0% 100%', assistantForeground: '15 60% 10%'
        },
        quiz: { correct: '142 50% 40%', incorrect: '0 75% 50%', optionSelected: '24 95% 53%' },
        flashcard: { front: '0 0% 100%', back: '24 95% 53%', backBorder: '24 95% 53%' },
        status: { success: '142 50% 40%', warning: '38 92% 50%', locked: '38 92% 50%', encrypted: '142 50% 40%' },
        summary: { gradientFrom: '24 95% 53%', gradientTo: '15 85% 50%', border: '24 95% 53%' },
        icon: { primary: '24 95% 53%', secondary: '142 50% 40%', muted: '15 20% 45%' },
        feedback: { background: '24 95% 53%', text: '24 60% 90%', label: '24 50% 80%' },
      },
    },
    dark: {
      name: 'Sunset',
      colors: {
        background: { DEFAULT: '15 50% 10%', foreground: '30 30% 95%' },
        card: { DEFAULT: '15 45% 14%', foreground: '30 30% 95%' },
        popover: { DEFAULT: '15 45% 14%', foreground: '30 30% 95%' },
        primary: { DEFAULT: '24 95% 53%', foreground: '30 40% 98%' },
        secondary: { DEFAULT: '24 50% 20%', foreground: '30 30% 95%' },
        success: { DEFAULT: '142 50% 40%', foreground: '120 30% 97%' },
        warning: { DEFAULT: '38 92% 50%', foreground: '38 50% 10%' },
        info: { DEFAULT: '199 70% 50%', foreground: '210 40% 98%' },
        destructive: { DEFAULT: '0 60% 42%', foreground: '0 0% 98%' },
        muted: { DEFAULT: '15 30% 18%', foreground: '30 15% 60%' },
        accent: { DEFAULT: '24 40% 18%', foreground: '30 30% 95%' },
        border: '15 30% 20%',
        input: '15 30% 20%',
        ring: '24 95% 53%',
        hero: { gradientStart: '24 95% 53%', gradientEnd: '15 85% 50%' },
        chatBubble: {
          user: '24 95% 53%', userForeground: '30 40% 98%',
          assistant: '15 45% 14%', assistantForeground: '30 30% 95%'
        },
        quiz: { correct: '142 50% 40%', incorrect: '0 60% 42%', optionSelected: '24 95% 53%' },
        flashcard: { front: '15 45% 14%', back: '24 95% 53%', backBorder: '24 95% 53%' },
        status: { success: '142 50% 40%', warning: '38 92% 50%', locked: '38 92% 50%', encrypted: '142 50% 40%' },
        summary: { gradientFrom: '24 95% 53%', gradientTo: '15 85% 50%', border: '24 95% 53%' },
        icon: { primary: '24 95% 53%', secondary: '142 50% 40%', muted: '30 15% 60%' },
        feedback: { background: '24 95% 53%', text: '24 60% 90%', label: '24 50% 80%' },
      },
    },
  },

  // ========================
  // MIDNIGHT — Deep indigo/purple, dark-optimized
  // ========================
  midnight: {
    light: {
      name: 'Midnight',
      colors: {
        background: { DEFAULT: '230 25% 97%', foreground: '230 50% 8%' },
        card: { DEFAULT: '0 0% 100%', foreground: '230 50% 8%' },
        popover: { DEFAULT: '0 0% 100%', foreground: '230 50% 8%' },
        primary: { DEFAULT: '226 70% 55%', foreground: '230 30% 98%' },
        secondary: { DEFAULT: '226 50% 90%', foreground: '226 60% 15%' },
        success: { DEFAULT: '142 50% 40%', foreground: '120 30% 97%' },
        warning: { DEFAULT: '38 92% 50%', foreground: '38 50% 10%' },
        info: { DEFAULT: '199 70% 50%', foreground: '210 40% 98%' },
        destructive: { DEFAULT: '0 75% 50%', foreground: '0 0% 98%' },
        muted: { DEFAULT: '230 20% 94%', foreground: '230 15% 45%' },
        accent: { DEFAULT: '230 30% 92%', foreground: '226 60% 15%' },
        border: '230 20% 86%',
        input: '230 20% 86%',
        ring: '226 70% 55%',
        hero: { gradientStart: '226 70% 55%', gradientEnd: '260 70% 50%' },
        chatBubble: {
          user: '226 70% 55%', userForeground: '230 30% 98%',
          assistant: '0 0% 100%', assistantForeground: '230 50% 8%'
        },
        quiz: { correct: '142 50% 40%', incorrect: '0 75% 50%', optionSelected: '226 70% 55%' },
        flashcard: { front: '0 0% 100%', back: '226 70% 55%', backBorder: '226 70% 55%' },
        status: { success: '142 50% 40%', warning: '38 92% 50%', locked: '38 92% 50%', encrypted: '142 50% 40%' },
        summary: { gradientFrom: '226 70% 55%', gradientTo: '260 70% 50%', border: '226 70% 55%' },
        icon: { primary: '226 70% 55%', secondary: '142 50% 40%', muted: '230 15% 45%' },
        feedback: { background: '226 70% 55%', text: '226 50% 90%', label: '226 40% 80%' },
      },
    },
    dark: {
      name: 'Midnight',
      colors: {
        background: { DEFAULT: '226 50% 8%', foreground: '230 20% 95%' },
        card: { DEFAULT: '226 45% 12%', foreground: '230 20% 95%' },
        popover: { DEFAULT: '226 45% 12%', foreground: '230 20% 95%' },
        primary: { DEFAULT: '235 70% 60%', foreground: '230 30% 98%' },
        secondary: { DEFAULT: '226 50% 18%', foreground: '230 20% 95%' },
        success: { DEFAULT: '142 50% 40%', foreground: '120 30% 97%' },
        warning: { DEFAULT: '38 92% 50%', foreground: '38 50% 10%' },
        info: { DEFAULT: '199 70% 50%', foreground: '210 40% 98%' },
        destructive: { DEFAULT: '0 60% 40%', foreground: '0 0% 98%' },
        muted: { DEFAULT: '226 30% 16%', foreground: '230 15% 60%' },
        accent: { DEFAULT: '226 35% 18%', foreground: '230 20% 95%' },
        border: '226 30% 18%',
        input: '226 30% 18%',
        ring: '235 70% 60%',
        hero: { gradientStart: '235 70% 60%', gradientEnd: '260 70% 55%' },
        chatBubble: {
          user: '235 70% 60%', userForeground: '230 30% 98%',
          assistant: '226 45% 12%', assistantForeground: '230 20% 95%'
        },
        quiz: { correct: '142 50% 40%', incorrect: '0 60% 40%', optionSelected: '235 70% 60%' },
        flashcard: { front: '226 45% 12%', back: '235 70% 60%', backBorder: '235 70% 60%' },
        status: { success: '142 50% 40%', warning: '38 92% 50%', locked: '38 92% 50%', encrypted: '142 50% 40%' },
        summary: { gradientFrom: '235 70% 60%', gradientTo: '260 70% 55%', border: '235 70% 60%' },
        icon: { primary: '235 70% 60%', secondary: '142 50% 40%', muted: '230 15% 60%' },
        feedback: { background: '235 70% 60%', text: '235 50% 90%', label: '235 40% 80%' },
      },
    },
  },
};

/**
 * Theme Tokens - Semantic names for common UI patterns
 * Use these tokens in components instead of hardcoded Tailwind colors
 */
export const themeTokens = {
  // Navigation
  nav: {
    active: 'primary',
    inactive: 'muted-foreground',
    activeBackground: 'primary/10',
  },
  
  // Buttons
  button: {
    primary: 'primary',
    secondary: 'secondary',
    ghost: 'accent',
    destructive: 'destructive',
  },
  
  // Cards
  card: {
    background: 'card',
    border: 'border',
    hover: 'accent',
  },
  
  // Quiz/Flashcards
  quiz: {
    correct: 'success',
    incorrect: 'destructive',
    optionSelected: 'primary',
  },
  
  // Chat
  chat: {
    userBubble: 'primary',
    assistantBubble: 'card',
  },
  
  // Hero/Gradient
  hero: {
    gradient: 'primary',
    gradientEnd: 'primary',
  },
  
  // Status
  status: {
    success: 'success',
    warning: 'warning',
    locked: 'warning',
    encrypted: 'success',
  },
  
  // Icons
  icon: {
    primary: 'primary',
    secondary: 'success',
    muted: 'muted-foreground',
  },
} as const;

/**
 * Get CSS variable name for a theme color
 */
export function getCSSVar(category: string, variant?: string): string {
  if (variant) {
    return `var(--${category}-${variant})`;
  }
  return `var(--${category})`;
}