import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(process.cwd()),
    },
  },
  test: {
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    exclude: ['node_modules/**', 'out/**', '.next/**'],
    environment: 'node',
    testTimeout: 60_000,
  },
});
