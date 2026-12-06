import { GUIDES } from "../config/sidebar";

/** Where Stylecent UI lives. */
export const UI_ORIGIN = "https://www.stylecentcss.com/ui";

/** Where Stylecent lives. */
export const CSS_ORIGIN = "https://www.stylecentcss.com";

/** A page's address: a guide under `/docs`, a component under `/components`. */
export function pagePath(slug: string): string {
	if (GUIDES.includes(slug)) return `/docs/${slug}`;
	return `/components/${slug}`;
}
