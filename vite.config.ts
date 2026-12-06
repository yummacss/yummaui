import { defineConfig } from "vite-plus";

// format & lint settings for every package; each package's own config builds it
export default defineConfig({
	fmt: {
		useTabs: true,
		printWidth: 80,
		// the components people install keep the layout they ship with
		ignorePatterns: ["apps/site/src/registry/**"],
	},
	lint: {
		jsPlugins: [
			{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
			{ name: "stylecent", specifier: "@stylecent/oxlint" },
		],
		rules: { "vite-plus/prefer-vite-plus-imports": "error" },
		overrides: [
			{
				files: ["apps/site/**"],
				rules: {
					// the site's own stylesheet defines it
					"stylecent/no-unknown-classes": [
						"error",
						{ allow: ["footer-version"] },
					],
					"stylecent/no-inline-styles": "error",
				},
			},
			{
				// the image renderer reads inline styles only
				files: ["apps/site/src/components/og-image.tsx"],
				rules: { "stylecent/no-inline-styles": "off" },
			},
		],
		options: { typeAware: true, typeCheck: true },
	},
});
