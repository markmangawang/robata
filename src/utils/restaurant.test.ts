import assert from "node:assert/strict";
import { test } from "node:test";
import { jsonLdText, restaurantJsonLd } from "./restaurant.ts";

test("restaurantJsonLd covers all seven days and a dialable number", () => {
	const data = restaurantJsonLd("https://example.test");
	const hours = data.openingHoursSpecification as { dayOfWeek: string[] }[];
	assert.equal(new Set(hours.flatMap(({ dayOfWeek }) => dayOfWeek)).size, 7);
	assert.equal(data.telephone, "+639473823747");
	assert.equal(data.menu, "https://example.test/menu");
});

test("jsonLdText cannot close its script tag", () => {
	assert.equal(jsonLdText({ a: "</script>" }), '{"a":"\\u003c/script>"}');
});
