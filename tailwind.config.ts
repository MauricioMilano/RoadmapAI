import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Semantic colors
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
        info: {
          DEFAULT: "hsl(var(--info))",
          foreground: "hsl(var(--info-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    plugin(function({ addUtilities }) {
      addUtilities({
        // Hero gradient
        '.bg-hero': {
          'background': 'linear-gradient(to bottom right, hsl(var(--hero-gradient-start)), hsl(var(--hero-gradient-end)))',
        },
        // Chat bubbles
        '.bg-chat-user': {
          'background-color': 'hsl(var(--chat-user-bubble))',
        },
        '.text-chat-user': {
          'color': 'hsl(var(--chat-user-bubble-foreground))',
        },
        '.bg-chat-assistant': {
          'background-color': 'hsl(var(--chat-assistant-bubble))',
        },
        '.text-chat-assistant': {
          'color': 'hsl(var(--chat-assistant-bubble-foreground))',
        },
        // Quiz colors
        '.bg-quiz-correct': {
          'background-color': 'hsl(var(--quiz-correct))',
        },
        '.text-quiz-correct': {
          'color': 'hsl(var(--quiz-correct))',
        },
        '.border-quiz-correct': {
          'border-color': 'hsl(var(--quiz-correct))',
        },
        '.bg-quiz-incorrect': {
          'background-color': 'hsl(var(--quiz-incorrect))',
        },
        '.text-quiz-incorrect': {
          'color': 'hsl(var(--quiz-incorrect))',
        },
        '.border-quiz-incorrect': {
          'border-color': 'hsl(var(--quiz-incorrect))',
        },
        '.bg-quiz-option-selected': {
          'background-color': 'hsl(var(--quiz-option-selected) / 0.3)',
        },
        '.border-quiz-option-selected': {
          'border-color': 'hsl(var(--quiz-option-selected))',
        },
        // Flashcard colors
        '.bg-flashcard-front': {
          'background-color': 'hsl(var(--flashcard-front))',
        },
        '.bg-flashcard-back': {
          'background-color': 'hsl(var(--flashcard-back) / 0.1)',
        },
        '.border-flashcard-back': {
          'border-color': 'hsl(var(--flashcard-back-border) / 0.2)',
        },
        // Status colors
        '.text-status-success': {
          'color': 'hsl(var(--status-success))',
        },
        '.bg-status-success': {
          'background-color': 'hsl(var(--status-success) / 0.3)',
        },
        '.text-status-warning': {
          'color': 'hsl(var(--status-warning))',
        },
        '.bg-status-warning': {
          'background-color': 'hsl(var(--status-warning) / 0.3)',
        },
        '.text-status-locked': {
          'color': 'hsl(var(--status-locked))',
        },
        '.bg-status-locked': {
          'background-color': 'hsl(var(--status-locked) / 0.3)',
        },
        '.text-status-encrypted': {
          'color': 'hsl(var(--status-encrypted))',
        },
        '.bg-status-encrypted': {
                  'background-color': 'hsl(var(--status-encrypted) / 0.3)',
                },
                // Summary gradient
                '.bg-summary': {
                  'background': 'linear-gradient(to bottom right, hsl(var(--summary-gradient-from)), hsl(var(--summary-gradient-to)))',
                },
                '.from-summary': {
                  '--gradient-from': 'hsl(var(--summary-gradient-from))',
                },
                '.to-summary': {
                  '--gradient-to': 'hsl(var(--summary-gradient-to))',
                },
                '.border-summary': {
                  'border-color': 'hsl(var(--summary-border) / 0.5)',
                },
                // Icon colors
                                '.text-icon-primary': {
                                  'color': 'hsl(var(--icon-primary))',
                                },
                                '.text-icon-secondary': {
                                  'color': 'hsl(var(--icon-secondary))',
                                },
                                '.text-icon-muted': {
                                  'color': 'hsl(var(--icon-muted))',
                                },
                                // Feedback colors
                                '.bg-feedback': {
                                  'background-color': 'hsl(var(--feedback-background) / 0.2)',
                                },
                                '.text-feedback': {
                                  'color': 'hsl(var(--feedback-text))',
                                },
                                '.text-feedback-label': {
                                  'color': 'hsl(var(--feedback-label))',
                                },
                              });
                            }),
                          ],
                        } satisfies Config;
