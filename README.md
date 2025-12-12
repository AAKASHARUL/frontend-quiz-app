# Front-End Dev Assignment

Pixel-perfect desktop quiz UI built with React + TypeScript + Tailwind. Includes animated paw sticker, step progress, and result count-up animation.

## Tech Stack
- React 19 + TypeScript
- Vite
- Tailwind CSS 3
- clsx for class merging

## Getting Started
1. Install deps
   ```bash
   npm install
   ```
2. Run dev server
   ```bash
   npm run dev
   ```
   Then open the shown localhost URL (desktop viewport).
3. Production build
   ```bash
   npm run build
   npm run preview
   ```

## Project Structure
- `src/components/Layout`: gradient frame + card shell
- `src/components/Typography`: heading + helper text
- `src/components/Progress`: step bar
- `src/components/Quiz`: question card, answers, navigation buttons
- `src/components/Stickers`: animated paw + speech bubble
- `src/components/Result`: score header, counter, actions
- `src/hooks`: quiz state + count-up animation
- `src/data/quiz.ts`: quiz seed data
- `src/types`: shared quiz types

## Notes on Design Fidelity
- Colors and spacing matched from the provided Figma screenshots (light blue background `#EEF8FB`, deep teal text `#1F6E8C`, pale blue panels).
- Gradient frame uses `from #9BD3EA via #65C8E0 to #D1D9F1` with soft shadow.
- Typography: Playfair Display for headings, Inter for body.
- Progress bar animates fill per question. Options have hover/press elevation. Buttons have soft shadows.
- Paw sticker and “Best of Luck!” speech bubble are lightweight CSS shapes with wiggle/float loops; replace with real assets by dropping images at `src/assets/paw.png` and `src/assets/speech.png` and swapping the backgrounds inside `PawSticker`.
- Result screen counts up from 0 to 62% to mirror the design. Adjust `targetScore` in `App.tsx` if you want to use computed correctness instead.

## Accessibility
- Semantic buttons with focus outlines.
- Progress bar is decorative; question position is announced via sr-only text.
- Color contrast sticks to teal/blue on light background; add further tuning if needed.

## Deploy to Vercel
1. Push to a Git repo.
2. In Vercel, “New Project” → import repo.
3. Framework preset: Vite.
4. Build command: `npm run build`; Output dir: `dist`.
5. Deploy. Vercel will handle previews and production.
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
