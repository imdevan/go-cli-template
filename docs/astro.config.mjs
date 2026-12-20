// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import config from './config.mjs';
import sidebar from './sidebar.mjs';

// https://astro.build/config
export default defineConfig({
	site: config.url,
	base: config.basePath,
	// Starlight >= 0.43 defaults to Astro's "attribute" strategy, which raises the
	// specificity of Starlight's component styles. Keep "where" so unscoped rules
	// in src/styles/custom.css continue to override Starlight defaults.
	scopedStyleStrategy: 'where',
	integrations: [
		starlight({
			title: config.title,
			social: [
				{ icon: 'github', label: 'GitHub', href: config.github },
			],
			customCss: [
				'./src/styles/custom.css',
			],
			sidebar: sidebar,
		}),
	],
});
