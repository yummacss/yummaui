import { colorTheme, generateShades } from "@yummacss/core";
import { modeLrgb, modeOklch, modeRgb, useMode, wcagContrast } from "culori/fn";

// the shades are oklch(); contrast needs linear RGB
for (const mode of [modeRgb, modeLrgb, modeOklch]) useMode(mode);

/** Where the picked accent family is kept, shared by the Playground panel and the site. */
export const ACCENT_KEY = "yui:accent";

/** The family the site is drawn in when none is picked: charcoal, not a color. */
export const DEFAULT_ACCENT = "slate";

const DARK_PAGE = "oklch(0.165 0.006 290)";

/** The lightest shade from 6 up that keeps white text at 4.5:1. */
export function accentShade(shades: string[]): number {
	let shade = 6;
	while (shade < 11 && wcagContrast(shades[shade], "white") < 4.5) shade += 1;
	return shade;
}

// the darkest shade from 5 down that reads at 4.5:1 on the dark page
function darkShade(shades: string[]): number {
	let shade = 5;
	while (shade > 0 && wcagContrast(shades[shade], DARK_PAGE) < 4.5) shade -= 1;
	return shade;
}

/** The site's accent in each scheme, for every family but the default. */
export const SITE_ACCENTS: Record<string, [light: string, dark: string]> =
	Object.fromEntries(
		Object.keys(colorTheme)
			.filter((family) => family !== DEFAULT_ACCENT)
			.map((family) => {
				const shades = generateShades(
					colorTheme[family as keyof typeof colorTheme],
				);
				return [
					family,
					[shades[accentShade(shades)], shades[darkShade(shades)]],
				];
			}),
	);

/** Sets the site's accent variables on the root before the first paint. */
export const ACCENT_SCRIPT = `try{var a=${JSON.stringify(SITE_ACCENTS)}[localStorage.getItem("${ACCENT_KEY}")];if(a){var s=document.documentElement.style;s.setProperty("--accent-light",a[0]);s.setProperty("--accent-dark",a[1])}}catch(e){}`;
