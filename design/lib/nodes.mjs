/** Small builders for EmVB layout documents, so pages read as structure rather than JSON. */

export const LAYOUT_SCHEMA_VERSION = 18;

/** Client-First name (`hero_component`) to the id EmVB allows (`hero-component`). */
export const classId = (name) => name.replaceAll("_", "-");

/**
 * One element. `classes` is a space-separated list of Client-First names.
 * `extra` holds shared node fields: htmlId, attributes, bind, style, hiddenOn, editorLabel.
 */
export function el(type, classes = "", props = {}, children, extra = {}) {
	const ids = classes.split(" ").filter(Boolean).map(classId);
	return {
		type,
		props,
		...(ids.length > 0 ? { classes: ids } : {}),
		...(children ? { children: children.filter(Boolean) } : {}),
		...extra,
	};
}

/** A plain div: no gap or alignment. For those, use `flex` (a class sets its direction). */
export const box = (classes, children, extra) => el("div-block", classes, {}, children, extra);
export const flex = (classes, children, extra) => el("flexbox", classes, {}, children, extra);
export const grid = (classes, props, children, extra) => el("grid", classes, props, children, extra);
export const heading = (level, text, classes, extra) =>
	el("heading", classes, { level, text }, undefined, extra);
export const text = (value, classes, extra) => el("text", classes, { text: value }, undefined, extra);
export const link = (value, href, classes, extra) =>
	el("link", classes, { text: value, href }, undefined, extra);
export const button = (value, href, classes = "button", props = {}, extra) =>
	el("button", classes, { text: value, href, ...props }, undefined, extra);
/** Japanese sign: the logo's red frame, set vertically by site.css. Decorative, so hidden from screen readers. */
export const sign = (value, classes = "") =>
	text(value, `sign_component ${classes}`.trim(), {
		attributes: [{ name: "aria-hidden", value: "true" }],
		editorLabel: `Sign: ${value}`,
	});
/** A cropped photo: the frame holds the shape, so site.css can zoom the picture inside it. */
export const photo = (image, classes = "", extra) =>
	box(`image_wrapper ${classes}`.trim(), [el("image", "image_cover", image)], extra);
/** A list of dishes and prices, edited in EmVB as one Price list. */
export const priceList = (label, items, classes = "price-list_component") =>
	el("price-list", classes, { label }, items.map(({ title, price, description }) =>
		el("price-list-item", "", { title, price, ...(description ? { description } : {}) })));

/**
 * The Client-First section skeleton:
 * section_name > padding-global > container-large > padding-section-* > children
 */
export function section(name, children, options = {}) {
	const { container = "container-large", padding = "padding-section-large", tag = "section" } = options;
	const inner = padding ? [box(padding, children)] : children;
	return el(
		"container",
		`section_${name}`,
		{ tag },
		[box("padding-global", [box(container, inner)])],
		{ editorLabel: `Section: ${name}`, ...options.extra },
	);
}

/** Numbers every node (`home-001`), so a rebuild gives the same ids, and wraps the document. */
export function layout(prefix, children, rootExtra = {}) {
	let count = 0;
	const number = (node) => ({
		id: `${prefix}-${String(++count).padStart(3, "0")}`,
		...node,
		...(node.children ? { children: node.children.map(number) } : {}),
	});
	return {
		schemaVersion: LAYOUT_SCHEMA_VERSION,
		root: number(el("container", "", {}, children, rootExtra)),
	};
}
