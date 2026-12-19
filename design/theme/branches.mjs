import { BRANCHES } from "../content/business.mjs";
import { box, button, flex, grid, heading, layout, link, section, sign, text } from "../lib/nodes.mjs";

const row = (title, children) => flex("branch_row", [heading(3, title, "heading-style-h4"), ...children]);

export const branchDetails = ({ address, map, hours, phone, email, facebook }) => [
	row("Address", [
		text([address.street, address.city, address.region].join(", ") + (address.postcode ? ` ${address.postcode}` : "")),
		link("Open in Google Maps", map, "text-style-link"),
	]),
	row("Opening hours", [
		...hours.map(({ label, time }) => flex("branch_hours", [text(label), text(time, "text-style-price")])),
		// Until Robata confirms its hours.
		text("Call ahead to confirm today’s hours.", "text-size-small text-color-secondary"),
	]),
	row("Contact", [phone, email, facebook].filter(Boolean).map(({ label, href }) => link(label, href, "text-style-link"))),
];

const card = ({ name, japanese, href, address, hours, phone, directions }) =>
	flex("branch_item", [
		flex("branch_heading", [heading(3, name, "heading-style-h2"), sign(japanese)]),
		text(`${address.street}, ${address.city}`, "text-size-lead"),
		box("", hours.map(({ label, time }) => flex("branch_hours", [text(label), text(time, "text-style-price")]))),
		flex("button-group", [
			button("Get directions", directions),
			button(`Call ${phone.label}`, phone.href, "button is-secondary"),
		]),
		link(`More about Robata ${name}`, href, "text-style-link"),
	]);

/** One section used by several pages: edit it once in Theme Builder. */
export const branchesSection = () => ({
	title: "Section: Branches",
	slug: "section-branches",
	part_type: "section",
	on: [],
	layout: layout("branches-section", [
		section("branches", [
			flex("section-header_component", [heading(2, "Four places by the fire")]),
			grid("layout_grid", { columns: 2, columnsTablet: 1 }, BRANCHES.map(card)),
		], { extra: { htmlId: "branches" } }),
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
