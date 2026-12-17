import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

const MIN_COVERAGE_PERCENT = 80;

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      globals: false,
      setupFiles: ['src/shared/testing/setupTests.ts'],
      include: ['src/**/*.test.{ts,tsx}'],
      css: false,
      coverage: {
        provider: 'v8',
        include: ['src/features/**', 'src/shared/utils/**', 'src/shared/http/**'],
        exclude: ['src/**/*.test.{ts,tsx}', 'src/**/testing/**', 'src/**/index.ts'],
        thresholds: {
          lines: MIN_COVERAGE_PERCENT,
          branches: MIN_COVERAGE_PERCENT,
          functions: MIN_COVERAGE_PERCENT,
          statements: MIN_COVERAGE_PERCENT,
        },
      },
    },
  }),
);
