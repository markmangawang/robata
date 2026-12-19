import { ADDRESS_LINE, CONTACT, DIRECTIONS, HOURS } from "../content/business.mjs";
import { box, button, el, flex, grid, heading, layout, link, photo, section, sign, text } from "../lib/nodes.mjs";

export const visitDetails = (level = 3) =>
	flex("content_component", [
		flex("visit_row", [heading(level, "Address", "heading-style-h4"), text(ADDRESS_LINE)]),
		flex("visit_row", [
			heading(level, "Opening hours", "heading-style-h4"),
			...HOURS.map(({ label, time }) => flex("visit_hours", [text(label), text(time, "text-style-price")])),
			// Until Robata confirms its hours.
			text("Call ahead to confirm today’s hours.", "text-size-small text-color-secondary"),
		]),
		flex("visit_row", [
			heading(level, "Phone", "heading-style-h4"),
			link(CONTACT.phone.label, CONTACT.phone.href, "text-style-link"),
		]),
		flex("visit_row", [
			heading(level, "Reservations", "heading-style-h4"),
			text("Reserve a table or the private room by phone or Messenger."),
		]),
	]);

/** One section used by several pages: edit it once in Theme Builder. */
export const visitSection = (ctx) => ({
	title: "Section: Visit",
	slug: "section-visit",
	part_type: "section",
	on: [],
	layout: layout("visit-section", [
		section("visit", [
			grid("layout_grid", { columns: 2, columnsMobile: 1 }, [
				photo(ctx.image("robata-counter.webp", "Row of wooden stools along the concrete counter, facing the open kitchen"), "is-landscape"),
				flex("content_component", [
					flex("section-header_component", [
						sign("営業案内"),
						flex("section-header_content", [heading(2, "Find us on Quezon Boulevard")]),
					], { style: { marginBottom: { value: 0, unit: "px" } } }),
					visitDetails(),
					flex("button-group", [
						button("Get directions", DIRECTIONS),
						button("Message on Messenger", CONTACT.messenger.href, "button is-secondary"),
					]),
				]),
			]),
		], { extra: { classes: ["section-visit", "background-color-white"] } }),
	]),
});

export const notFound = () => ({
	title: "Page not found",
	slug: "not-found",
	part_type: "error_404",
	on: [["singular", "not_found"]],
	layout: layout("not-found", [
		section("not-found", [
			flex("content_component", [
				heading(1, "Page not found"),
				text("This address is not on the site. The menu is a good place to go next.", "text-size-lead"),
				flex("button-group", [button("See the menu", "/menu"), button("Go to the homepage", "/", "button is-secondary")]),
			]),
		]),
	]),
});
