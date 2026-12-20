import { box, button, el, flex, grid, heading, layout, photo, section, sign, text } from "../lib/nodes.mjs";

/** Only facts from Robata's page and photos. The chef's own story is still to come from Robata. */
export const about = (ctx) => ({
	title: "About",
	slug: "about",
	seo: {
		title: "ROBATA | ABOUT - Japanese Izakaya by Chef Alexander",
		description: "Robata is a modern Japanese izakaya by Chef Alexander Sebastian, with branches in Kidapawan City, Davao City and General Santos City.",
	},
	layout: layout("about", [
		// The kitchen behind a noren, the split curtain in a Japanese restaurant's doorway (site.css, motion.ts).
		section("doorway", [
			flex("doorway_content", [
				heading(1, "Step inside Robata"),
				text("A modern Japanese izakaya by Chef Alexander Sebastian, in Kidapawan City, Davao City and General Santos City.", "text-size-lead"),
			]),
			box("doorway_component", [
				el("image", "doorway_image", { ...ctx.image("robata-chef-alexander.webp"), priority: true }),
				flex("noren_component", [..."ろばた"].map((letter) => text(letter, "noren_panel")), {
					attributes: [{ name: "aria-hidden", value: "true" }],
					editorLabel: "Noren: robata",
				}),
			]),
		], { padding: null }),
		section("grill", [
			grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
				photo(ctx.image("robata-torch-grill.webp")),
				flex("content_component", [
					sign("炉端焼き", "is-large"),
					heading(2, "What robata means"),
					text("Robatayaki means fireside cooking. It comes from the fishing villages of northern Japan, where food was grilled around a shared hearth.", "text-size-lead"),
					text("An izakaya is the Japanese neighbourhood pub: small plates, grilled food and drinks, ordered a few at a time and shared across the table.", "text-color-secondary"),
					button("See the skewers", "/menu#skewers", "button is-secondary"),
				], { style: { alignSelf: "center" } }),
			]),
		], { extra: { classes: ["section-grill", "background-color-surface"] } }),
		section("rooms", [
			flex("section-header_component", [
				sign("店内"),
				flex("section-header_content", [
					heading(2, "The bar and the private room in Kidapawan"),
					text("Japanese whisky, sake and wine stand behind the bar. Groups can ask for the private room.", "text-size-lead"),
				]),
			]),
			grid("gallery_list", { columns: 3, columnsMobile: 1 }, [
				photo(ctx.image("robata-cocktail.webp")),
				photo(ctx.image("robata-whisky.webp")),
				photo(ctx.image("robata-private-room.webp")),
			]),
		]),
		el("part-ref", "", { partId: ctx.part("section-branches") }, []),
	]),
});
