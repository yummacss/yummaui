import { uis } from "@/utils/uis";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/json-ld";
import Pagination from "@/components/ui/pagination";
import { BaseUI } from "@/components/icons/icons";
import { getRegistryTarget } from "@/registry";
import { primitiveSlug } from "@/utils/primitive";
import ViewMarkdown from "@/components/ui/view-markdown";
import { pagePath, UI_ORIGIN } from "@/utils/hosts";
import { getNavigation } from "@/utils/pagination";
import { pageParams } from "./params";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const ui = uis.find((u) => u._meta.path === slug);
	const url = `${UI_ORIGIN}${pagePath(slug)}`;

	return {
		title: ui?.title || "Stylecent UI",
		description: ui?.description || "",
		alternates: { canonical: url },
		openGraph: {
			title: ui?.title,
			description: ui?.description,
			url,
			images: [
				{
					url: `${pagePath(slug)}/og.png`,
					width: 1200,
					height: 630,
					alt: ui?.title || "Stylecent UI",
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: ui?.title,
			description: ui?.description,
			images: [`${pagePath(slug)}/og.png`],
		},
	};
}

export default async function Page({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const ui = uis.find((u) => u._meta.path === slug);
	if (!ui) notFound();
	const MDXContent = ui.mdx;
	const navigation = getNavigation(slug);

	const stage = Boolean(ui.playground);
	const target = getRegistryTarget(slug);
	const primitive =
		stage && ui.primitive
			? primitiveSlug(
					{ [target.component]: ui.primitive },
					target.component,
					target.install,
				)
			: null;

	return (
		<div className={stage ? "d:f fd:c fs:0" : "d:f fd:c f:1 min-h:0 mb:16"}>
			{ui && (
				<div className={`my:8 ${stage ? "fs:0" : ""}`} data-meta>
					<div className="d:f ai:fs jc:sb g:4 mb:2">
						<h1 className="ff:display min-w:0 c:ink fs:4xl fw:400 ow:bw">
							{ui.title}
						</h1>
						{/* centered on the title's first line: (54px line - 32px buttons) / 2 */}
						<div className="d:f fs:0 ai:c g:2 mt:3">
							<Pagination
								previous={navigation.previous}
								next={navigation.next}
							/>
						</div>
					</div>
					{ui.description && <p className="c:ink/70 fs:lg">{ui.description}</p>}
					<div className="d:f fw:w ai:c cg:5 rg:2 mt:4">
						<ViewMarkdown />
						{primitive && (
							<a
								href={`https://base-ui.com/react/components/${primitive}`}
								target="_blank"
								rel="noopener noreferrer"
								className="d:if ai:c g:2 c:ink/70 fs:sm td:none h:c:ink fv:oc:ink fv:ow:2"
							>
								<BaseUI aria-hidden className="w:4 h:4" />
								Built on Base UI
							</a>
						)}
					</div>
				</div>
			)}
			<div>
				<MDXContent />
			</div>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "BreadcrumbList",
					itemListElement: [
						{
							"@type": "ListItem",
							position: 1,
							name: "Stylecent UI",
							item: `${UI_ORIGIN}/docs/installation`,
						},
						{
							"@type": "ListItem",
							position: 2,
							name: ui?.title || slug,
							item: `${UI_ORIGIN}${pagePath(slug)}`,
						},
					],
				}}
			/>
		</div>
	);
}

export const generateStaticParams = pageParams;

export const dynamicParams = false;
