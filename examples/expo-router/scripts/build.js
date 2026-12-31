"use strict";

const fs = require("fs");
const path = require("path");
// in your own project: require("webpack")
const webpack = require("../../../");

const root = path.resolve(__dirname, "..");
const appRoot = path.join(root, "app");
const serverRoot = path.join(root, "dist/server");

// Read by Expo's packages when they load, so set before requiring them.
process.env.EXPO_ROUTER_APP_ROOT = appRoot;
process.env.EXPO_ROUTER_IMPORT_MODE = "sync";
process.env.NODE_ENV ||= "production";

const { createRoutesManifest } = require("@expo/router-server/build/routes-manifest");
const { getTypedRoutesDeclarationFile } = require("@expo/router-server/build/typed-routes/generate");
const { requireContext } = require("expo-router/internal/testing");
const { EXPO_ROUTER_CTX_IGNORE } = require("expo-router/_ctx-shared");
const { redirects, rewrites, headers } = require("../app.json").expo.extra.router;

const write = (file, content) => {
	fs.mkdirSync(path.dirname(file), { recursive: true });
	if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== content) {
		fs.writeFileSync(file, content);
	}
};

/** Writes the types that make `href` accept only existing routes. */
const writeTypes = () => {
	const context = requireContext(appRoot, true, EXPO_ROUTER_CTX_IGNORE);
	write(path.join(root, "dist/types/router.d.ts"), getTypedRoutesDeclarationFile(context, {}));
};

/** The bundled server file for a route file: `./api/private+api.ts` -> `_expo/…/api/private+api.js`. */
const bundled = (directory, file) =>
	`_expo/${directory}/${file.replace(/^\.\//, "").replace(/\.[jt]sx?$/, ".js")}`;

/** Sorts URLs into the shape Expo's renderer takes. */
const toAssets = (urls) => {
	// hot updates are for pages that are already open
	const unique = [...new Set(urls)].filter((url) => !url.endsWith(".hot-update.js"));
	return {
		css: unique.filter((url) => url.endsWith(".css")).map((href) => ({ type: "css", href })),
		js: unique.filter((url) => url.endsWith(".js"))
	};
};

/** Does what `expo export` does after bundling: the route manifest and the static pages. */
const exportApp = async ({ ssr = false } = {}) => {
	for (const key of Object.keys(require.cache)) {
		if (key.startsWith(serverRoot)) delete require.cache[key];
	}
	const render = require(path.join(serverRoot, "_expo/server/render.js"));
	const readManifest = (name) => JSON.parse(fs.readFileSync(path.join(serverRoot, name), "utf8"));
	const { entrypoints, assets: files } = readManifest("manifest.json");
	const modules = readManifest("ssr-manifest.json");
	const assets = toAssets(entrypoints.main.imports.map((name) => files[name].file));

	const routeFiles = fs
		.readdirSync(appRoot, { recursive: true })
		.map((file) => `./${file.split(path.sep).join("/")}`)
		.filter((file) => /\.[jt]sx?$/.test(file));
	const manifest = createRoutesManifest(routeFiles, { redirects, rewrites, headers });
	for (const route of manifest.apiRoutes) route.file = bundled("functions", route.file);
	manifest.apiRoutes.push({
		file: "_expo/functions/_flight/[...rsc].js",
		page: "/_flight/[...rsc]",
		namedRegex: "^/_flight(?:/(?<rsc>.+?))?(?:/)?$",
		routeKeys: { rsc: "rsc" }
	});
	if (manifest.middleware) {
		manifest.middleware.file = bundled("functions", manifest.middleware.file);
	}
	for (const route of manifest.htmlRoutes) {
		const loader = bundled("loaders", route.file);
		if (fs.existsSync(path.join(serverRoot, loader))) route.loader = loader;
	}
	// The chunks of a page and its layouts, so that its styles are there before the scripts run.
	for (const route of [...manifest.htmlRoutes, ...manifest.notFoundRoutes]) {
		const sources = routeFiles.filter((file) => {
			const [, directory] = /^(.*\/)_layout\.[jt]sx?$/.exec(file) || [];
			return file === route.file || (directory && route.file.startsWith(directory));
		});
		const urls = sources.flatMap((file) => modules[file.replace(/^\./, "./app")] || []);
		const { css, js } = toAssets(urls);
		route.assets = {
			css: css.filter(({ href }) => !assets.css.some((asset) => asset.href === href)),
			// Routes go before the entry, so that hydration finds them loaded.
			js: [...js.filter((url) => !assets.js.includes(url)), ...assets.js]
		};
	}

	if (!ssr) {
		// These include one page for each entry of `generateStaticParams`. Other values of a
		// parameter have no file, so runtime/server.js renders them on request.
		const pages = await render.getBuildTimeServerManifestAsync();
		const htmlRoutes = pages.htmlRoutes.filter(({ page }) => !/\[[^/]+\]/.test(page));
		for (const page of [...htmlRoutes, ...pages.notFoundRoutes]) {
			write(path.join(serverRoot, `${page.page}.html`), await renderPage(page, manifest, render, assets));
		}
		// Without a loader, so that it doesn't run for a finished page: a loader request goes on
		// to the route itself.
		manifest.htmlRoutes.unshift(...htmlRoutes.map(({ loader, ...page }) => page));
	}
	manifest.assets = { css: assets.css, js: [] };
	manifest.rendering = { mode: "ssr", file: "_expo/server/render.js" };
	write(path.join(serverRoot, "_expo/routes.json"), JSON.stringify(manifest, null, 2));
};

