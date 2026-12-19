import { COLORS, FONT_SIZES, SPACINGS } from "../site-styles.mjs";
import { MENU } from "../content/menu.mjs";
import { box, button, flex, grid, heading, layout, priceList, section, sign, text } from "../lib/nodes.mjs";

const block = (title, children) =>
	section("style-guide", [flex("content_component", [heading(2, title, "heading-style-h3"), ...children], { style: { alignItems: "stretch" } })], {
		padding: "padding-section-medium",
	});

/** The design system, drawn with the live classes and variables. Hidden from search engines. */
export const styleGuide = () => ({
	title: "Style guide",
	slug: "style-guide",
	seo: { title: "Style guide", noIndex: true },
	layout: layout("guide", [
		section("page-header", [
			flex("content_component", [
				heading(1, "Style guide"),
				text("Colours, type, spacing and components, drawn with the site's own classes. Change them in EmVB > Site styles.", "text-size-lead"),
			]),
		], { padding: "padding-section-medium" }),
		block("Colours", [
			grid("dishes_list", { columns: 4, columnsTablet: 3, columnsMobile: 2 }, COLORS.map(({ id, name, value }) =>
				flex("swatch_item", [
					// The line of text keeps the editor from writing "Drop elements here" in the swatch.
					box("swatch_color", [], { style: { backgroundColor: { var: id } } }),
					text(name, "text-style-price"),
					text(value, "text-size-small text-color-secondary"),
				]))),
		]),
		block("Type", [
			text("heading-style-h1", "text-size-small text-color-secondary"), text("Robata grill", "heading-style-h1"),
			text("heading-style-h2", "text-size-small text-color-secondary"), text("Party platters", "heading-style-h2"),
			text("heading-style-h3", "text-size-small text-color-secondary"), text("Salads and starters", "heading-style-h3"),
			text("heading-style-h4", "text-size-small text-color-secondary"), text("Opening hours", "heading-style-h4"),
			text("text-size-lead", "text-size-small text-color-secondary"), text("Skewers, steaks, ramen and sushi by Chef Alexander Sebastian.", "text-size-lead"),
			text("body", "text-size-small text-color-secondary"), text("Take a stool and you sit facing the cooks."),
			text(`Sizes in pixels, small to large screens: ${FONT_SIZES.map(({ name, value, fluid }) => `${name} ${fluid ? `${fluid.min} to ${fluid.max}` : value.value * 16}`).join(", ")}.`, "text-size-small"),
		]),
		block("Spacing", SPACINGS.map(({ id, name, value, fluid }) =>
			flex("visit_hours", [
				text(`${name}: ${fluid ? `${fluid.min} to ${fluid.max}` : value.value * 16}px`),
				box("", [], { style: { width: { var: id, from: "spacing" }, height: { value: 16, unit: "px" }, backgroundColor: { var: "brand-red" } } }),
			]))),
		block("Buttons", [
			flex("button-group", [button("button", "#"), button("button is-secondary", "#", "button is-secondary")]),
			flex("button-group background-color-sumi", [button("button is-on-dark", "#", "button is-on-dark")], {
				style: { paddingTop: { var: "spacing-05", from: "spacing" }, paddingBottom: { var: "spacing-05", from: "spacing" }, paddingLeft: { var: "spacing-05", from: "spacing" } },
			}),
		]),
		block("Sign and price list", [
			grid("layout_grid", { columns: 2, columnsMobile: 1 }, [flex("content_component", [sign("炉端焼き")]), priceList("Example", MENU[1].lists[0][1])]),
		]),
	]),
});
