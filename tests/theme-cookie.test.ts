import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { htmlClassName, isDarkModeCookie } from "#/lib/theme";

describe("isDarkModeCookie", () => {
	it("defaults to dark when there is no cookie", () => {
		assert.equal(isDarkModeCookie(undefined), true);
		assert.equal(isDarkModeCookie(""), true);
		assert.equal(isDarkModeCookie("other=1"), true);
	});

	it("returns false for a saved light theme in a request Cookie header", () => {
		const value = encodeURIComponent(JSON.stringify({ darkMode: false }));
		assert.equal(
			isDarkModeCookie(`other=1; playwales-settings=${value}`),
			false,
		);
	});

	it("returns true for a saved dark theme", () => {
		const value = encodeURIComponent(JSON.stringify({ darkMode: true }));
		assert.equal(isDarkModeCookie(`playwales-settings=${value}`), true);
	});

	it("falls back to dark for a malformed cookie", () => {
		assert.equal(isDarkModeCookie("playwales-settings=not-json"), true);
	});
});

describe("htmlClassName", () => {
	it("emits the dark class by default", () => {
		assert.equal(htmlClassName(undefined), "dark");
		assert.equal(htmlClassName("other=1"), "dark");
	});

	it("omits the dark class for a saved light theme in the request Cookie header", () => {
		const value = encodeURIComponent(JSON.stringify({ darkMode: false }));
		assert.equal(htmlClassName(`playwales-settings=${value}`), undefined);
	});
});
