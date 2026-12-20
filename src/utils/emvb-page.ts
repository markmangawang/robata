import { getImage } from "astro:assets";
import { resolveEmVBPage } from "@perkyzz/emvb/astro";

type Astro = Parameters<typeof resolveEmVBPage>[0];

/** An EmVB page whose photos come in the sizes screens need (EmVB itself serves the original). */
export async function emvbPage(astro: Astro, options: { slug?: string } = {}) {
	const page = await resolveEmVBPage(astro, {
		...options,
		getImage: (image) => getImage({ ...image, widths: [400, 640, 800, 960, image.width], format: "webp", quality: 62 }),
	});
	// EmVB calls every photo 100vw wide. These follow the widths in site.css; phones, with their
	// dense screens, need no more than double detail.
	const sizes = (_: string, item: string | undefined, tag: string) => {
		const size = item ? "(max-width: 1024px) 44vw, min(27vw, 46svh)" : tag.includes('loading="lazy"') ? "44vw" : `(max-width: 767px) 50vw, ${tag.includes("emvb-k-hero-image") ? "min(56vw, 84svh)" : "56vw"}`;
		return (item ?? "") + tag.replace('sizes="100vw"', `sizes="${size}"`);
	};
	return page && { ...page, html: page.html.replace(/(emvb-k-counter-item\b(?:(?!<img |<\/a>)[^])*)?(<img [^>]*>)/g, sizes) };
}
