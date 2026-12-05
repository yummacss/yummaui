"use client";

import { colorTheme, generateShades } from "@yummacss/core";
import { ROLE_CLASSES } from "@/registry/role-classes";
import { formatCss, parse } from "culori/fn";
import { accentShade, DEFAULT_ACCENT } from "./accent-colors";

export { accentShade, DEFAULT_ACCENT };

// the property each color utility sets
const PROPERTIES: Record<string, string> = {
	bg: "background-color",
	bc: "border-color",
	c: "color",
	oc: "outline-color",
	f: "fill",
	s: "stroke",
};

const STATES: Record<string, string> = {
	h: ":hover",
	fv: ":focus-visible",
	fw: ":focus-within",
};

// `fv:bc:focus` is `.fv\:bc\:focus:focus-visible`, as the generator writes it.
function selectorOf(name: string): string {
	const state = STATES[name.split(":")[0]] ?? "";
	return `.${name.replace(/[:/]/g, "\\$&")}${state}`;
}

/** The accent's color for a role: the fill and its ring, the focus outline, and white on the fill. */
function roleColor(role: string, shades: string[], base: number): string {
	if (role === "on-fill") return "#ffffff";
	if (role === "edge") return shades[Math.min(base + 2, 11)];
	return shades[base];
}

export const ACCENTS = Object.keys(colorTheme);

export function isAccent(value: unknown): value is string {
	return typeof value === "string" && ACCENTS.includes(value);
}

/** CSS that repaints every role class in `classes` in the accent `family`, inside `scope` when given. */
export function accentCss(
	family: string,
	classes: string[] = ROLE_CLASSES,
	scope = "",
): string {
	if (family === DEFAULT_ACCENT || !isAccent(family)) return "";

	const shades = generateShades(colorTheme[family as keyof typeof colorTheme]);
	const base = accentShade(shades);

	return classes
		.map((name) => {
			const parts = name.split(":");
			const [role, alpha] = parts[parts.length - 1].split("/");
			const property = PROPERTIES[parts[parts.length - 2]];
			if (!property) return "";
			const color = roleColor(role, shades, base);
			const value = alpha ? withAlpha(color, Number(alpha) / 100) : color;
			return `${scope && `${scope} `}${selectorOf(name)} { ${property}: ${value}; }`;
		})
		.filter(Boolean)
		.join("\n");
}

/** Three shades of a family, light, base and dark, as the accent picker draws it. */
export function accentBars(family: string): string[] {
	const shades = generateShades(colorTheme[family as keyof typeof colorTheme]);
	return [shades[3], shades[6], shades[9]];
}

function withAlpha(color: string, alpha: number): string {
	const parsed = parse(color);
	return parsed ? (formatCss({ ...parsed, alpha }) ?? color) : color;
}
