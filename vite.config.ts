import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter(),
			// Trusted origin for CSRF checks when no proxy tells the server it is behind http
			// (the Docker demo sets it at build time); unset, it comes from the request.
			paths: { origin: process.env.ORIGIN || undefined }
		})
	],
	test: {
		include: ['src/**/*.test.ts'],
		exclude: ['src/**/*.int.test.ts']
	}
});
