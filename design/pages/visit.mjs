import { ADDRESS, CONTACT, DIRECTIONS } from "../content/business.mjs";
import { button, el, flex, grid, heading, layout, link, section, text } from "../lib/nodes.mjs";
import { visitDetails } from "../theme/visit.mjs";

export const visit = () => ({
	title: "Visit",
	slug: "visit",
	seo: {
		title: "Address, hours and contact",
		description: "Robata is on Quezon Boulevard, Poblacion, Kidapawan City. Open daily from 11 AM. Call 0947-382-3747 or send a message on Messenger.",
	},
	layout: layout("visit", [
		section("page-header", [
			grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
				flex("content_component", [
					heading(1, "Visit Robata"),
					text("Open daily from 11 AM for dine-in, takeout and curbside pickup.", "text-size-lead"),
					flex("button-group", [
						button("Get directions", DIRECTIONS),
						button(`Call ${CONTACT.phone.label}`, CONTACT.phone.href, "button is-secondary"),
					]),
				]),
				flex("content_component", [
					visitDetails(2),
					flex("visit_row", [
						heading(2, "Messages", "heading-style-h4"),
						link("Robata Kidapawan on Messenger", CONTACT.messenger.href, "text-style-link"),
						link(CONTACT.email.label, CONTACT.email.href, "text-style-link"),
					]),
				], { style: { alignItems: "stretch" } }),
			]),
		], { padding: "padding-section-medium" }),
		section("map", [
			flex("content_component", [
				heading(2, "Map"),
				el("map", "", {
					address: `Robata Kidapawan, ${ADDRESS.street}, ${ADDRESS.city}`,
					provider: "google",
					zoom: 17,
					embed: true,
					height: 460,
				}, undefined, { style: { width: { value: 100, unit: "%" } } }),
			]),
		], { padding: "padding-section-medium", extra: { classes: ["section-map", "background-color-white"] } }),
	]),
});
