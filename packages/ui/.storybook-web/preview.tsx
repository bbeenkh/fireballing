import type { Preview } from '@storybook/react';
import '../lib/index.css';
import './storybook-rn-compat.css';
import { colorTokens } from '../lib/tokens';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'surface',
      values: [
        { name: 'surface', value: colorTokens.surface },
        { name: 'background', value: colorTokens.background },
      ],
    },
  },
};

export default preview;
