import { BRANCHES } from "../content/business.mjs";
import { box, button, el, flex, grid, heading, layout, link, text } from "../lib/nodes.mjs";

const column = (title, children) =>
	flex("footer_column", [heading(2, title, "heading-style-h4"), ...children]);

// Lucide icons (ISC licence), in the style of EmVB's own, which has none for these.
const icon = (paths) =>
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const ICONS = {
	food: { iconSvg: icon('<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>') },
	tray: { iconSvg: icon('<path d="M3 17h18"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M12 7v3"/><path d="M2 21h20"/>') },
	pin: { iconSvg: icon('<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>') },
};
const action = (label, href, iconProps) =>
	button(label, href, "action-bar_link", { ...iconProps, iconSize: "md" });

/** Phones only. The branch list has directions and a phone button for each branch. */
const actionBar = () =>
	el("container", "action-bar_component", { tag: "nav" }, [
		action("Menu", "/menu", ICONS.food),
		action("Platters", "/platters", ICONS.tray),
		action("Branches", "/#branches", ICONS.pin),
	], { attributes: [{ name: "aria-label", value: "Quick actions" }], editorLabel: "Phone action bar" });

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
						grid("footer_layout", { columns: 5, columnsTablet: 2, columnsMobile: 1 }, [
							flex("footer_column", [
								el("image", "nav_logo", { ...ctx.image("robata-logo.webp", "Robata by Chef Alexander Sebastian"), href: "/" }),
								...[["Menu and prices", "/menu"], ["Party platters", "/platters"], ["About Robata", "/about"]].map(([label, href]) =>
									link(label, href, "footer_link")),
							]),
							...BRANCHES.map(({ name, address, href, phone, messenger, facebook }) =>
								column(`Robata ${name}`, [
									text(`${address.street}, ${address.city}`, "text-color-secondary"),
									...[{ label: "Hours and map", href }, phone, messenger, facebook].map((item) => link(item.label, item.href, "footer_link")),
								])),
						]),
					]),
					box("footer_bottom", [
						text("© Robata by Chef Alexander Sebastian", "text-size-small text-color-secondary"),
					]),
				]),
			]),
		]),
		actionBar(),
	]),
});
