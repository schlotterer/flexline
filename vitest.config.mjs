import { transformWithOxc } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	// The blocks package imports JSON metadata that needs Vite's loader.
	ssr: { noExternal: ['@wordpress/blocks'] },
	plugins: [
		{
			// Flexline's block editor modules use JSX in .js files.
			name: 'flexline-block-jsx',
			enforce: 'pre',
			transform: {
				filter: { id: /\/src\/js\/blocks\/.*\.js$/ },
				handler(code, id) {
					return transformWithOxc(code, id, { lang: 'jsx' });
				},
			},
		},
	],
	test: {
		environment: 'jsdom',
	},
});
