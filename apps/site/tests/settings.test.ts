import { createElement as h, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";
import Button from "@/registry/ui/button";
import { Provider } from "@/registry/ui/style";
import Tabs from "@/registry/ui/tabs";

const items = [
	{ value: "a", label: "General" },
	{ value: "b", label: "Storage" },
];

const tabs = (animated?: boolean) => h(Tabs, { items, animated });
const render = (node: ReactNode) => renderToStaticMarkup(node);
const inside = (props: object, node: ReactNode) =>
	render(h(Provider, { ...props, children: node }));

describe("Provider", () => {
	it("sets the shape of every component inside", () => {
		expect(inside({ shape: "pill" }, h(Button, {}, "Save"))).toContain(
			"br:9999",
		);
	});

	it("turns motion off app-wide, and a component's own prop wins", () => {
		const motion = "tp:a tdu:300";
		expect(render(tabs())).toContain(motion);
		expect(inside({ animated: false }, tabs())).not.toContain(motion);
		expect(inside({ animated: false }, tabs(true))).toContain(motion);
	});

	it("turns off Button's transition with the rest", () => {
		const transition = "tp:t ";
		expect(render(h(Button, {}, "Save"))).toContain(transition);
		expect(inside({ animated: false }, h(Button, {}, "Save"))).not.toContain(
			transition,
		);
	});
});
