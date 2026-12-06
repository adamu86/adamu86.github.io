import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { functionsMixins } from 'vite-plugin-functions-mixins';

export default defineConfig({
	build: { cssTarget: 'esnext' },
	plugins: [
		{ ...functionsMixins({ deps: ['m3-svelte'] }), enforce: 'pre' }, // PRZED tailwindcss
		tailwindcss(),
		sveltekit()
	]
});
