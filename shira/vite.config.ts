import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const wgslRegex = /\.(wgsl)$/;

function wgslPlugin() {
	return {
		name: 'wgsl-plugin',
		transform(src: string, id: string) {
			if (wgslRegex.test(id)) {
				return {
					code: `export default \`${src}\`;`,
					map: null
				};
			}
		}
	};
}

export default defineConfig({
	plugins: [tailwindcss(), sveltekit(), wgslPlugin()],
	define: {
		__APP_VERSION__: JSON.stringify('0.1.0'),
		__BUILD_TIME__: JSON.stringify(new Date().toISOString())
	}
});
