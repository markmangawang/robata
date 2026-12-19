import { CONTACT } from "../content/business.mjs";
import { box, button, el, flex, heading, layout } from "../lib/nodes.mjs";

const PAGES = [["Menu", "/menu"], ["Platters", "/platters"], ["About", "/about"], ["Visit", "/visit"]];
const menuItems = () => PAGES.map(([text, href]) => el("menu-item", "", { text, href }, []));

export const header = (ctx) => ({
	title: "Header",
	slug: "header",
	part_type: "header",
	on: [["general", "entire_site"]],
	layout: layout("header", [
		box("nav_component", [
			box("padding-global", [
				box("container-large", [
					flex("nav_layout", [
						box("nav_brand", [
							el("image", "nav_logo", { ...ctx.image("robata-logo.png", "Robata, home"), href: "/", priority: true }),
						]),
						el("menu", "nav_menu", { direction: "row", label: "Main" }, menuItems()),
						button(`Call ${CONTACT.phone.label}`, CONTACT.phone.href, "button nav_call"),
						// An icon, because "Menu" on a restaurant site means the food.
						button("", undefined, "button is-secondary nav_menu-button", { iconId: "menu", iconSize: "lg" }, {
							htmlId: "nav-menu-button",
							editorLabel: "Open navigation",
							attributes: [{ name: "aria-label", value: "Open navigation" }],
						}),
					]),
				]),
			]),
			// On the element, not the class: EmVB only makes the header stick for an element's own style.
		], { style: { position: "sticky", top: { value: 0, unit: "px" }, zIndex: 50 } }),
	]),
});

export const mobileMenu = () => ({
	title: "Mobile menu",
	slug: "mobile-menu",
	part_type: "popup",
	on: [["general", "entire_site"]],
	triggers: {
		schemaVersion: 1,
		open: [{ type: "click", selector: "#nav-menu-button" }],
		advanced: {},
		panel: { edge: "right", size: "medium" },
	},
	layout: layout("mobile", [
		flex("nav_panel", [
			// Also the name screen readers announce for the panel.
			heading(2, "Robata", "heading-style-h4"),
			el("menu", "nav_panel-menu", { direction: "column", label: "Main" }, [
				el("menu-item", "", { text: "Home", href: "/" }, []),
				...menuItems(),
			]),
			button(`Call ${CONTACT.phone.label}`, CONTACT.phone.href),
		]),
	]),
});
