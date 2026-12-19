/** Structured data (schema.org JSON-LD), from the same source as the pages so they never disagree. */
import { BRANCHES, NAME } from "../../design/content/business.mjs";

type Data = Record<string, unknown>;

const organization = (siteUrl: string): Data => ({
	"@type": "Organization",
	"@id": `${siteUrl}/#organization`,
	name: NAME,
	alternateName: "Robata",
	url: siteUrl,
	founder: { "@type": "Person", name: "Alexander Sebastian", jobTitle: "Chef" },
	sameAs: BRANCHES.map(({ facebook }) => facebook.href),
});

const restaurant = (siteUrl: string, { name, href, address, hours, phone, email, facebook, map }: (typeof BRANCHES)[number]): Data => ({
	"@type": "Restaurant",
	"@id": `${siteUrl}${href}#restaurant`,
	name: `Robata ${name}`,
	url: siteUrl + href,
	parentOrganization: { "@id": `${siteUrl}/#organization` },
	// The menu on the site is Kidapawan's.
	...(name === "Kidapawan" ? { menu: `${siteUrl}/menu` } : {}),
	servesCuisine: ["Japanese", "Izakaya", "Robatayaki"],
	priceRange: "₱₱",
	telephone: phone.href.replace("tel:", ""),
	email: email?.label,
	hasMap: map,
	address: {
		"@type": "PostalAddress",
		streetAddress: address.street,
		addressLocality: address.city,
		addressRegion: address.region,
		postalCode: address.postcode,
		addressCountry: "PH",
	},
	openingHoursSpecification: hours.map(({ days, opens, closes }) => ({
		"@type": "OpeningHoursSpecification",
		dayOfWeek: days,
		opens,
		closes,
	})),
	sameAs: [facebook.href],
});

/** Home describes the business and every branch; a branch page itself; other pages their place in the site. */
export function pageJsonLd(siteUrl: string, slug: string, title: string, image?: string | null): Data {
	const isHome = slug === "home";
	const places = BRANCHES.filter((branch) => isHome || branch.slug === slug);
	return {
		"@context": "https://schema.org",
		"@graph": [
			...(places.length > 0 ? [organization(siteUrl)] : []),
			...places.map((branch) => ({ ...restaurant(siteUrl, branch), ...(image ? { image } : {}) })),
			// EmDash adds the WebSite entry itself.
			...(isHome ? [] : [{
				"@type": "BreadcrumbList",
				itemListElement: [["Robata", siteUrl], [title, `${siteUrl}/${slug}`]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
			}]),
		],
	};
}

/** For a <script type="application/ld+json">: no `</script>` can close it early. */
export const jsonLdText = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
