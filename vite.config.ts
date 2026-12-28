import { purgeCss } from 'vite-plugin-tailwind-purgecss';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin } from 'vite';
import wasm from "vite-plugin-wasm";
import topLevelAwait from "vite-plugin-top-level-await";

function classicsCoiHeaders(): Plugin {
	const applyHeaders = (
		req: { url?: string },
		res: { setHeader: (name: string, value: string) => void },
		next: () => void
	) => {
		if (req.url && req.url.startsWith('/classics')) {
			res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
			res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
			res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
		}
		next();
	};

	return {
		name: 'classics-coi-headers',
		configureServer(server) {
			server.middlewares.use(applyHeaders);
		},
		configurePreviewServer(server) {
			server.middlewares.use(applyHeaders);
		}
	};
}

export default defineConfig({
	assetsInclude: ['src/**/*.pdf'],
	base: '/austin.engineer/',
	plugins: [
		classicsCoiHeaders(),
		wasm(),
		topLevelAwait(),
		sveltekit(),
		purgeCss(),
	],
	server: {
		port: 3015,
	}
});
