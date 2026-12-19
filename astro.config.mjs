import node from "@astrojs/node";
import react from "@astrojs/react";
import { emvb } from "@perkyzz/emvb";
import { defineConfig } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";

// Where the live database and uploads are kept: the project folder locally, a volume on a host.
const DATA = process.env.EMDASH_DATA_DIR ?? ".";

export default defineConfig({
	output: "server",
	// 4321 belongs to other local projects.
	server: { port: 4340 },
	adapter: node({
		mode: "standalone",
	}),
	build: { inlineStylesheets: "always" },
	image: {
		layout: "constrained",
		responsiveStyles: true,
		// Only this site's own uploads may be resized.
		remotePatterns: ["http://localhost", process.env.EMDASH_SITE_URL].filter(Boolean).map((url) => ({
			hostname: new URL(url).hostname,
			pathname: "/_emdash/api/media/file/**",
		})),
	},
	// The homepage is the EmVB page with the slug "home".
	redirects: { "/home": "/" },
	integrations: [
		react(),
		emdash({
			database: sqlite({ url: `file:${DATA}/data.db` }),
			storage: local({
				directory: `${DATA}/uploads`,
				baseUrl: "/_emdash/api/media/file",
			}),
			plugins: [emvb({ canvasStyles: ["/styles/site.css"] })],
		}),
	],
	devToolbar: { enabled: false },
});
