import { CONTACT, DIRECTIONS, HOURS_LINE } from "../content/business.mjs";
import { PLATTERS, fromPrice } from "../content/menu.mjs";
import { box, button, el, flex, grid, heading, layout, link, photo, priceList, section, sign, text } from "../lib/nodes.mjs";

const enter = (delay) => ({ style: { motion: { entrance: { type: "fade-up", duration: 600, delay } } } });

const lower = (listTitle) => fromPrice(listTitle).replace("From", "from");

const hero = (ctx) =>
	section("hero", [
		grid("hero_component", { columns: 2, columnsTablet: 1 }, [
			flex("hero_content", [
				heading(1, "Sushi, ramen and steaks in Kidapawan"),
				text(`A Japanese restaurant by Chef Alexander Sebastian. Skewers ${lower("Skewers")}, ramen ${lower("Ramen")}, USDA Angus steaks ${lower("Steaks")}.`, "text-size-lead", enter(100)),
				text(`${HOURS_LINE}.`, "text-color-inverse-muted", enter(100)),
				flex("button-group", [
					button("See the menu", "/menu"),
					button("Get directions", DIRECTIONS, "button is-on-dark"),
				], enter(200)),
			]),
			box("hero_media", [
				photo({ ...ctx.image("robata-wagyu-fire.webp", "Marbled beef held in tongs over open flames on the grill"), priority: true }),
				box("hero_sign", [sign("炉端焼き")]),
			]),
		]),
	], { padding: "", extra: { classes: ["section-hero", "background-color-sumi"] } });

const dish = (ctx, { title, price, href, image, alt, feature }) =>
	el("flexbox", `dishes_item${feature ? " is-feature" : ""}`, { href }, [
		// A tall photo this wide would fill a tablet screen.
		photo(ctx.image(image, alt), "", feature ? { devices: { tablet: { aspectRatio: "16/9" }, mobile: { aspectRatio: "4/5" } } } : {}),
		flex("dishes_meta", [
			heading(3, title, feature ? "heading-style-h3" : "heading-style-h4"),
			text(price, "text-color-secondary"),
		]),
	]);

const dishes = (ctx) =>
	section("dishes", [
		flex("section-header_component", [
			sign("お品書き"),
			flex("section-header_content", [
				heading(2, "From the grill, the sushi bar and the ramen pot"),
				text("Dine in, takeout or curbside pickup. Order by phone or Messenger.", "text-size-lead"),
				flex("button-group", [
					button("See all dishes and prices", "/menu", "button is-secondary"),
					button("Order on Messenger", CONTACT.messenger.href, "button is-secondary"),
				]),
			]),
		]),
		grid("dishes_list", { columns: 4, columnsTablet: 2, columnsMobile: 2 }, [
			dish(ctx, { title: "Skewers", price: fromPrice("Skewers"), href: "/menu#skewers", image: "robata-skewers.webp", alt: "Glazed skewers with sesame seeds and spring onion", feature: true }),
			dish(ctx, { title: "Sushi", price: fromPrice("Sushi"), href: "/menu#sushi", image: "robata-nigiri.webp", alt: "Salmon and tuna nigiri topped with wasabi" }),
			dish(ctx, { title: "Ramen", price: fromPrice("Ramen"), href: "/menu#ramen", image: "robata-wagyu-ramen.webp", alt: "Ramen with sliced beef, enoki mushrooms and spring onion" }),
			dish(ctx, { title: "Steaks", price: fromPrice("Steaks"), href: "/menu#steaks", image: "robata-steak.webp", alt: "Sliced medium-rare steak on a board" }),
			dish(ctx, { title: "Sliders and bao", price: fromPrice("Sliders and bao"), href: "/menu#sliders-and-bao", image: "robata-bao.webp", alt: "Fried bao bun branded with the Robata logo, in a bamboo steamer" }),
		]),
		flex("dishes_more", [
			text("Also on the menu:"),
			...[["Donburi", "donburi"], ["Mains", "mains"], ["Drinks", "drinks"], ["Coffee and tea", "coffee"]].map(([label, id]) =>
				link(label, `/menu#${id}`, "text-style-link")),
		]),
	]);

const kitchen = (ctx) =>
	section("kitchen", [
		grid("layout_grid", { columns: 2, columnsMobile: 1 }, [
			flex("content_component", [
				heading(2, "Chef Alexander Sebastian’s kitchen"),
				text("The kitchen is open, with a long counter in front of it. Take a stool and you sit facing the cooks.", "text-size-lead"),
				text("One menu covers skewers, sushi, ramen, donburi, and USDA Angus and wagyu steaks.", "text-color-secondary"),
				button("Read about Robata", "/about", "button is-secondary"),
			], { style: { alignSelf: "center" } }),
			photo(ctx.image("robata-chef-alexander.webp", "Chef Alexander Sebastian, left, smiling with a cook in the Robata kitchen")),
		]),
	], { extra: { classes: ["section-kitchen", "background-color-white"] } });

const platters = (ctx) =>
	section("platters", [
		grid("layout_grid", { columns: 2, columnsMobile: 1 }, [
			photo(ctx.image("robata-sushi-platter.webp", "Box filled with rows of assorted sushi rolls"), "is-square"),
			flex("content_component", [
				heading(2, "Party platters to take home"),
				priceList("Party platters", PLATTERS.map(({ title, price }) => ({ title, price }))),
				flex("button-group", [
					button("Order on Messenger", CONTACT.messenger.href, "button is-on-dark"),
					button("See what is in each platter", "/platters", "button is-on-dark"),
				]),
			], { style: { alignSelf: "center", alignItems: "stretch" } }),
		]),
	], { extra: { classes: ["section-platters", "background-color-red"] } });

const room = (ctx) =>
	section("room", [
		grid("layout_grid", { columns: 2, columnsMobile: 1 }, [
			flex("content_component", [
				sign("個室"),
				heading(2, "A private room for your group"),
				text("One long table behind its own walls, for birthdays, family dinners and work celebrations. To reserve it, send the date, time and number of guests.", "text-color-inverse-muted"),
				flex("button-group", [
					button("Reserve on Messenger", CONTACT.messenger.href, "button is-on-dark"),
					button(`Call ${CONTACT.phone.label}`, CONTACT.phone.href, "button is-on-dark"),
				]),
			], { style: { alignSelf: "center" } }),
			box("image_wrapper is-landscape", [
				// The table is in the lower half of the picture.
				el("image", "image_cover", ctx.image("robata-private-room.webp", "Long wooden table set for a group in the private room"), undefined, { style: { objectPosition: "bottom" } }),
			]),
		]),
	], { extra: { classes: ["section-room", "background-color-sumi"] } });

export const home = (ctx) => ({
	title: "Home",
	slug: "home",
	// EmDash adds "| Robata Kidapawan" to every SEO title.
	seo: {
		title: "Japanese restaurant in Kidapawan City",
		description: "Japanese restaurant on Quezon Boulevard, Kidapawan City. Skewers, steaks, ramen, sushi and party platters by Chef Alexander Sebastian. Open daily from 11 AM.",
	},
	layout: layout("home", [
		hero(ctx), dishes(ctx), kitchen(ctx), platters(ctx), room(ctx),
		el("part-ref", "", { partId: ctx.part("section-visit") }, []),
	]),
});
