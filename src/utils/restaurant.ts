/** Structured data (schema.org JSON-LD), from the same source as the pages so they never disagree. */
import { ADDRESS, CONTACT, HOURS, NAME } from "../../design/content/business.mjs";

export const restaurantJsonLd = (siteUrl: string): Record<string, unknown> => ({
	"@context": "https://schema.org",
	"@type": "Restaurant",
	"@id": `${siteUrl}/#restaurant`,
	name: NAME,
	url: siteUrl,
	menu: `${siteUrl}/menu`,
	servesCuisine: ["Japanese", "Izakaya", "Robatayaki"],
	priceRange: "₱₱",
	telephone: CONTACT.phone.href.replace("tel:", ""),
	email: CONTACT.email.label,
	address: {
		"@type": "PostalAddress",
		streetAddress: ADDRESS.street,
		addressLocality: ADDRESS.city,
		addressRegion: ADDRESS.region,
		postalCode: ADDRESS.postcode,
		addressCountry: "PH",
	},
	openingHoursSpecification: HOURS.map(({ days, opens, closes }) => ({
		"@type": "OpeningHoursSpecification",
		dayOfWeek: days,
		opens,
		closes,
	})),
	sameAs: [CONTACT.facebook.href],
});

/** For a <script type="application/ld+json">: no `</script>` can close it early. */
export const jsonLdText = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
