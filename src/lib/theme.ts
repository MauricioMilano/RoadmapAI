/**
 * Central Theme Configuration
 * 
 * All colors in the application MUST be defined here.
 * This is the single source of truth for all theme colors.
 */

export type ThemeName = 'light' | 'dark';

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

export const themes: Record<ThemeName, Theme> = {
  light: {
    name: 'Light',
    colors: {
      // Base colors
      background: { DEFAULT: '210 40% 98%', foreground: '222.2 84% 4.9%' },
      card: { DEFAULT: '0 0% 100%', foreground: '222.2 84% 4.9%' },
      popover: { DEFAULT: '0 0% 100%', foreground: '222.2 84% 4.9%' },
      
      // Brand colors
      primary: { DEFAULT: '239 84% 67%', foreground: '210 40% 98%' },
      secondary: { DEFAULT: '214 95% 93%', foreground: '222.2 47.4% 11.2%' },
      
      // Semantic colors
      success: { DEFAULT: '142 76% 36%', foreground: '355.7 100% 97.3%' },
      warning: { DEFAULT: '48 96% 53%', foreground: '48 96% 10%' },
      info: { DEFAULT: '199 89% 48%', foreground: '210 40% 98%' },
      destructive: { DEFAULT: '0 84.2% 60.2%', foreground: '210 40% 98%' },
      
      // UI colors
      muted: { DEFAULT: '210 40% 96.1%', foreground: '215.4 16.3% 46.9%' },
      accent: { DEFAULT: '210 40% 96.1%', foreground: '222.2 47.4% 11.2%' },
      border: '214.3 31.8% 91.4%',
      input: '214.3 31.8% 91.4%',
      ring: '239 84% 67%',
      
      // Component-specific
      hero: { gradientStart: '239 84% 67%', gradientEnd: '262 83% 58%' },
      chatBubble: { 
        user: '239 84% 67%', 
        userForeground: '210 40% 98%', 
        assistant: '0 0% 100%', 
        assistantForeground: '222.2 84% 4.9%' 
      },
      quiz: { correct: '142 76% 36%', incorrect: '0 84.2% 60.2%', optionSelected: '239 84% 67%' },
      flashcard: { front: '0 0% 100%', back: '239 84% 67%', backBorder: '239 84% 67%' },
      status: { success: '142 76% 36%', warning: '48 96% 53%', locked: '48 96% 53%', encrypted: '142 76% 36%' },
      
      // UI Elements
            summary: { gradientFrom: '239 84% 67%', gradientTo: '262 83% 58%', border: '239 84% 67%' },
            icon: { primary: '239 84% 67%', secondary: '142 76% 36%', muted: '215.4 16.3% 46.9%' },
            
            // Feedback (for essay questions)
            feedback: { background: '239 84% 67%', text: '239 84% 90%', label: '239 84% 80%' },
          },
        },
        dark: {
          name: 'Dark',
          colors: {
            // Base colors
            background: { DEFAULT: '222 47% 11%', foreground: '210 40% 98%' },
            card: { DEFAULT: '222 47% 14%', foreground: '210 40% 98%' },
            popover: { DEFAULT: '222 47% 14%', foreground: '210 40% 98%' },
            
            // Brand colors
            primary: { DEFAULT: '239 84% 67%', foreground: '210 40% 98%' },
            secondary: { DEFAULT: '217 76% 20%', foreground: '210 40% 98%' },
            
            // Semantic colors
            success: { DEFAULT: '142 76% 36%', foreground: '355.7 100% 97.3%' },
            warning: { DEFAULT: '48 96% 53%', foreground: '48 96% 10%' },
            info: { DEFAULT: '199 89% 48%', foreground: '210 40% 98%' },
            destructive: { DEFAULT: '0 63% 31%', foreground: '210 40% 98%' },
            
            // UI colors
            muted: { DEFAULT: '217 33% 17%', foreground: '215 20% 65%' },
            accent: { DEFAULT: '217 33% 17%', foreground: '210 40% 98%' },
            border: '217 33% 17%',
            input: '217 33% 17%',
            ring: '239 84% 67%',
            
            // Component-specific
            hero: { gradientStart: '239 84% 67%', gradientEnd: '262 83% 58%' },
            chatBubble: {
              user: '239 84% 67%',
              userForeground: '210 40% 98%',
              assistant: '222 47% 14%',
              assistantForeground: '210 40% 98%'
            },
            quiz: { correct: '142 76% 36%', incorrect: '0 63% 31%', optionSelected: '239 84% 67%' },
            flashcard: { front: '222 47% 14%', back: '239 84% 67%', backBorder: '239 84% 67%' },
            status: { success: '142 76% 36%', warning: '48 96% 53%', locked: '48 96% 53%', encrypted: '142 76% 36%' },
            
            // UI Elements
            summary: { gradientFrom: '239 84% 67%', gradientTo: '262 83% 58%', border: '239 84% 67%' },
            icon: { primary: '239 84% 67%', secondary: '142 76% 36%', muted: '215 20% 65%' },
            
            // Feedback (for essay questions)
            feedback: { background: '239 84% 67%', text: '239 84% 90%', label: '239 84% 80%' },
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