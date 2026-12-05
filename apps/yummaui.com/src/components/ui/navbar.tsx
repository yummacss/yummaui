"use client";

import { Button } from "@base-ui/react";
import { clsx } from "clsx";
import { useHotkey } from "@tanstack/react-hotkeys";
import { lazy, Suspense, useState } from "react";
import { Search } from "@/icons";
import { loadSearchIndex } from "@/utils/search-data";
import HomeMark from "./home-mark";
import SiteThemeSwitcher from "./site-theme";
import type { NavSection } from "./mobile-sheet";
import { SearchDialog } from "./search-dialog";

const preloadSearch = () => {
	loadSearchIndex().catch(() => {});
};

const MobileSheet = lazy(() => import("./mobile-sheet"));

// below @lg the page runs up to the navbar with no line between
const BASE = "p:f ix:0 t:0 zi:10 bg:page/70 bf-b:md";

interface NavbarProps {
	className?: string;
	/** The phone menu's sections, built on the server; without them there is no menu button. */
	menu?: NavSection[];
}

export default function Navbar({ className, menu }: NavbarProps) {
	const [searchOpen, setSearchOpen] = useState(false);
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	useHotkey("Mod+K", () => setSearchOpen(true));

	return (
		<>
			<header className={clsx(BASE, className)}>
				<div className="mx:auto px:6 py:2 max-w:clamp(40rem,80vw,96rem)">
					<nav className="p:r d:f ai:c jc:sb">
						<HomeMark className="d:b h:6 w:auto c:ink" />

						<div className="d:f ai:c g:2 @sm:g:4">
							<Button
								type="button"
								onClick={() => setSearchOpen(true)}
								onPointerEnter={preloadSearch}
								onFocus={preloadSearch}
								aria-label="Search, Ctrl + K"
								aria-keyshortcuts="Control+K Meta+K"
								className="d:none ai:c g:2 w:72 h:8 pl:3 pr:1 br:9999 bc:border bg:surface bs-o:key h:bg:hover a:bg:press c:ink bw:1 fs:sm bf-b:sm @lg:d:f @lg:p:a @lg:l:50% @lg:ttx:-half fv:oc:accent fv:ow:2"
							>
								<Search className="fs:0 w:4 h:4 c:ink/60" />
								<span aria-hidden className="f:1 ta:l c:ink/60">
									Search
								</span>
								<kbd className="px:2 br:9999 bc:border bw:1 bg:surface bs-o:key c:ink/70 fs:xs us:none">
									Ctrl + K
								</kbd>
							</Button>

							{menu && (
								<Button
									type="button"
									onClick={() => setIsSidebarOpen(true)}
									aria-expanded={isSidebarOpen}
									className="d:if ai:c g:2 h:8 px:2 br:9999 bg:transparent bw:0 c:ink/80 fs:sm us:none h:bg:surface a:bg:hover @lg:d:none fv:oc:accent fv:ow:2"
								>
									<Search className="fs:0 w:4 h:4" />
									Navigation
								</Button>
							)}
							<SiteThemeSwitcher />
						</div>
					</nav>
				</div>
			</header>

			<SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />

			{menu && (
				<Suspense fallback={null}>
					<MobileSheet
						isOpen={isSidebarOpen}
						onClose={() => setIsSidebarOpen(false)}
						menu={menu}
					/>
				</Suspense>
			)}
		</>
	);
}
