import { defineConfig } from 'tsdown';

export default defineConfig({
	entry: ['src/index.ts'],
	format: 'esm',
	dts: true,
	minify: false,
	sourcemap: true,
	target: 'es2022',
	tsconfig: 'src/tsconfig.json',
	banner: {
		js: '"use client";'
	}
});
