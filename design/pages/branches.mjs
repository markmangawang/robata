import { AZUELA, GENSAN, KIDAPAWAN, TULIP } from "../content/business.mjs";
import { button, el, flex, grid, heading, layout, photo, section, sign, text } from "../lib/nodes.mjs";
import { branchDetails } from "../theme/branches.mjs";

/** Messenger's mark. site.css shows it instead of the words, except on phones. */
const MESSENGER = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M.001 11.639C.001 4.949 5.241 0 12.001 0S24 4.95 24 11.639c0 6.689-5.24 11.638-12 11.638-1.21 0-2.38-.16-3.47-.46a.96.96 0 0 0-.64.05l-2.39 1.05a.96.96 0 0 1-1.35-.85l-.07-2.14a.97.97 0 0 0-.32-.68A11.39 11.389 0 0 1 .002 11.64zm8.32-2.19-3.52 5.6c-.35.53.32 1.139.82.75l3.79-2.87c.26-.2.6-.2.87 0l2.8 2.1c.84.63 2.04.4 2.6-.48l3.52-5.6c.35-.53-.32-1.13-.82-.75l-3.79 2.87c-.25.2-.6.2-.86 0l-2.8-2.1a1.8 1.8 0 0 0-2.61.48z"/></svg>';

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
						button("Message on Messenger", branch.messenger.href, "button is-secondary", { iconSvg: MESSENGER }),
					]),
				], { style: { alignSelf: "center" } }),
				photo({ ...ctx.image(image), priority: true }),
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
		title: "ROBATA | KIDAPAWAN - Japanese Restaurant, Quezon Blvd",
		description: "Robata Kidapawan on Quezon Boulevard, Poblacion: skewers, steaks, ramen and sushi, with a private room. Open daily from 11 AM. Call 0947-382-3747.",
	},
	lead: "Japanese restaurant on Quezon Boulevard, with a long counter in front of the open kitchen and a private room for groups.",
	image: "robata-counter.webp",
	more: (ctx) => [
		heading(2, "The private room"),
		photo(ctx.image("robata-private-room.webp"), "is-landscape"),
		text("To reserve a table or the private room, call or send the date, time and number of guests on Messenger."),
	],
});

/** A branch whose own menu Robata still has to send. */
const otherBranch = (branch, { picture, ...options }) => branchPage(branch, {
	...options,
	more: (ctx) => [
		heading(2, "Ask for the menu"),
		photo(ctx.image(picture), "is-landscape"),
		text("The menu on this site is Kidapawan’s. Ask this branch for its own dishes and prices by phone or Messenger."),
	],
});

export const azuela = otherBranch(AZUELA, {
	seo: {
		title: "ROBATA | DAVAO AZUELA - Japanese Restaurant, Azuela Cove",
		description: "Robata at G Center, Azuela Cove, Lanang, Davao City: Japanese grill, sushi and ramen by Chef Alexander Sebastian. Open daily, 11 AM to 9 PM. Call 0981-097-1375.",
	},
	lead: "Japanese izakaya on the ground floor of G Center, Azuela Cove, in Lanang. Dine in, takeout and curbside pickup.",
	image: "robata-davao-spread.webp",
	picture: "robata-davao-dining.webp",
});

export const tulip = otherBranch(TULIP, {
	seo: {
		title: "ROBATA | DAVAO TULIP DRIVE - Japanese Restaurant, Matina",
		description: "Robata at The Compound, Tulip Drive, Matina, Davao City: modern Japanese izakaya by Chef Alexander Sebastian. Call 0945-630-5494 or send a message.",
	},
	lead: "Modern Japanese izakaya at The Compound on Villa-Abrille Drive, also called Tulip Drive, in Matina.",
	image: "robata-davao-grill.webp",
	picture: "robata-nigiri.webp",
});

export const gensan = otherBranch(GENSAN, {
	seo: {
		title: "ROBATA | GENSAN - Japanese Restaurant, General Santos City",
		description: "Robata Gensan at SM City General Santos: Japanese grill, sushi and ramen by Chef Alexander Sebastian. Open daily, 11 AM to 9 PM. Call 0948-931-6222.",
	},
	lead: "Japanese izakaya at SM City General Santos. Dine in, takeout and curbside pickup.",
	image: "robata-short-ribs.webp",
	picture: "robata-scallops.webp",
});
