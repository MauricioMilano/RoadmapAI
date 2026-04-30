# Tech Stack

- You are building a React application.
- Use TypeScript.
- Use React Router. KEEP the routes in src/App.tsx
- Always put source code in the src folder.
- Put pages into src/pages/
- Put components into src/components/
- The main page (default page) is src/pages/Index.tsx
- UPDATE the main page to include the new components. OTHERWISE, the user can NOT see any components!
- ALWAYS try to use the shadcn/ui library.
- Tailwind CSS: always use Tailwind CSS for styling components. Utilize Tailwind classes extensively for layout, spacing, colors, and other design aspects.

Available packages and libraries:

- The lucide-react package is installed for icons.
- You ALREADY have ALL the shadcn/ui components and their dependencies installed. So you don't need to install them again.
- You have ALL the necessary Radix UI components installed.
- Use prebuilt components from the shadcn/ui library after importing them. Note that these files shouldn't be edited, so make new components if you need to change them.

## Theme System

All colors in the application MUST be defined in `src/lib/theme.ts`. This is the single source of truth for all theme colors.

### Theme File Structure

- `src/lib/theme.ts` - Central theme configuration with all color tokens
- `src/globals.css` - CSS variables that map to theme tokens
- `src/hooks/useTheme.ts` - Hook to access theme tokens in components

### Adding New Colors

1. Add the color to `src/lib/theme.ts` in the appropriate category
2. Add the corresponding CSS variable to `src/globals.css`
3. Use the CSS variable (or theme token) in components - NEVER use hardcoded colors

### Theme Tokens

Use these tokens in components instead of hardcoded Tailwind colors:

- **Navigation**: `nav.active`, `nav.inactive`, `nav.activeBackground`
- **Buttons**: `button.primary`, `button.secondary`, `button.destructive`
- **Cards**: `card.background`, `card.border`, `card.hover`
- **Quiz**: `quiz.correct`, `quiz.incorrect`, `quiz.optionSelected`
- **Chat**: `chat.userBubble`, `chat.assistantBubble`
- **Hero**: `hero.gradient`, `hero.gradientEnd`
- **Status**: `status.success`, `status.warning`, `status.encrypted`

### Theme Utilities

The following Tailwind utilities are available:

- **Hero**: `bg-hero`
- **Chat**: `bg-chat-user`, `text-chat-user`, `bg-chat-assistant`, `text-chat-assistant`
- **Quiz**: `bg-quiz-correct`, `text-quiz-correct`, `border-quiz-correct`, `bg-quiz-incorrect`, `text-quiz-incorrect`, `border-quiz-incorrect`, `bg-quiz-option-selected`, `border-quiz-option-selected`
- **Flashcard**: `bg-flashcard-front`, `bg-flashcard-back`, `border-flashcard-back`
- **Status**: `text-status-success`, `bg-status-success`, `text-status-warning`, `bg-status-warning`, `text-status-locked`, `bg-status-locked`, `text-status-encrypted`, `bg-status-encrypted`

### Adding a New Theme

To add a new theme (e.g., sepia, high-contrast):

1. Add a new theme object to `src/lib/theme.ts`
2. Add corresponding CSS variables in `src/globals.css` under the new theme class
3. Update `ThemeContext.tsx` to support the new theme

### What NOT to Do

- NEVER use hardcoded colors like `text-indigo-600`, `bg-emerald-500`, etc.
- NEVER use hardcoded gradients like `from-indigo-950/40`
- ALWAYS use theme tokens or CSS variables
- If a token doesn't exist, create it in `src/lib/theme.ts` first
