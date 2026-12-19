import { KIDAPAWAN } from "../content/business.mjs";
import { PLATTERS, fromPrice } from "../content/menu.mjs";
import { box, button, el, flex, grid, heading, layout, link, photo, priceList, section, sign, text } from "../lib/nodes.mjs";

const lower = (listTitle) => fromPrice(listTitle).replace("From", "from");

const hero = (ctx) =>
	el("container", "section_hero", { tag: "section" }, [
		box("hero_component", [
			// The picture of the name. The heading below says it to search engines and screen readers.
			text("Robata", "hero_word", { attributes: [{ name: "aria-hidden", value: "true" }], editorLabel: "Giant ROBATA" }),
			box("hero_fire", [
				el("image", "hero_image", { ...ctx.image("robata-fire.webp", "Marbled beef held in tongs over the flames of the grill"), priority: true }),
			]),
			sign("炉端焼き", "hero_sign"),
			box("padding-global", [
				box("container-large", [
					flex("hero_content", [
						heading(1, "Japanese grill and sushi bar in Kidapawan, Davao and General Santos"),
						text(`By Chef Alexander Sebastian. Skewers ${lower("Skewers")}, ramen ${lower("Ramen")}, USDA Angus steaks ${lower("Steaks")}.`, "text-size-lead"),
						flex("button-group", [
							button("See the menu", "/menu"),
							button("Find a branch", "#branches", "button is-secondary"),
						]),
					]),
				]),
			]),
		]),
	]);

const fireside = (ctx) =>
	section("fireside", [
		box("fireside_component", [
			// Irori: the sunken hearth robatayaki began around.
			sign("囲炉裏", "is-large"),
			flex("fireside_content", [
				heading(2, "What robata means", "heading-style-h4"),
				text("Robatayaki is fireside cooking. The food goes over the flames, and you sit close enough to watch.", "text-style-statement"),
				text("In Kidapawan a long counter faces the open kitchen. Take a stool and you sit in front of the cooks.", "text-size-lead text-color-secondary"),
				button("Read about Robata", "/about", "button is-secondary"),
			]),
			photo(ctx.image("robata-torch-grill.webp", "Cook finishing ribs with a torch over the grill"), "fireside_photo"),
			photo(ctx.image("robata-chef-alexander.webp", "Chef Alexander Sebastian, left, smiling with a cook in the Robata kitchen"), "fireside_photo-small"),
		]),
	]);

const dish = (title, list, japanese, href, picture) =>
	el("flexbox", "counter_item", { href }, [
		picture,
		box("counter_sign", [sign(japanese)]),
		heading(3, title, "heading-style-h2"),
		text(fromPrice(list), "text-size-lead"),
	]);

const counter = (ctx) => {
	const framed = (name, alt) => photo(ctx.image(`robata-${name}.webp`, alt));
	return el("container", "section_counter background-color-surface", { tag: "section" }, [
		box("counter_component", [
			flex("counter_track", [
				flex("counter_intro", [
					heading(2, "From the grill, the sushi bar and the ramen pot"),
					text("Dine in, takeout or curbside pickup.", "text-size-lead"),
					button("See all dishes and prices", "/menu", "button is-secondary"),
				]),
				flex("counter_list", [
					dish("Skewers", "Skewers", "串焼き", "/menu#skewers", framed("skewers", "Glazed skewers with sesame seeds and spring onion")),
					dish("Ramen", "Ramen", "ラーメン", "/menu#ramen",
						box("image_wrapper", [el("image", "counter_cutout", ctx.image("robata-ramen-cutout.webp", "Hand lowering sliced beef into a bowl of ramen with enoki mushrooms and nori"))], { style: { overflow: "visible" } })),
					dish("Sushi", "Sushi", "寿司", "/menu#sushi", framed("nigiri", "Salmon and tuna nigiri topped with wasabi")),
					dish("Steaks", "Steaks", "ステーキ", "/menu#steaks", framed("steak", "Sliced medium-rare steak on a board")),
					dish("Sliders & bao", "Sliders and bao", "バオ", "/menu#sliders-and-bao", framed("bao", "Fried bao bun branded with the Robata logo, in a bamboo steamer")),
				]),
				flex("counter_more", [
					text("Also on the menu"),
					...[["Donburi", "donburi"], ["Mains", "mains"], ["Drinks", "drinks"], ["Coffee and tea", "coffee"]].map(([label, id]) =>
						link(label, `/menu#${id}`, "counter_link")),
				]),
			]),
		]),
	]);
};

const platters = (ctx) =>
	section("platters", [
		grid("layout_grid", { columns: 2, columnsMobile: 1 }, [
			photo(ctx.image("robata-sushi-platter.webp", "Box filled with rows of assorted sushi rolls")),
			flex("content_component", [
				heading(2, "Party platters to take home"),
				priceList("Party platters", PLATTERS.map(({ title, price }) => ({ title, price }))),
				flex("button-group", [
					button("Order from Kidapawan", KIDAPAWAN.messenger.href, "button is-secondary"),
					button("See what is in each platter", "/platters", "button is-secondary"),
				]),
			], { style: { alignSelf: "center", alignItems: "stretch" } }),
		]),
	], { extra: { classes: ["section-platters", "background-color-red"] } });

const room = (ctx) =>
	el("container", "section_room", { tag: "section" }, [
		box("room_component", [
			box("room_media", [
				el("image", "image_cover", ctx.image("robata-private-room.webp", "Long wooden table set for a group in the private room"), undefined, { style: { objectPosition: "bottom" } }),
			]),
			box("padding-global", [
				box("container-large", [
					box("padding-section-medium", [
						flex("room_content", [
							sign("個室", "is-large"),
							heading(2, "A private room for your group"),
							text("One long table behind its own walls in Kidapawan, for birthdays, family dinners and work celebrations. To reserve it, send the date, time and number of guests.", "text-size-lead"),
							flex("button-group", [
								button("Reserve on Messenger", KIDAPAWAN.messenger.href),
								button(`Call ${KIDAPAWAN.phone.label}`, KIDAPAWAN.phone.href, "button is-secondary"),
							]),
						]),
					]),
				]),
			]),
		]),
	]);

export const home = (ctx) => ({
	title: "Home",
	slug: "home",
	// EmDash adds "| Robata" to every SEO title.
	seo: {
		title: "Japanese restaurant in Kidapawan, Davao and GenSan",
		description: "Japanese grill, sushi and ramen by Chef Alexander Sebastian, with branches in Kidapawan City, Davao City and General Santos. Open daily from 11 AM.",
	},
	layout: layout("home", [
		hero(ctx), fireside(ctx), counter(ctx), platters(ctx), room(ctx),
		el("part-ref", "", { partId: ctx.part("section-branches") }, []),
	]),
});
