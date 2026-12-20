/** Checks the design against EmVB's own schemas, which refuse unknown keys, before it is pushed. */
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { after, before, test } from "node:test";
import { createServer } from "vite";
import { MENU, PLATTERS, fromPrice } from "./content/menu.mjs";
import { ALT } from "./content/photos.mjs";
import { PAGES, PARTS } from "./index.mjs";
import { CLASS_NAMES, siteStyles } from "./site-styles.mjs";
import { classId } from "./lib/nodes.mjs";

const ctx = {
	image: (name, alt = ALT[name]) => {
		assert.ok(existsSync(new URL(`./media/${name}`, import.meta.url)), `design/media/${name} is missing`);
		return { src: `/media/${name}`, alt, mediaId: "id", width: 10, height: 10 };
	},
	part: (slug) => slug,
};
const documents = [...PARTS, ...PAGES].map((build) => build(ctx));
const walk = (node) => [node, ...(node.children ?? []).flatMap(walk)];

let vite;
let core;
before(async () => {
	vite = await createServer({ configFile: false, logLevel: "error", server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true } });
	core = await vite.ssrLoadModule("/node_modules/@perkyzz/emvb/src/core/index.ts");
});
after(() => vite.close());

test("site styles match EmVB's schema", () => {
	const result = core.DesignSystem.safeParse(siteStyles([]));
	assert.ok(result.success, JSON.stringify(result.error?.issues, null, 1));
});

test("class names are Client-First and unique", () => {
	assert.equal(new Set(CLASS_NAMES.map(classId)).size, CLASS_NAMES.length);
	// component_element, utility-name or is-modifier: lowercase, one underscore at most.
	for (const name of CLASS_NAMES) assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*(_[a-z0-9]+(-[a-z0-9]+)*)?$/, name);
});

for (const { slug, layout } of documents) {
	test(`${slug} is a valid layout and uses known classes`, () => {
		const result = core.validateLayout(layout);
		const strict = core.Layout?.safeParse(layout);
		assert.ok(strict?.success, "unknown keys");
		assert.ok(result.ok ?? result.success, JSON.stringify(result.issues ?? result.error?.issues ?? result, null, 1).slice(0, 2000));
		const known = new Set(CLASS_NAMES.map(classId));
		const unknown = walk(layout.root).flatMap(({ classes = [] }) => classes).filter((id) => !known.has(id) && !id.startsWith("section-"));
		assert.deepEqual([...new Set(unknown)], []);
	});
}

test("every photo says what it shows", () => {
	const files = readdirSync(new URL("./media/", import.meta.url)).filter((name) => !name.startsWith("."));
	assert.deepEqual(Object.keys(ALT).sort(), files.sort());
	for (const [name, alt] of Object.entries(ALT)) assert.match(alt, /^(?!(image|photo|picture) of)[A-Z].{15,124}$/i, name);
	for (const { type, props } of documents.flatMap(({ layout }) => walk(layout.root))) {
		if (type === "image") assert.ok(props.alt, props.src);
	}
});

test("search titles follow ROBATA | PAGE - details, short enough for Google", () => {
	const titles = documents.filter(({ seo }) => seo && !seo.noIndex).map(({ seo }) => seo.title);
	assert.equal(new Set(titles).size, 8);
	for (const title of titles) assert.match(title, /^(?=.{1,60}$)ROBATA \| [A-Z ]+ - \S/);
});

test("links to menu sections land on one", () => {
	const nodes = documents.flatMap(({ layout }) => walk(layout.root));
	const ids = nodes.map(({ htmlId }) => htmlId).filter(Boolean);
	assert.equal(new Set(ids).size, ids.length, "duplicate ids");
	for (const { props } of nodes) {
		const anchor = props?.href?.match(/^(?:\/menu)?#(.+)/)?.[1];
		if (anchor) assert.ok(ids.includes(anchor), props.href);
	}
});

test("every dish has a name and a price in pesos", () => {
	const items = [...MENU.flatMap(({ lists }) => lists.flatMap(([, list]) => list)), ...PLATTERS];
	assert.equal(items.length, 131);
	for (const { title, price } of items) assert.match(`${title} ${price}`, /^\S.* ₱[\d,]+$/);
	assert.equal(fromPrice("Skewers"), "From ₱155");
	assert.equal(fromPrice("Steaks"), "From ₱400 for 100 g");
});
