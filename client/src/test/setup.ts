import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';
import React from 'react';

// Extend Vitest's expect with jest-dom matchers
expect.extend(matchers);

// Clean up after each test case
afterEach(() => {
  cleanup();
});

// Mock framer-motion for tests
vi.mock('framer-motion', () => ({
  motion: {
    div: (props: any) => {
      const { children, ...rest } = props;
      return React.createElement('div', rest, children);
    },
    section: (props: any) => {
      const { children, ...rest } = props;
      return React.createElement('section', rest, children);
    },
    button: (props: any) => {
      const { children, ...rest } = props;
      return React.createElement('button', rest, children);
    },
  },
  AnimatePresence: (props: any) => props.children,
}));

// Mock assets
vi.mock('@assets/logo_1754050452815.png', () => ({
  default: '/mock-logo.png',
}));

vi.mock('@assets/wang-yai-park-hero_1754050452816.jpg', () => ({
  default: '/mock-hero.jpg',
}));