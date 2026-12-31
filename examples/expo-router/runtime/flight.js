// The endpoint Expo's client calls for "use server" functions, built with the
// "react-server" condition. It is added to the route manifest as an API route.
import { renderRsc } from "@expo/router-server/build/rsc/rsc-renderer";

const actions = require.context("../actions", true, /\.[jt]sx?$/);

// Expo looks server functions up through these names on the global object.
globalThis.__webpack_require__ = __webpack_require__;
globalThis.__webpack_chunk_load__ = __webpack_chunk_load__;

const SERVER_REFERENCE = Symbol.for("react.server.reference");

/** `./actions/likes.ts` -> the webpack module id, only for exports that "use server" registered. */
const resolveAction = (file, name) => {
	const request = file.replace(/^\.\/actions\//, "./");
	const action = actions.keys().includes(request) && actions(request)[name];
	if (!action || action.$$typeof !== SERVER_REFERENCE) {
		throw new Error(`"${file}#${name}" is not a server function`);
	}
	return { id: actions.resolve(request), chunks: [] };
};

/** `./client/ui.tsx` -> the module id and chunks of the client build. */
const resolveClientReference = (file) => {
	const reference = __non_webpack_require__("../../../client-references.json")[file];
	if (!reference) throw new Error(`"${file}" is not in the client build`);
	return reference;
};

export async function POST(request, { rsc }) {
	const path = Array.isArray(rsc) ? rsc.join("/") : rsc;
	const input = path.replace(/^web\//, "").replace(/\.txt$/, "");
	if (!input.startsWith("ACTION_")) return new Response("Not found", { status: 404 });
	const stream = await renderRsc(
		{
			input,
			method: "POST",
			body: request.body,
			contentType: request.headers.get("content-type"),
			headers: Object.fromEntries(request.headers),
			context: {},
			onError: (error) => console.error(error)
		},
		{
			isExporting: true,
			// Only server functions render here, no routes.
			entries: { default: { renderEntries: async () => null } },
			resolveClientEntry: (file, isServer, name) =>
				isServer ? resolveAction(file, name) : resolveClientReference(file)
		}
	);
	return new Response(stream, { headers: { "Content-Type": "text/x-component" } });
}
