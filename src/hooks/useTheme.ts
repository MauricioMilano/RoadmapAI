import { useContext } from 'react';
import { ThemeContext } from '@/contexts/ThemeContext';
import { themeTokens, themes, type ThemeName, type Brightness } from '@/lib/theme';

/**
 * Hook for accessing theme tokens in components
 * 
 * @example
 * const { brightness, themeName, tokens } = useTheme();
 * // Use tokens.nav.active for navigation active state
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  const { brightness, themeName } = context;
  
  // Get the appropriate token based on current theme
  const getToken = <K extends keyof typeof themeTokens>(token: K) => {
    return themeTokens[token];
  };
  
  // Get current theme colors (need to map brightness to the Record key)
  const getThemeColors = () => {
    const resolved: Brightness = brightness === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : brightness;
    return themes[themeName][resolved].colors;
  };
  
  return { 
    brightness,
    themeName,
    getToken, 
    tokens: themeTokens,
    colors: getThemeColors(),
  };
}

/**
 * Hook for getting CSS variable values for a specific theme
 */
export function useThemeCSSVars(themeName: ThemeName, brightness: Brightness) {
  const themeColors = themes[themeName][brightness].colors;
  
  return {
    // Base colors
    '--background': themeColors.background.DEFAULT,
    '--background-foreground': themeColors.background.foreground,
    '--card': themeColors.card.DEFAULT,
    '--card-foreground': themeColors.card.foreground,
    '--popover': themeColors.popover.DEFAULT,
    '--popover-foreground': themeColors.popover.foreground,
    
    // Brand colors
    '--primary': themeColors.primary.DEFAULT,
    '--primary-foreground': themeColors.primary.foreground,
    '--secondary': themeColors.secondary.DEFAULT,
    '--secondary-foreground': themeColors.secondary.foreground,
    
    // Semantic colors
    '--success': themeColors.success.DEFAULT,
    '--success-foreground': themeColors.success.foreground,
    '--warning': themeColors.warning.DEFAULT,
    '--warning-foreground': themeColors.warning.foreground,
    '--info': themeColors.info.DEFAULT,
    '--info-foreground': themeColors.info.foreground,
    '--destructive': themeColors.destructive.DEFAULT,
    '--destructive-foreground': themeColors.destructive.foreground,
    
    // UI colors
    '--muted': themeColors.muted.DEFAULT,
    '--muted-foreground': themeColors.muted.foreground,
    '--accent': themeColors.accent.DEFAULT,
    '--accent-foreground': themeColors.accent.foreground,
    '--border': themeColors.border,
    '--input': themeColors.input,
    '--ring': themeColors.ring,
    
    // Component-specific
    '--hero-gradient-start': themeColors.hero.gradientStart,
    '--hero-gradient-end': themeColors.hero.gradientEnd,
    '--chat-user-bubble': themeColors.chatBubble.user,
    '--chat-user-bubble-foreground': themeColors.chatBubble.userForeground,
    '--chat-assistant-bubble': themeColors.chatBubble.assistant,
    '--chat-assistant-bubble-foreground': themeColors.chatBubble.assistantForeground,
    '--quiz-correct': themeColors.quiz.correct,
    '--quiz-incorrect': themeColors.quiz.incorrect,
    '--quiz-option-selected': themeColors.quiz.optionSelected,
    '--flashcard-front': themeColors.flashcard.front,
    '--flashcard-back': themeColors.flashcard.back,
    '--flashcard-back-border': themeColors.flashcard.backBorder,
    '--status-success': themeColors.status.success,
    '--status-warning': themeColors.status.warning,
    '--status-locked': themeColors.status.locked,
    '--status-encrypted': themeColors.status.encrypted,
    
    // UI Elements
    '--summary-gradient-from': themeColors.summary.gradientFrom,
    '--summary-gradient-to': themeColors.summary.gradientTo,
    '--summary-border': themeColors.summary.border,
    '--icon-primary': themeColors.icon.primary,
    '--icon-secondary': themeColors.icon.secondary,
    '--icon-muted': themeColors.icon.muted,
    
    // Feedback
    '--feedback-background': themeColors.feedback.background,
    '--feedback-text': themeColors.feedback.text,
    '--feedback-label': themeColors.feedback.label,
  };
}