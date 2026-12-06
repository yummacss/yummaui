import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vite-plus/test";
import { ROLES } from "../src/utils/roles.mjs";
import config from "../stylecent.config.mjs";
import { rootDir } from "./helpers";

// the colors the Stylecent UI installation page tells people to add
function installed(): Record<string, { light: string; dark: string }> {
	const page = readFileSync(
		join(rootDir, "src/content/ui/installation.mdx"),
		"utf8",
	);
	const block = page.match(/\t\tcolors: \{\n([\s\S]*?)\n\t\t\},/)?.[1] ?? "";
	return Object.fromEntries(
		[
			...block.matchAll(
				/^\s*"?([a-z][a-z-]*)"?: \{\s*light: "([^"]+)",\s*dark: "([^"]+)",?\s*\},$/gm,
			),
		].map(([, name, light, dark]) => [name, { light, dark }]),
	);
}

describe("role colors", () => {
	it("documents every role, light and dark, as the module defines it", () => {
		expect(installed()).toEqual(ROLES);
	});

	it("reaches the site config untouched by the site's own colors", () => {
		for (const [name, value] of Object.entries(ROLES))
			expect(config.theme?.colors?.[name]).toEqual(value);
	});
});
