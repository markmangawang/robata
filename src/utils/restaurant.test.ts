import assert from "node:assert/strict";
import { test } from "node:test";
import { jsonLdText, pageJsonLd } from "./restaurant.ts";

const restaurants = (slug: string) =>
	(pageJsonLd("https://example.test", slug, "Title")["@graph"] as Record<string, any>[]).filter((item) => item["@type"] === "Restaurant");

test("home describes every branch, open all seven days with dialable numbers", () => {
	const places = restaurants("home");
	assert.deepEqual(places.map(({ telephone }) => telephone), ["+639473823747", "+639810971375", "+639456305494", "+639489316222"]);
	for (const { openingHoursSpecification: hours } of places)
		assert.equal(new Set(hours.flatMap(({ dayOfWeek }: { dayOfWeek: string[] }) => dayOfWeek)).size, 7);
});

test("a branch page describes only itself, other pages no restaurant", () => {
	assert.deepEqual(restaurants("davao-azuela").map(({ url, menu }) => [url, menu]), [["https://example.test/davao-azuela", undefined]]);
	assert.equal(restaurants("menu").length, 0);
});

test("jsonLdText cannot close its script tag", () => {
	assert.equal(jsonLdText({ a: "</script>" }), '{"a":"\\u003c/script>"}');
});
