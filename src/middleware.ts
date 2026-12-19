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
	if (context.url.pathname.startsWith("/_emdash")) return response;
	for (const [name, value] of Object.entries(HEADERS)) {
		if (!response.headers.has(name)) response.headers.set(name, value);
	}
	if (import.meta.env.PROD && siteOrigin(context.url).startsWith("https:")) {
		response.headers.set("Strict-Transport-Security", "max-age=31536000");
	}
	return response;
});
