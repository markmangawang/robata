/**
 * Publishes the design in this folder to a running site through its API.
 *
 *   npm run design:push             creates what is missing and leaves everything else alone
 *   npm run design:push -- --force  also overwrites site styles, theme parts and pages
 *
 * After the first push the editor is the source of truth: --force discards changes made there.
 *
 * SITE_URL      default http://localhost:4340
 * EMDASH_TOKEN  API token. Without it the script uses the dev server's sign-in, which only exists
 *               under `astro dev` and creates a "Dev Admin" account.
 */
import { readFile, readdir } from "node:fs/promises";
import { EmDashClient } from "emdash/client";
import { ALT } from "./content/photos.mjs";
import { PAGES, PARTS } from "./index.mjs";
import { FONTS, siteStyles } from "./site-styles.mjs";

const force = process.argv.includes("--force");
const token = process.env.EMDASH_TOKEN;
const client = new EmDashClient({
	baseUrl: process.env.SITE_URL ?? "http://localhost:4340",
	...(token ? { token } : { devBypass: true }),
});
// Plugin routes want the CSRF header on reads too; the client only adds it to writes.
const emvb = (method, route, body) =>
	client.request(method, `/plugins/emvb/${route}`, body, { "X-EmDash-Request": "1" });
const log = (action, what) => console.log(`${action.padEnd(8)} ${what}`);

const collections = await client.collections();
if (!collections.some(({ slug }) => slug === "emvb_pages")) {
	throw new Error("Open EmVB in the admin and press “Set up EmVB” first.");
}

const media = await pushMedia();
await pushStyles();
await pushDesign();

// ---------- Steps ----------

/** Uploads design/media once and answers file name -> media item. */
async function pushMedia() {
	const items = new Map();
	let cursor;
	do {
		const page = await client.mediaList({ limit: 100, cursor });
		for (const item of page.items) items.set(item.filename, item);
		cursor = page.nextCursor;
	} while (cursor);

	const folder = new URL("./media/", import.meta.url);
	for (const name of await readdir(folder)) {
		if (items.has(name) || name.startsWith(".")) continue;
		items.set(name, await client.mediaUpload(await readFile(new URL(name, folder)), name, { alt: ALT[name] }));
		log("uploaded", name);
	}
	return items;
}

async function pushStyles() {
	const current = await emvb("GET", "design/draft");
	if (current.design.classes.length > 0 && !force) return log("kept", "site styles");
	const fonts = await Promise.all(FONTS.map(async ({ id, name, family, fallback, faces }) => {
		const imported = await Promise.all(
			faces.map((weight) => emvb("POST", "fonts/google", { family, weight, style: "normal" })),
		);
		return { id, name, value: `"${family}", ${fallback}`, family, source: "google", faces: imported.flatMap((font) => font.faces) };
	}));
	const { revision } = await emvb("POST", "design/save", { design: siteStyles(fonts), revision: current.revision });
	await emvb("POST", "design/publish", { publishedRevision: current.publishedRevision });
	log("saved", `site styles (revision ${revision})`);
}

async function pushDesign() {
	const partIds = new Map();
	const ctx = {
		image: (name, alt = ALT[name]) => {
			const item = media.get(name);
			if (!item) throw new Error(`design/media/${name} is missing`);
			return { src: mediaUrl(item), alt, mediaId: item.id, width: item.width, height: item.height };
		},
		part: (slug) => partIds.get(slug),
	};
	for (const build of PARTS) {
		const { slug, on, ...data } = build(ctx);
		const rules = on.map(([group, name, args = {}], i) => ({ id: `${slug}-${i}`, op: "include", group, name, args }));
		partIds.set(slug, await upsert("emvb_theme_parts", { slug, data: { ...data, conditions: { schemaVersion: 1, rules } } }));
	}
	for (const build of PAGES) {
		const { slug, seo, ...data } = build(ctx);
		await upsert("emvb_pages", { slug, data }, { image: mediaUrl(media.get("robata-share-lettering.jpg")), ...seo });
	}
}

// ---------- Helpers ----------

/** Creates and publishes an entry unless its slug exists; --force updates it instead. */
async function upsert(collection, { slug, ...input }, seo) {
	const existing = await findBySlug(collection, slug);
	if (existing && !force) {
		log("kept", `${collection}/${slug}`);
		return existing.id;
	}
	const { id } = existing
		? await client.update(collection, existing.id, input)
		: await client.create(collection, { slug, ...input });
	// The client's own create and update leave `seo` out.
	if (seo) await client.request("PUT", `/content/${collection}/${id}`, { seo });
	await client.publish(collection, id);
	log(existing ? "updated" : "created", `${collection}/${slug}`);
	return id;
}

async function findBySlug(collection, slug) {
	for await (const item of client.listAll(collection)) if (item.slug === slug) return item;
}

function mediaUrl(item) {
	return item.url ?? `/_emdash/api/media/file/${item.storageKey}`;
}
