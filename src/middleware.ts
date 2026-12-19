import { defineMiddleware } from "astro:middleware";
import { siteOrigin } from "./utils/site-url";

const HEADERS: Record<string, string> = {
	"X-Content-Type-Options": "nosniff",
	"Referrer-Policy": "strict-origin-when-cross-origin",
	"X-Frame-Options": "SAMEORIGIN",
	"Permissions-Policy": "camera=(), microphone=(), geolocation=()",
	"Content-Security-Policy":
		"frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
};

/** Security headers for public pages. EmDash sets its own on the admin and its API. */
export const onRequest = defineMiddleware(async (context, next) => {
	const response = await next();
	// The address of an upload, or of a resized one, never gets other content: browsers may keep it.
	if (/^\/(_image$|_emdash\/api\/media\/file\/)/.test(context.url.pathname) && response.ok) {
		response.headers.set("Cache-Control", "public, max-age=31536000, immutable");
	}
	if (context.url.pathname.startsWith("/_emdash")) return response;
	for (const [name, value] of Object.entries(HEADERS)) {
		if (!response.headers.has(name)) response.headers.set(name, value);
	}
	if (import.meta.env.PROD && siteOrigin(context.url).startsWith("https:")) {
		response.headers.set("Strict-Transport-Security", "max-age=31536000");
	}
	// EmDash lists the homepage by its slug, an address that only redirects.
	if (context.url.pathname === "/sitemap-emvb_pages.xml" && response.ok) {
		return new Response((await response.text()).replace("/home</loc>", "/</loc>"), response);
	}
	// The Node server does not compress. Pages shrink to about a seventh.
	// Not for signed-in people: EmDash adds its toolbar to their pages after this, and needs plain text.
	const zip = !context.locals.user && response.body && !response.headers.has("Content-Encoding") &&
		response.headers.get("Content-Type")?.startsWith("text/html") &&
		context.request.headers.get("Accept-Encoding")?.includes("gzip");
	if (!zip) return response;
	const zipped = new Response(response.body!.pipeThrough(new CompressionStream("gzip")), response);
	zipped.headers.set("Content-Encoding", "gzip");
	zipped.headers.append("Vary", "Accept-Encoding");
	zipped.headers.delete("Content-Length");
	return zipped;
});
