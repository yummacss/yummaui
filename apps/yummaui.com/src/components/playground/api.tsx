"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { Fragment, useState } from "react";
import { usePlayground } from "@/components/playground/context";
import {
	EnumSelect,
	humanize,
	PropSwitch,
	SwatchSelect,
} from "@/components/playground/control";
import PropDescription from "@/components/prop-description";
import { Button } from "@base-ui/react/button";
import { NavArrowDown, Refresh } from "@/icons";
import { ACCENTS, accentBars, DEFAULT_ACCENT } from "@/utils/accent";
import { findOwn, sceneIds } from "@/utils/demo";
import { inTableOrder, isSwitch, lookProps, typeOf } from "@/utils/props";
import { DEFAULT_SHAPE, SHAPES } from "@/utils/shapes.mjs";

/** A description's first sentence, opening on a press to the rest. */
function Summary({ text }: { text?: string }) {
	const [open, setOpen] = useState(false);
	if (!text) return null;
	const [lead, ...rest] = text.split(/(?<=\.)\s+(?=[A-Z`])/);
	const more = rest.join(" ");
	if (!more) return <PropDescription text={lead} />;

	return (
		<Collapsible.Root open={open} onOpenChange={setOpen}>
			<Collapsible.Trigger className="d:f ai:fs jc:sb g:3 w:100% p:0 bw:0 bg:transparent c:ink/80 ta:l c:p fv:os:s fv:ow:2 fv:oo:2 fv:oc:accent">
				<span>
					<PropDescription text={lead} />
				</span>
				<NavArrowDown
					aria-hidden
					className={`fs:0 w:3 h:3 mt:1 tp:t tdu:150 @prm:tp:none ${open ? "ro:36 c:accent" : "c:ink/40"}`}
				/>
			</Collapsible.Trigger>
			<Collapsible.Panel className="h:var(--collapsible-panel-height) o:h tp:a tdu:250 ttf:out-quart opening:h:0 opening:o:0 closing:h:0 closing:o:0 closing:tdu:150 closing:ttf:in-out-cubic @prm:tp:none">
				<p className="m:0 pt:1">
					<PropDescription text={more} />
				</p>
			</Collapsible.Panel>
		</Collapsible.Root>
	);
}

/** A component's whole Component API, as a table below its preview. */
export function ApiTable() {
	const playground = usePlayground();
	const props = inTableOrder(playground?.meta?.props ?? []);
	if (!playground || props.length === 0) return null;

	// the docs' own table, so the API reads like every other table on the site
	const th = "px:2 @md:px:4 py:2 bc:border c:ink blw:1 fc:blw:0 ta:l fw:500";
	const td = "px:2 @md:px:4 py:2 bc:border c:ink/80 btw:1 blw:1 fc:blw:0 va:t";

	return (
		<section>
			<div className="mt:12 mb:4">
				<h2 className="m:0 ff:display c:ink fs:xxl fw:400 lh:1">
					Component API
				</h2>
			</div>
			<div className="ox:auto bw:1 bc:border br:xl">
				<table className="w:100% bg:surface bc:s bs:0">
					<thead className="bg:page">
						<tr>
							<th className={th}>Prop</th>
							<th className={th}>Type</th>
							<th className={th}>Default</th>
							<th className={`${th} d:none @md:d:tc`}>Description</th>
						</tr>
					</thead>
					<tbody>
						{props.map((prop) => (
							<Fragment key={prop.name}>
								<tr>
									<td className={td}>
										<code className="c:code ff:m ws:nw">{prop.name}</code>
									</td>
									<td className={td}>
										<code className="c:code ff:m">
											{/* an enum wraps between its values, never inside one */}
											{typeOf(prop)
												.split(" | ")
												.map((value, index) => (
													<span key={value}>
														{index > 0 && " | "}
														<span className="ws:nw">{value}</span>
													</span>
												))}
										</code>
									</td>
									<td className={td}>
										{prop.default === undefined ? (
											"-"
										) : (
											<code className="c:code ff:m ws:nw">
												{String(prop.default)}
											</code>
										)}
									</td>
									<td className={`${td} d:none @md:d:tc`}>
										<Summary text={prop.description} />
									</td>
								</tr>
								{/* below @md the description takes a row of its own */}
								<tr className="@md:d:none">
									<td colSpan={3} className={td}>
										<Summary text={prop.description} />
									</td>
								</tr>
							</Fragment>
						))}
					</tbody>
				</table>
			</div>
		</section>
	);
}

const SWATCHES = ACCENTS.map((family) => ({
	value: family,
	colors: accentBars(family),
}));

/** The Playground panel beside the preview: its shape, accent and the component's own props. */
export function Look() {
	const playground = usePlayground();
	if (!playground) return null;
	// the shapes this component takes; a corner's circle is the preview's pill
	const props = playground.meta?.props ?? [];
	const shapeProp = props.find((prop) => prop.name === "shape");
	const offered = shapeProp
		? SHAPES.filter((shape) => shapeProp.values?.includes(shape))
		: props.some((prop) => prop.name === "iconShape")
			? SHAPES
			: [];
	// a shape this component does not take draws as rounded, else pill
	const shown = offered.includes(playground.shape)
		? playground.shape
		: offered.includes("rounded")
			? "rounded"
			: offered.includes("pill")
				? "pill"
				: offered[0];
	const line = (name: string, control: React.ReactNode) => (
		<div className="d:f fw:w ai:c jc:sb g:2 py:2 bc:border bbw:1">
			<span className="c:ink fs:sm">{humanize(name)}</span>
			{control}
		</div>
	);

	// a preview drawn by an example takes no settings from the panel
	const owns = sceneIds(playground.meta?.scene ?? []).includes(playground.id);
	const looks = owns ? lookProps(props) : [];
	const own = findOwn(playground.meta?.scene ?? [], playground.id);
	const valueOf = (name: string, fallback: unknown) => {
		const key = `all.${name}`;
		return key in playground.sceneValues
			? playground.sceneValues[key]
			: fallback;
	};

	const reset = () => {
		for (const key of Object.keys(playground.sceneValues))
			if (key.startsWith("all.")) playground.setSceneValue(key, null, null);
		playground.setShape(DEFAULT_SHAPE);
		playground.setAccent(DEFAULT_ACCENT);
	};

	return (
		<div className="d:f fd:c">
			<div className="d:f ai:c jc:sb g:2">
				<h2 className="m:0 c:ink fs:sm fw:500">Playground</h2>
				<Button
					onClick={reset}
					className="d:f ai:c g:1 h:7 px:2 mr:-2 bw:0 br:9999 bg:transparent c:ink/60 fs:xs c:p h:c:ink fv:oc:ink fv:ow:2"
				>
					<Refresh aria-hidden className="w:3 h:3" />
					Reset
				</Button>
			</div>
			<p className="m:0 mb:1 c:ink/60 fs:xs lh:4">
				Everything here sets the preview only.
			</p>
			{offered.length > 1 &&
				line(
					"shape",
					<EnumSelect
						name="shape"
						values={offered}
						value={shown}
						onChange={(value) => playground.setShape(String(value))}
					/>,
				)}
			{line(
				"accent",
				<SwatchSelect
					name="accent"
					options={SWATCHES}
					value={playground.accent}
					onChange={playground.setAccent}
				/>,
			)}
			{owns &&
				playground.meta?.wrap &&
				line(
					playground.meta.wrap.label,
					<PropSwitch
						name={playground.meta.wrap.label}
						checked={playground.sceneValues["all.$wrap"] === true}
						onChange={(value) =>
							playground.setSceneValue("all.$wrap", value, false)
						}
					/>,
				)}
			{looks.length > 0 && (
				<>
					<h3 className="m:0 mt:6 mb:1 c:ink/60 fs:xs fw:500">Props</h3>
					{looks.map((prop) => {
						// what the example sets itself, else the prop's default
						const toggles = isSwitch(prop);
						const choices = prop.choices;
						const fallback = toggles
							? own?.props?.[prop.name] != null
							: (own?.props?.[prop.name] ??
								prop.default ??
								(prop.type === "boolean" ? false : prop.values?.[0]));
						const current = valueOf(prop.name, fallback);
						return (
							<Fragment key={prop.name}>
								{line(
									prop.name,
									choices ? (
										<EnumSelect
											name={prop.name}
											values={choices.map(String)}
											value={String(current)}
											onChange={(value) =>
												playground.setSceneValue(
													`all.${prop.name}`,
													choices.find((choice) => String(choice) === value),
													fallback,
												)
											}
										/>
									) : prop.type === "boolean" || toggles ? (
										<PropSwitch
											name={prop.name}
											checked={current === true}
											onChange={(value) =>
												playground.setSceneValue(
													`all.${prop.name}`,
													value,
													fallback,
												)
											}
										/>
									) : (
										<EnumSelect
											name={prop.name}
											values={prop.values ?? []}
											value={String(current)}
											onChange={(value) =>
												playground.setSceneValue(
													`all.${prop.name}`,
													value,
													fallback,
												)
											}
										/>
									),
								)}
							</Fragment>
						);
					})}
				</>
			)}
		</div>
	);
}

/** What the props table cannot say, below it: behavior with no prop, and other exports. */
export function Usage() {
	const playground = usePlayground();
	const usage = playground?.meta?.usage ?? [];
	if (usage.length === 0) return null;

	return (
		<section>
			<div className="mt:12 mb:4">
				<h2 className="m:0 ff:display c:ink fs:xxl fw:400 lh:1">Usage</h2>
			</div>
			<div className="bw:1 bc:border br:xl bg:surface o:h">
				{usage.map((note) => (
					<div key={note.title} className="px:4 py:3 bc:border btw:1 fc:btw:0">
						<h3 className="m:0 mb:1 c:ink fs:md fw:500">
							<PropDescription text={note.title} />
						</h3>
						<p className="m:0 c:ink/80">
							<PropDescription text={note.text} />
						</p>
					</div>
				))}
			</div>
		</section>
	);
}
