import type { MiddlewareFunction, MiddlewareSettings } from "expo-server";

export const unstable_settings: MiddlewareSettings = {
	matcher: { patterns: ["/api/[...path]"] }
};

/** Runs before the matched routes. Returning a response ends the request. */
const middleware: MiddlewareFunction = (request) => {
	const { pathname } = new URL(request.url);
	if (pathname === "/api/private" && !request.headers.has("authorization")) {
		return Response.json({ error: "Unauthorized" }, { status: 401 });
	}
};

export default middleware;
