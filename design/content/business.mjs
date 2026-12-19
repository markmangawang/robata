/**
 * Robata's facts, from facebook.com/robatakidapawan on 19 December 2026. Used by the pages and by
 * the structured data (src/utils/restaurant.ts).
 *
 * TO CONFIRM with Robata: Facebook says the hours were last updated about two years ago.
 */
export const NAME = "Robata by Chef Alexander Sebastian";

export const ADDRESS = {
	street: "Quezon Boulevard, Poblacion",
	city: "Kidapawan City",
	region: "North Cotabato",
	postcode: "9400",
};
export const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.postcode}`;

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
export const HOURS = [
	{ label: "Monday to Friday", time: "11 AM to 8 PM", days: WEEKDAYS, opens: "11:00", closes: "20:00" },
	{ label: "Saturday and Sunday", time: "11 AM to 9 PM", days: ["Saturday", "Sunday"], opens: "11:00", closes: "21:00" },
];
export const HOURS_LINE = HOURS.map(({ label, time }) => `${label}, ${time}`).join(". ");

export const CONTACT = {
	phone: { label: "0947-382-3747", href: "tel:+639473823747" },
	email: {
		label: "robata.restaurant.chefalex@gmail.com",
		href: "mailto:robata.restaurant.chefalex@gmail.com",
	},
	facebook: { label: "Facebook", href: "https://www.facebook.com/robatakidapawan" },
	messenger: { label: "Messenger", href: "https://m.me/robatakidapawan" },
};

const PLACE = encodeURIComponent(`Robata Kidapawan, ${ADDRESS.street}, ${ADDRESS.city}`);
/** Starts a route from where the visitor is. */
export const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${PLACE}`;
export const MAP = `https://www.google.com/maps/search/?api=1&query=${PLACE}`;
