import { isBuiltin } from 'node:module';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'node20',
    outDir: 'dist',
    sourcemap: true,
    minify: false,
    lib: {
      entry: 'src/extension.ts',
      formats: ['cjs'],
      fileName: () => 'extension.cjs',
    },
    rolldownOptions: {
      external: (id) => id === 'vscode' || isBuiltin(id),
    },
  },
});
