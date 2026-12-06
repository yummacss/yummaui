import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function proxy(request: NextRequest) {
	const match = request.nextUrl.pathname.match(
		/^\/(?:docs|components)\/([^/]+)\.md$/,
	);
	if (match) {
		// a clone keeps the base path, which a plain URL from request.url loses
		const url = request.nextUrl.clone();
		url.pathname = `/api/ui-md/${match[1]}`;
		return NextResponse.rewrite(url);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/docs/:path*.md", "/components/:path*.md"],
};
