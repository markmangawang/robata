import { getImage } from "astro:assets";
import { resolveEmVBPage } from "@perkyzz/emvb/astro";

type Astro = Parameters<typeof resolveEmVBPage>[0];

/** An EmVB page whose photos come in the sizes screens need (EmVB itself serves the original). */
export async function emvbPage(astro: Astro, options: { slug?: string } = {}) {
	const page = await resolveEmVBPage(astro, {
		...options,
		getImage: (image) => getImage({ ...image, widths: [400, 640, 960, image.width], format: "webp", quality: 62 }),
	});
	// EmVB calls every photo 100vw wide. Most fill about half the window, and phones, with their
	// dense screens, need no more than double detail.
	const sizes = (tag: string) =>
		tag.replace('sizes="100vw"', `sizes="${tag.includes('loading="lazy"') ? "44vw" : "(max-width: 767px) 50vw, 56vw"}"`);
	return page && { ...page, html: page.html.replace(/<img [^>]*>/g, sizes) };
}
