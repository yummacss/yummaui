"use client";

import { Button } from "@base-ui/react/button";
import { Menu } from "@base-ui/react/menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileMd, NavArrowDown, Sparkles } from "@/icons";
import { UI_ORIGIN } from "@/utils/hosts";

const ASSISTANTS = [
	{ name: "Claude", url: "https://claude.ai/new?q=" },
	{ name: "ChatGPT", url: "https://chatgpt.com/?q=" },
];

const PART =
	"d:f ai:c jc:c h:100% h:bg:hover a:bg:press c:ink fv:oc:accent fv:oo:-2 fv:ow:2";
const ITEM = "d:f ai:c g:2 px:3 py:2 br:lg fs:sm c:ink td:none os:none c:p";
// a menu row lights up as the pointer or the arrow keys reach it
const item = (state: { highlighted: boolean }) =>
	`${ITEM} ${state.highlighted ? "bg:hover" : ""}`;

function markdownPath(pathname: string): string | null {
	const path = pathname.replace(/\/$/, "");
	const page = path.match(/^\/(components)\/([^/]+)$/);
	if (page) return `/${page[1]}/${page[2]}.md`;
	if (path.startsWith("/docs/") && path !== "/docs") return `${path}.md`;
	return null;
}

/** The page as Markdown, and a menu that also opens it in an AI assistant. */
export default function ViewMarkdown() {
	const md = markdownPath(usePathname());
	if (!md) return null;
	const prompt = encodeURIComponent(
		`Read ${UI_ORIGIN}${md} so I can ask questions about it.`,
	);

	return (
		<div className="d:f fs:0 ai:c h:8 br:9999 bc:border bg:surface bs-o:key bw:1 o:h">
			<Button
				nativeButton={false}
				render={<Link href={md} />}
				aria-label="View as Markdown"
				className={`${PART} w:9`}
			>
				<FileMd className="w:4 h:4" />
			</Button>
			<span aria-hidden className="w:px h:4 bg:border" />
			<Menu.Root>
				<Menu.Trigger
					aria-label="More ways to read this page"
					className={`${PART} w:8 bw:0 bg:transparent c:p`}
				>
					<NavArrowDown className="w:4 h:4" />
				</Menu.Trigger>
				<Menu.Portal>
					<Menu.Positioner sideOffset={6} align="start">
						<Menu.Popup
							data-chrome
							className="d:f fd:c p:1 min-w:48 br:xl bc:border bg:surface bs-o:key bw:1 os:none"
						>
							<Menu.LinkItem render={<Link href={md} />} className={item}>
								<FileMd className="w:4 h:4 c:ink/60" />
								View as Markdown
							</Menu.LinkItem>
							{ASSISTANTS.map((assistant) => (
								<Menu.LinkItem
									key={assistant.name}
									href={`${assistant.url}${prompt}`}
									target="_blank"
									rel="noopener noreferrer"
									className={item}
								>
									<Sparkles className="w:4 h:4 c:ink/60" />
									Open in {assistant.name}
								</Menu.LinkItem>
							))}
						</Menu.Popup>
					</Menu.Positioner>
				</Menu.Portal>
			</Menu.Root>
		</div>
	);
}
