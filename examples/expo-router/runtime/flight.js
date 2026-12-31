// The endpoint Expo's client calls for "use server" functions, built with the
// "react-server" condition. It is added to the route manifest as an API route.
import { renderRsc } from "@expo/router-server/build/rsc/rsc-renderer";
import actions from "./action-files";

// Expo looks server functions up through these names on the global object.
globalThis.__webpack_require__ = __webpack_require__;
globalThis.__webpack_chunk_load__ = __webpack_chunk_load__;

const SERVER_REFERENCE = Symbol.for("react.server.reference");

/** `./actions/likes.ts` -> the webpack module id, only for functions that "use server" registered. */
const resolveAction = (file, name) => {
	const action = Object.hasOwn(actions, file) && actions[file].load()[name];
	if (!action || action.$$typeof !== SERVER_REFERENCE) {
		throw new Error(`"${file}#${name}" is not a server function`);
	}
	return { id: actions[file].id, chunks: [] };
};

/** `./components/ui.tsx` -> the module id and chunks of the client build. */
const resolveClientReference = (file) => {
	const reference = __non_webpack_require__("../../../client-references.json")[file];
	if (!reference) throw new Error(`"${file}" is not in the client build`);
	return reference;
};

const render = (options) =>
	renderRsc(
		{ method: "POST", context: {}, onError: (error) => console.error(error), ...options },
		{
			isExporting: true,
			// Only server functions render here, no routes.
			entries: { default: { renderEntries: async () => null } },
			resolveClientEntry: (file, isServer, name) =>
				isServer ? resolveAction(file, name) : resolveClientReference(file)
		}
	);

/** Runs a server function for a page that renders in the same process. */
export const renderAction = (id, reply) => {
	const { body, headers } = new Response(reply);
	return render({
		input: `ACTION_${id.replace(/#([^#]*)$/, "/$1")}`,
		body,
		contentType: headers.get("content-type"),
		headers: { "expo-platform": "web" }
	});
};

export async function POST(request, { rsc }) {
	const path = Array.isArray(rsc) ? rsc.join("/") : rsc;
	const input = path.replace(/^(?:web|ios|android)\//, "").replace(/\.txt$/, "");
	if (!input.startsWith("ACTION_")) return new Response("Not found", { status: 404 });
	const stream = await render({
		input,
		body: request.body,
		contentType: request.headers.get("content-type"),
		headers: Object.fromEntries(request.headers)
	});
	return new Response(stream, { headers: { "Content-Type": "text/x-component" } });
}
