import { button, el, flex, grid, heading, layout, photo, section, sign, text } from "../lib/nodes.mjs";

/** Only facts from Robata's page and photos. The chef's own story is still to come from Robata. */
export const about = (ctx) => ({
	title: "About",
	slug: "about",
	seo: {
		title: "About our Japanese izakaya",
		description: "Robata is a modern Japanese izakaya by Chef Alexander Sebastian, with branches in Kidapawan City, Davao City and General Santos City.",
	},
	layout: layout("about", [
		section("page-header", [
			grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
				flex("content_component", [
					heading(1, "About Robata"),
					text("A modern Japanese izakaya by Chef Alexander Sebastian, in Kidapawan City, Davao City and General Santos City.", "text-size-lead"),
				], { style: { alignSelf: "center" } }),
				photo({ ...ctx.image("robata-chef-alexander.webp", "Chef Alexander Sebastian, left, smiling with a cook in the Robata kitchen"), priority: true }),
			]),
		], { padding: "padding-section-medium" }),
		section("grill", [
			grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
				photo(ctx.image("robata-torch-grill.webp", "Cook finishing ribs with a torch over the grill")),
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
				photo(ctx.image("robata-cocktail.webp", "Pink cocktail with a foam top in a coupe glass")),
				photo(ctx.image("robata-whisky.webp", "Bottles of Japanese whisky on a lit shelf")),
				photo(ctx.image("robata-private-room.webp", "Long wooden table set for a group in the private room")),
			]),
		]),
		el("part-ref", "", { partId: ctx.part("section-branches") }, []),
	]),
});
