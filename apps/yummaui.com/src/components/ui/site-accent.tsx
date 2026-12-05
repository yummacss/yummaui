"use client";

import { useEffect } from "react";
import { useLocalStorage } from "usehooks-ts";
import {
	ACCENT_KEY,
	DEFAULT_ACCENT,
	SITE_ACCENTS,
} from "@/utils/accent-colors";

const RAW = {
	serializer: (value: string) => value,
	deserializer: (value: string) => value,
	initializeWithValue: false,
};

/** The accent family picked in the Playground panel. */
export function useAccentFamily(): string {
	return useLocalStorage(ACCENT_KEY, DEFAULT_ACCENT, RAW)[0];
}

/** Keeps the site's accent variables on the family picked in the Playground panel. */
export default function SiteAccent() {
	const family = useAccentFamily();

	useEffect(() => {
		const style = document.documentElement.style;
		const colors = Object.hasOwn(SITE_ACCENTS, family)
			? SITE_ACCENTS[family]
			: null;
		if (colors) {
			style.setProperty("--accent-light", colors[0]);
			style.setProperty("--accent-dark", colors[1]);
		} else {
			style.removeProperty("--accent-light");
			style.removeProperty("--accent-dark");
		}
	}, [family]);

	return null;
}
