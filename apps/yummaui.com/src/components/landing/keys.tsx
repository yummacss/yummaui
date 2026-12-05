"use client";

import { Button } from "@base-ui/react";
import { type LetterKey, useHotkey } from "@tanstack/react-hotkeys";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useState } from "react";

const BUTTON =
	"d:if ai:c jc:c g:3 h:11 pl:5 pr:3 br:9999 fs:sm td:none bw:1 fv:oc:accent fv:ow:2";
const PRIMARY = "bg:brand bc:brand bs-o:key-fill c:page h:bg:brand/90";
// the landing's one call to action follows the accent picked in the Playground panel
const ACCENT = "bg:accent bc:accent bs-o:key-fill c:page h:bg:accent/90";
const SECONDARY = "bg:surface bc:border bs-o:key c:ink h:bg:hover a:bg:press";

/** The key that triggers a button, drawn inside it. */
function Key({ hotkey, primary }: { hotkey: LetterKey; primary?: boolean }) {
	return (
		<kbd
			aria-hidden="true"
			className={`d:none ai:c jc:c w:5 h:5 br:9999 bw:1 ff:body fs:xs @sm:d:if ${primary ? "bc:page/40 c:page/80" : "bc:border bg:surface bs-o:key c:ink/60"}`}
		>
			{hotkey}
		</kbd>
	);
}

interface HotkeyLinkProps {
	href: string;
	hotkey: LetterKey;
	primary?: boolean;
	/** Draws a primary link in the accent. */
	accent?: boolean;
	className?: string;
	children: ReactNode;
}

/** A link that its key also follows, wherever focus is outside a field. */
export function HotkeyLink({
	href,
	hotkey,
	primary,
	accent,
	className = BUTTON,
	children,
}: HotkeyLinkProps) {
	const router = useRouter();
	useHotkey(hotkey, () => router.push(href));

	return (
		<Link
			href={href}
			aria-keyshortcuts={hotkey}
			className={`${className} ${primary ? (accent ? ACCENT : PRIMARY) : SECONDARY}`}
		>
			{children}
			<Key hotkey={hotkey} primary={primary} />
		</Link>
	);
}

/** A command that its button and its key both copy. */
export function CopyCommand({
	command,
	hotkey,
}: {
	command: string;
	hotkey: LetterKey;
}) {
	const [copied, setCopied] = useState(false);
	const copy = async () => {
		await navigator.clipboard.writeText(command);
		setCopied(true);
		setTimeout(() => setCopied(false), 1500);
	};
	useHotkey(hotkey, copy);

	return (
		<Button
			type="button"
			onClick={copy}
			aria-label={copied ? "Copied" : `Copy ${command}`}
			aria-keyshortcuts={hotkey}
			className={`${BUTTON} ${SECONDARY} ff:body`}
		>
			{copied ? "Copied" : command}
			<Key hotkey={hotkey} />
		</Button>
	);
}
