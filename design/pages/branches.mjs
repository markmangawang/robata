import { AZUELA, GENSAN, KIDAPAWAN, TULIP } from "../content/business.mjs";
import { button, el, flex, grid, heading, layout, photo, section, sign, text } from "../lib/nodes.mjs";
import { branchDetails } from "../theme/branches.mjs";

/** One page per branch: search engines rank a place by its own page. */
const branchPage = (branch, { seo, lead, image, more }) => (ctx) => ({
	title: branch.name,
	slug: branch.slug,
	seo,
	layout: layout(branch.slug, [
		section("page-header", [
			grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
				flex("content_component", [
					sign(branch.japanese),
					heading(1, `Robata ${branch.name}`),
					text(lead, "text-size-lead"),
					flex("button-group", [
						button("Get directions", branch.directions),
						button(`Call ${branch.phone.label}`, branch.phone.href, "button is-secondary"),
						button("Message on Messenger", branch.messenger.href, "button is-secondary"),
					]),
				], { style: { alignSelf: "center" } }),
				photo({ ...ctx.image(...image), priority: true }),
			]),
		], { padding: "padding-section-medium" }),
		section("details", [
			grid("layout_grid", { columns: 2, columnsTablet: 1 }, [
				flex("content_component", [heading(2, "Address and hours"), ...branchDetails(branch)], { style: { alignItems: "stretch" } }),
				flex("content_component", more(ctx), { style: { alignItems: "stretch" } }),
			]),
		], { extra: { classes: ["section-details", "background-color-surface"] } }),
		section("map", [
			flex("content_component", [
				heading(2, `Map to Robata ${branch.name}`, "heading-style-h3"),
				el("map", "", { address: branch.place, provider: "google", zoom: 17, embed: true, height: 460 }, undefined, {
					style: { width: { value: 100, unit: "%" } },
				}),
			]),
		], { padding: "padding-section-medium" }),
	]),
});

export const kidapawan = branchPage(KIDAPAWAN, {
	seo: {
		title: "Japanese restaurant in Kidapawan City",
		description: "Robata Kidapawan on Quezon Boulevard, Poblacion: skewers, steaks, ramen and sushi, with a private room. Open daily from 11 AM. Call 0947-382-3747.",
	},
	lead: "Japanese restaurant on Quezon Boulevard, with a long counter in front of the open kitchen and a private room for groups.",
	image: ["robata-counter.webp", "Row of wooden stools along the concrete counter, facing the open kitchen"],
	more: (ctx) => [
		heading(2, "The private room"),
		photo(ctx.image("robata-private-room.webp", "Long wooden table set for a group in the private room"), "is-landscape"),
		text("To reserve a table or the private room, call or send the date, time and number of guests on Messenger."),
	],
});

/** A branch whose own menu Robata still has to send. */
const otherBranch = (branch, { picture, ...options }) => branchPage(branch, {
	...options,
	more: (ctx) => [
		heading(2, "Ask for the menu"),
		photo(ctx.image(...picture), "is-landscape"),
		text("The menu on this site is Kidapawan’s. Ask this branch for its own dishes and prices by phone or Messenger."),
	],
});

export const azuela = otherBranch(AZUELA, {
	seo: {
		title: "Japanese restaurant at Azuela Cove, Davao City",
		description: "Robata at G Center, Azuela Cove, Lanang, Davao City: Japanese grill, sushi and ramen by Chef Alexander Sebastian. Open daily, 11 AM to 9 PM. Call 0981-097-1375.",
	},
	lead: "Japanese izakaya on the ground floor of G Center, Azuela Cove, in Lanang. Dine in, takeout and curbside pickup.",
	image: ["robata-davao-spread.webp", "Ramen, grilled skewers on a small charcoal grill, and a bao branded with the Robata logo"],
	picture: ["robata-davao-dining.webp", "Fried chicken on a tabletop grill in the Davao dining room, in front of a terracotta wall"],
});

export const tulip = otherBranch(TULIP, {
	seo: {
		title: "Japanese restaurant on Tulip Drive, Davao City",
		description: "Robata at The Compound, Tulip Drive, Matina, Davao City: modern Japanese izakaya by Chef Alexander Sebastian. Call 0945-630-5494 or send a message.",
	},
	lead: "Modern Japanese izakaya at The Compound on Villa-Abrille Drive, also called Tulip Drive, in Matina.",
	image: ["robata-davao-grill.webp", "Tongs turning charred meat on the grill"],
	picture: ["robata-nigiri.webp", "Salmon and tuna nigiri topped with wasabi"],
});

export const gensan = otherBranch(GENSAN, {
	seo: {
		title: "Japanese restaurant in General Santos City",
		description: "Robata Gensan at SM City General Santos: Japanese grill, sushi and ramen by Chef Alexander Sebastian. Open daily, 11 AM to 9 PM. Call 0948-931-6222.",
	},
	lead: "Japanese izakaya at SM City General Santos. Dine in, takeout and curbside pickup.",
	image: ["robata-short-ribs.webp", "Grilled short ribs with garlic, spring onion and a dipping sauce"],
	picture: ["robata-scallops.webp", "Grilled scallops with melted cheese and spring onion on a black plate"],
});
