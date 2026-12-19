import { ADDRESS, CONTACT, DIRECTIONS, HOURS } from "../content/business.mjs";
import { box, el, flex, grid, heading, layout, link, text } from "../lib/nodes.mjs";

const column = (title, children) =>
	flex("footer_column", [heading(2, title, "heading-style-h4"), ...children]);

export const footer = (ctx) => ({
	title: "Footer",
	slug: "footer",
	part_type: "footer",
	on: [["general", "entire_site"]],
	layout: layout("footer", [
		box("footer_component", [
			box("padding-global", [
				box("container-large", [
					box("padding-section-medium", [
						grid("footer_layout", { columns: 4, columnsTablet: 2, columnsMobile: 1 }, [
							flex("footer_column", [
								el("image", "nav_logo", { ...ctx.image("robata-logo.png", "Robata by Chef Alexander Sebastian"), href: "/" }),
							]),
							column("Address", [
								text(`${ADDRESS.street}, ${ADDRESS.city}`, "text-color-inverse-muted"),
								link("Open in Google Maps", DIRECTIONS, "footer_link"),
							]),
							column("Opening hours", HOURS.map(({ label, time }) =>
								text(`${label}, ${time}`, "text-color-inverse-muted"))),
							column("Contact", [CONTACT.phone, CONTACT.messenger, CONTACT.facebook, CONTACT.email].map(({ label, href }) =>
								link(label, href, "footer_link"))),
						]),
					]),
					box("footer_bottom", [
						text("© Robata by Chef Alexander Sebastian", "text-size-small text-color-inverse-muted"),
					]),
				]),
			]),
		]),
	]),
});
