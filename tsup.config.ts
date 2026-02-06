import { defineConfig } from 'tsup';

export default defineConfig({
    // 1. Entry point: Tell tsup where your server starts
    entry: ['src/server.ts'],

    // 2. Output format: Force ESM as required by MCP SDK
    format: ['esm'],

    // 3. Clean: Remove the previous build before starting a new one
    clean: true,

    // 4. Minify: Reduce the size of the final bundle for distribution
    minify: true,

    // 5. dts: Generate declaration files (useful if others import your logic)
    dts: false,

    // 6. Splitting: Ensures your blueprints are bundled efficiently
    splitting: false,

    // 7. Sourcemap: Essential for debugging your compiled code
    sourcemap: true,

    // 8. OutDir: Standard location for compiled code
    outDir: 'build',

    // 9. Shims: Provides compatibility for Node.js built-ins in ESM
    shims: true,
});