/** Renders one page to HTML: `/(tabs)/posts/1` with the route `./(tabs)/posts/[id].tsx`. */
const renderPage = async ({ page }, manifest, render, assets) => {
	const pathname = page.replace(/\/\([^/]+\)/g, "").replace(/\/index$/, "") || "/";
	const route = [...manifest.htmlRoutes, ...manifest.notFoundRoutes].find(({ namedRegex }) =>
		new RegExp(namedRegex).test(pathname)
	);
	const { groups = {} } = new RegExp(route.namedRegex).exec(pathname);
	const params = Object.fromEntries(
		Object.entries(route.routeKeys).map(([key, name]) => [name, groups[key]])
	);
	const options = {
		route,
		params,
		assets: {
			css: [...assets.css, ...route.assets.css],
			js: route.assets.js
		},
		output: "static"
	};
	if (!route.generated) options.metadata = await render.resolveMetadata({ route, params });
	if (route.loader) {
		const { loader } = require(path.join(serverRoot, route.loader));
		options.loader = { data: await loader(undefined, params), key: route.page };
	}
	return render.getStreamingContent(new URL(pathname, "http://localhost"), options);
};

/** Tells which server code changed: a loader needs a new page, a server component only a refetch. */
const createChangeDetector = () => {
	let previous = {};
	return ({ stats }) => {
		const next = {};
		for (const { compilation } of stats) {
			if (compilation.name === "client") continue;
			for (const [name, entrypoint] of compilation.entrypoints) {
				if (/_flight|loaders/.test(name)) next[name] = entrypoint.getRuntimeChunk().hash;
			}
		}
		const changed = Object.keys(next).filter((name) => previous[name] !== next[name]);
		previous = next;
		return changed.length > 0 && { reload: changed.some((name) => name.includes("loaders")) };
	};
};

/** `onWatch` gets the compiler, `onServerUpdate` runs after changes only the server bundles see. */
const build = ({ watch = false, ssr = false, onWatch, onServerUpdate } = {}) =>
	new Promise((resolve, reject) => {
		// dist/native belongs to "npm run build:native"
		for (const name of ["client", "server"]) {
			fs.rmSync(path.join(root, "dist", name), { recursive: true, force: true });
		}
		writeTypes();
		const compiler = webpack(require("../webpack.config.js"));
		const detectChange = createChangeDetector();
		let isFirst = true;
		const done = async (error, stats) => {
			try {
				if (error) throw error;
				console.log(stats.toString({ preset: "errors-warnings", colors: true }));
				if (stats.hasErrors()) throw new Error("webpack failed");
				writeTypes();
				await exportApp({ ssr });
				console.log("Build ready in dist/");
				const change = detectChange(stats);
				if (!isFirst && change && onServerUpdate) onServerUpdate(change);
				isFirst = false;
				resolve();
			} catch (err) {
				if (watch) console.error(err);
				else reject(err);
			}
		};
		if (onWatch) onWatch(compiler);
		if (watch) compiler.watch({}, done);
		else compiler.run((error, stats) => compiler.close((closeError) => done(error || closeError, stats)));
	});

module.exports = build;

if (require.main === module) {
	build({ ssr: process.argv.includes("--ssr") }).catch((error) => {
		console.error(error);
		process.exitCode = 1;
	});
}
