/**
 * The public origin. Behind a proxy the request's own origin is internal, so production sets
 * EMDASH_SITE_URL (EmDash reads the same variable for the sitemap and the admin).
 */
export function siteOrigin(url: URL): string {
	const configured = process.env.EMDASH_SITE_URL;
	if (configured && URL.canParse(configured)) return new URL(configured).origin;
	return url.origin;
}

/** The page's public path: no trailing slash, except the home page. */
export const publicPath = (url: URL): string => url.pathname.replace(/\/+$/, "") || "/";
