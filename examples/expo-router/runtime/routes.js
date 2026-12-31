// Replaces expo-router/_ctx in the browser: one chunk per route, but without a promise
// for the routes that the page has already loaded. React keeps the HTML only if the first
// render doesn't wait.
const lazy = require.context(
	"../app",
	true,
	// everything but +html, +native-intent, +middleware and API routes
	/^\.\/(?!(?:.*\+api|\+(?:html|native-intent|middleware))\.[jt]sx?$).*\.[jt]sx?$/,
	"lazy"
);
const loaded = require.context(
	"../app",
	true,
	/^\.\/(?!(?:.*\+api|\+(?:html|native-intent|middleware))\.[jt]sx?$).*\.[jt]sx?$/,
	"weak"
);

const routes = (file) => (__webpack_modules__[loaded.resolve(file)] ? loaded(file) : lazy(file));

export const ctx = Object.assign(routes, { keys: lazy.keys, resolve: lazy.resolve, id: lazy.id });
