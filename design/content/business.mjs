/**
 * Robata's facts, from its Facebook pages on 19 December 2026. Used by the pages and by the
 * structured data (src/utils/restaurant.ts).
 *
 * TO CONFIRM with Robata: Facebook says Kidapawan's hours were last updated about two years ago.
 */
export const NAME = "Robata by Chef Alexander Sebastian";

const ALL_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const maps = (path, key, place) => `https://www.google.com/maps/${path}/?api=1&${key}=${encodeURIComponent(place)}`;

/**
 * @param {{ slug: string, name: string, japanese: string, place: string, phone: string, email?: string, page: string,
 *   address: { street: string, city: string, region: string, postcode?: string },
 *   hours: { label: string, time: string, days: string[], opens: string, closes: string }[] }} facts
 */
const branch = ({ phone, email, page, place, ...facts }) => ({
	...facts,
	href: `/${facts.slug}`,
	place,
	phone: { label: phone, href: `tel:+63${phone.replaceAll("-", "").slice(1)}` },
	email: email ? { label: email, href: `mailto:${email}` } : undefined,
	facebook: { label: "Facebook", href: `https://www.facebook.com/${page}` },
	messenger: { label: "Messenger", href: `https://m.me/${page}` },
	/** Starts a route from where the visitor is. */
	directions: maps("dir", "destination", place),
	map: maps("search", "query", place),
});

export const KIDAPAWAN = branch({
	slug: "kidapawan",
	name: "Kidapawan",
	japanese: "キダパワン",
	address: { street: "Quezon Boulevard, Poblacion", city: "Kidapawan City", region: "North Cotabato", postcode: "9400" },
	place: "Robata Kidapawan, Quezon Boulevard, Poblacion, Kidapawan City",
	hours: [
		{ label: "Monday to Friday", time: "11 AM to 8 PM", days: ALL_WEEK.slice(0, 5), opens: "11:00", closes: "20:00" },
		{ label: "Saturday and Sunday", time: "11 AM to 9 PM", days: ALL_WEEK.slice(5), opens: "11:00", closes: "21:00" },
	],
	phone: "0947-382-3747",
	email: "robata.restaurant.chefalex@gmail.com",
	page: "robatakidapawan",
});

const DAILY = [{ label: "Every day", time: "11 AM to 9 PM", days: ALL_WEEK, opens: "11:00", closes: "21:00" }];

export const AZUELA = branch({
	slug: "davao-azuela",
	name: "Davao Azuela",
	japanese: "アズエラ",
	address: { street: "G/F G Center, Azuela Cove, Lanang", city: "Davao City", region: "Davao del Sur", postcode: "8000" },
	place: "Robata by Chef Alexander Sebastian, Azuela Cove, Davao City",
	hours: DAILY,
	phone: "0981-097-1375",
	email: "robataazuela@gmail.com",
	page: "robatadavao",
});

// Its hours come from Azuela's notices; its own page gives none.
export const TULIP = branch({
	slug: "davao-tulip-drive",
	name: "Davao Tulip Drive",
	japanese: "チューリップ",
	address: { street: "The Compound, Villa-Abrille (Tulip) Drive, Matina", city: "Davao City", region: "Davao del Sur", postcode: "8000" },
	place: "Robata, The Compound, Tulip Drive, Matina, Davao City",
	hours: DAILY,
	phone: "0945-630-5494",
	page: "61591382986777",
});

// TO CONFIRM: one of its posts gives another number, 0948-922-4368.
export const GENSAN = branch({
	slug: "general-santos",
	name: "General Santos",
	japanese: "ジェンサン",
	address: { street: "SM City General Santos", city: "General Santos City", region: "South Cotabato", postcode: "9500" },
	place: "Robata by Chef Alexander Sebastian, SM City General Santos",
	hours: DAILY,
	phone: "0948-931-6222",
	email: "robataconcepts@gmail.com",
	page: "RobataGensan",
});

export const BRANCHES = [KIDAPAWAN, AZUELA, TULIP, GENSAN];
