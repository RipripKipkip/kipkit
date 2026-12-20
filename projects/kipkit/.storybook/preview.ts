
import '../src/lib/styles/_tokens.scss';

import { definePreview } from '@storybook/angular-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';

export default definePreview({
  addons: [addonA11y(), addonDocs()],

  // Sélecteur de thème dans Storybook
  globalTypes: {
    theme: {
      description: 'Thème global de Kipkit',
      toolbar: {
        title: 'Thème',
        icon: 'circlehollow',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Clair' },
          { value: 'dark', title: 'Sombre' },
        ],
      },
    },
  },

  initialGlobals: {
    theme: 'light',
  },

  // Appliquer le thème sélectionné
  decorators: [
    (story, context) => {
      const theme =
        context.globals['theme'] === 'dark'
          ? 'dark'
          : 'light';

      document.documentElement.setAttribute(
        'data-theme',
        theme
      );

      document.body.style.backgroundColor =
        'var(--kip-background)';

      document.body.style.color =
        'var(--kip-text)';

      return story();
    },
  ],

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
