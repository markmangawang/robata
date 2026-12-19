import { CONTACT } from "../content/business.mjs";
import { PLATTERS } from "../content/menu.mjs";
import { button, el, flex, grid, heading, layout, photo, section, text } from "../lib/nodes.mjs";

export const platters = (ctx) => ({
	title: "Platters",
	slug: "platters",
	seo: {
		title: "Party platters",
		description: "Sushi, ribs and mixed food platters for parties in Kidapawan City, from ₱1,200. Order by phone or Messenger.",
	},
	layout: layout("platters", [
		section("page-header", [
			grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
				flex("content_component", [
					heading(1, "Party platters"),
					text("Five trays of sushi, ribs and hot food for gatherings at home or at work. Order by phone or Messenger.", "text-size-lead"),
					flex("button-group", [
						button(`Call ${CONTACT.phone.label}`, CONTACT.phone.href),
						button("Order on Messenger", CONTACT.messenger.href, "button is-secondary"),
					]),
				], { style: { alignSelf: "center" } }),
				photo({ ...ctx.image("robata-sushi-platter.webp", "Box filled with rows of assorted sushi rolls"), priority: true }, "is-square"),
			]),
		], { padding: "padding-section-medium" }),
		section("platter-list", [
			flex("section-header_component", [heading(2, "What is in each platter")]),
			...PLATTERS.map(({ title, price, contents }) =>
				grid("platter_item", { columns: 3, columnsTablet: 1 }, [
					heading(3, title),
					contents ? el("list", "", { items: contents, ordered: false }) : text("One tray of ribs.", "text-color-secondary"),
					text(price, "platter_price"),
				])),
		], { extra: { classes: ["section-platter-list", "background-color-white"] } }),
		section("catering", [
			grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
				photo(ctx.image("robata-catering.webp", "Buffet table with tempura, fried chicken and trays of sushi"), "is-landscape"),
				flex("content_component", [
					heading(2, "Food for larger events"),
					text("Robata has set out full tables of sushi, tempura and sliders for events. Send the date and the number of guests, and ask what is possible.", "text-size-lead"),
					button("Ask about an event", CONTACT.messenger.href, "button is-on-dark"),
				], { style: { alignSelf: "center" } }),
			]),
		], { extra: { classes: ["section-catering", "background-color-sumi"] } }),
		el("part-ref", "", { partId: ctx.part("section-visit") }, []),
	]),
});
