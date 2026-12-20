import { KIDAPAWAN } from "../content/business.mjs";
import { MENU } from "../content/menu.mjs";
import { box, el, flex, grid, heading, layout, link, photo, priceList, section, sign, text } from "../lib/nodes.mjs";

/** "Sliders and bao" -> "sliders-and-bao", unless a menu group already has that id. */
const listId = (name) => {
	const id = name.toLowerCase().replace(/\W+/g, "-");
	return MENU.some((item) => item.id === id) ? {} : { htmlId: id };
};

const group = (ctx, { id, title, japanese, photo: picture, lists }) =>
	grid("menu_group layout_grid", { columns: 3, columnsTablet: 1 }, [
		flex("menu_heading", [
			flex("menu_title", [sign(japanese), heading(2, title)]),
			picture && photo(ctx.image(picture), "is-landscape"),
		]),
		grid("menu_lists", { columns: 2, columnsMobile: 1 }, lists.map(([name, items]) =>
			flex("price-list_group", [
				// A group with one list of the same name already has its heading.
				name !== title && heading(3, name, "heading-style-h4"),
				priceList(name, items),
			], lists.length === 1 ? { style: { gridColumnSpan: 2 }, devices: { mobile: { gridColumnSpan: 1 } } } : listId(name))), {
			style: { gridColumnSpan: 2 },
			devices: { tablet: { gridColumnSpan: 1 } },
		}),
	], { htmlId: id, editorLabel: `Menu: ${title}` });

export const menu = (ctx) => ({
	title: "Menu",
	slug: "menu",
	seo: {
		title: "ROBATA | MENU - Skewers, Sushi, Ramen and Steak Prices",
		description: "Menu of Robata Kidapawan with prices: skewers from ₱155, ramen from ₱290, sushi, sashimi, donburi, USDA Angus and wagyu steaks, cocktails and coffee.",
	},
	layout: layout("menu", [
		section("page-header", [
			flex("content_component", [
				heading(1, "Menu and prices"),
				text("Prices at Robata Kidapawan. Dine in, or call ahead for takeout and curbside pickup.", "text-size-lead"),
				link(KIDAPAWAN.phone.label, KIDAPAWAN.phone.href, "text-style-link"),
			]),
		], { padding: "padding-section-medium" }),
		box("menu-nav_component", [
			box("padding-global", [
				box("container-large", [
					el("container", "menu-nav_list", { tag: "nav" },
						MENU.map(({ id, nav, title }) => link(nav ?? title, `#${id}`, "menu-nav_link")),
						{ attributes: [{ name: "aria-label", value: "Menu sections" }] }),
				]),
			]),
		], { style: { position: "sticky", top: { value: 80, unit: "px" }, zIndex: 10 }, devices: { mobile: { top: { value: 68, unit: "px" } } } }),
		section("menu", MENU.map((item) => group(ctx, item)), { padding: "" }),
		el("part-ref", "", { partId: ctx.part("section-branches") }, []),
	]),
});
