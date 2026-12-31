"use strict";

const fs = require("node:fs");
const path = require("node:path");
// in your own project: require("webpack")
const webpack = require("../../");
const appConfig = require("./app.json");

/** @import { Compiler, Configuration, RuleSetRule, WebpackPluginInstance } from "webpack" */

const mode =
	process.env.NODE_ENV === "development" ? "development" : "production";
const appRoot = path.resolve(__dirname, "app");
const serverRoot = path.resolve(__dirname, "dist/server");
const extensions = [".web.tsx", ".web.ts", ".web.js", ".tsx", ".ts", ".js"];

/**
 * Expo's preset removes `loader` and `generateMetadata` from client files but leaves
 * their imports to Metro, so drop the imports nothing uses any more.
 * @returns {{ visitor: import("@babel/core").Visitor }} the Babel plugin
 */
const removeUnusedImports = () => ({
	visitor: {
		Program: {
			exit(program) {
				program.scope.crawl();
				for (const statement of program.get("body")) {
					if (!statement.isImportDeclaration()) continue;
					const names = statement.node.specifiers.map(
						({ local }) => local.name
					);
					const isUsed = names.some((name) => {
						const binding = program.scope.getBinding(name);
						return !binding || binding.referenced;
					});
					if (names.length > 0 && !isUsed) statement.remove();
				}
			}
		}
	}
});

/**
 * Compiles the app's own files with Expo's preset, which reads its settings from the caller.
 * @param {Record<string, boolean>} caller which bundle the files are compiled for
 * @param {RegExp=} exclude the files published ready to run
 * @returns {RuleSetRule} the rule
 */
const babel = (caller, exclude = /node_modules/) => ({
	test: /\.[jt]sx?$/,
	exclude,
	use: {
		loader: "babel-loader",
		options: {
			babelrc: false,
			configFile: false,
			// presets run last to first
			presets: [
				() => ({ plugins: [removeUnusedImports] }),
				"babel-preset-expo"
			],
			caller: {
				bundler: "webpack",
				platform: "web",
				projectRoot: __dirname,
				routerRoot: "app",
				isDev: mode === "development",
				...caller
			}
		}
	}
});

/**
 * Gives images and fonts the same URL in every build.
 * @param {boolean} emit false when another build writes the files
 * @returns {RuleSetRule} the rule
 */
const media = (emit) => ({
	test: /\.(?:png|jpe?g|gif|webp|svg|ttf|otf|woff2?)$/,
	type: "asset/resource",
	generator: {
		emit,
		filename: "_expo/static/media/[name].[contenthash][ext]"
	}
});

/**
 * Does what Metro does for Expo: inlines values and swaps one file.
 * @param {object} options options
 * @param {boolean} options.isServer true for code that runs on Node.js
 * @param {"sync" | "lazy"} options.importMode "lazy" gives every route its own chunk
 * @returns {WebpackPluginInstance[]} the plugins
 */
const metroCompatibility = ({ isServer, importMode }) => [
	new webpack.DefinePlugin({
		// browsers have no `process`; servers keep reading the real environment
		...(!isServer && { "process.env": "({})" }),
		"process.env.EXPO_SERVER": JSON.stringify(isServer),
		__DEV__: JSON.stringify(mode === "development"),
		__METRO_GLOBAL_PREFIX__: JSON.stringify(""),
		"process.env.EXPO_OS": JSON.stringify("web"),
		"process.env.EXPO_BASE_URL": JSON.stringify(""),
		"process.env.EXPO_ROUTER_APP_ROOT": JSON.stringify(appRoot),
		"process.env.EXPO_ROUTER_IMPORT_MODE": JSON.stringify(importMode),
		"process.env.APP_MANIFEST": JSON.stringify(appConfig.expo)
	}),
	// these connect to Metro's development server
	new webpack.NormalModuleReplacementPlugin(
		/\/(?:setupHMR|messageSocket)$/,
		"data:text/javascript,"
	),
	// react-native-web wraps the app in two views, which would end up around <html>
	new webpack.NormalModuleReplacementPlugin(
		/^\.\/AppContainer\.js$/,
		require.resolve("@expo/cli/static/shims/react-native-web/dist/exports/AppRegistry/AppContainer.js")
	)
];

/** Writes the module id and chunks of every file in client/, for the React Server Components build. */
class ClientReferencesPlugin {
	/**
	 * @param {Compiler} compiler the compiler
	 */
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		const clientRoot = path.resolve(__dirname, "client") + path.sep;
		compiler.hooks.thisCompilation.tap(
			"ClientReferencesPlugin",
			(compilation) => {
				compilation.hooks.processAssets.tap(
					{
						name: "ClientReferencesPlugin",
						// after the content hashes are final
						stage: Compilation.PROCESS_ASSETS_STAGE_REPORT
					},
					() => {
						/** @type {Record<string, { id: string | number | null, chunks: (string | number | null)[] }>} */
						const references = {};
						for (const group of compilation.chunkGroups) {
							// React expects a flat list: chunk id, file, chunk id, file, …
							const chunks = group.chunks.flatMap((chunk) => [
								chunk.id,
								[...chunk.files].find((file) => file.endsWith(".js")) || ""
							]);
							for (const chunk of group.chunks) {
								for (const module of compilation.chunkGraph.getChunkModulesIterable(
									chunk
								)) {
									const file = module.nameForCondition();
									if (!file || !file.startsWith(clientRoot)) continue;
									const key = `./${path
										.relative(__dirname, file)
										.split(path.sep)
										.join("/")}`;
									references[key] = {
										id: compilation.chunkGraph.getModuleId(module),
										chunks
									};
								}
							}
						}
						compilation.emitAsset(
							path.relative(
								compilation.outputOptions.path,
								path.join(serverRoot, "client-references.json")
							),
							new sources.RawSource(JSON.stringify(references, null, 2))
						);
					}
				);
			}
		);
	}
}

/**
 * Lists the server files of app/ as entries, keyed by the path expo-server loads them from.
 * @returns {Record<string, string>} the entries
 */
const getServerEntries = () => {
	/** @type {Record<string, string>} */
	const entries = {};
	for (const name of /** @type {string[]} */ (
		fs.readdirSync(appRoot, { recursive: true })
	)) {
		const file = name.split(path.sep).join("/");
		if (!/\.[jt]sx?$/.test(file)) continue;
		const route = file.replace(/\.[jt]sx?$/, "");
		if (/\+(?:api|middleware)$/.test(route)) {
			entries[`_expo/functions/${route}`] = `./app/${file}`;
		} else if (
			/export (?:async function|function|const) loader\b/.test(
				fs.readFileSync(path.join(appRoot, file), "utf8")
			)
		) {
			// "?loader" selects the rule that keeps only the `loader` export
			entries[`_expo/loaders/${route}`] = `./app/${file}?loader`;
		}
	}
	return entries;
};

/** @type {Configuration} */
const common = {
	mode,
	context: __dirname,
	devtool: mode === "development" ? "cheap-module-source-map" : false,
	resolve: {
		extensions,
		alias: {
			"react-native$": "react-native-web",
			// connects to Metro's hot reload server, which doesn't exist here
			"@expo/metro-runtime$": false
		}
	},
	// Expo's error overlay uses the default export of its CSS modules
	module: { parser: { "css/auto": { namedExports: false } } },
	// this file re-exports types only, which are gone from the published JavaScript
	ignoreWarnings: [
		{ module: /expo-modules-core[\\/]build[\\/]ts-declarations/ }
	]
};

/** @type {Configuration} */
const node = {
	...common,
	target: "node20",
	output: {
		path: serverRoot,
		filename: "[name].js",
		chunkFilename: "_expo/chunks/[name].js",
		publicPath: "/",
		library: { type: "commonjs2" }
	},
	// readable stack traces matter more than size on the server
	optimization: { minimize: false }
};

/** @type {Configuration} */
const client = {
	...common,
	name: "client",
	target: "web",
	entry: "./runtime/client.js",
	output: {
		path: path.resolve(__dirname, "dist/client"),
		filename: "_expo/static/js/[name].[contenthash].js",
		cssFilename: "_expo/static/css/[name].[contenthash].css",
		cssChunkFilename: "_expo/static/css/[name].[contenthash].css",
		// absolute, so /settings/account loads /_expo/… and not /settings/_expo/…
		publicPath: "/",
		// the manifests are for the server only, so they stay out of the public directory
		allowOutside: [serverRoot],
		clean: true
	},
	performance: { hints: false },
	module: {
		...common.module,
		rules: [babel({ isServer: false }), media(true)]
	},
	plugins: [
		...metroCompatibility({ isServer: false, importMode: "lazy" }),
		new ClientReferencesPlugin(),
		new webpack.ManifestPlugin({ filename: "../server/manifest.json" }),
		// source module -> its files, so that a page links the chunks of its route
		new webpack.SSRManifestPlugin({ filename: "../server/ssr-manifest.json" })
	]
};

/** @type {Configuration} */
const server = {
	...node,
	name: "server",
	entry: () => ({
		"_expo/server/render": "./runtime/server.js",
		...getServerEntries()
	}),
	module: {
		...common.module,
		rules: [
			media(false),
			{
				oneOf: [
					{
						resourceQuery: /loader/,
						...babel({ isServer: true, isLoaderBundle: true })
					},
					babel({ isServer: true })
				]
			}
		]
	},
	plugins: metroCompatibility({ isServer: true, importMode: "sync" })
};

/** @type {Configuration} */
const rsc = {
	...node,
	name: "rsc",
	entry: { "_expo/functions/_flight/[...rsc]": "./runtime/flight.js" },
	resolve: {
		...common.resolve,
		// picks the server builds of React
		conditionNames: ["react-server", "..."]
	},
	module: {
		rules: [
			// Expo Router's own "use client" files become references too
			babel(
				{
					isServer: true,
					isReactServer: true,
					// Expo's references assign `module.exports`, so they need CommonJS
					supportsStaticESM: false
				},
				/node_modules[\\/](?!expo-router[\\/])/
			),
			media(false)
		]
	},
	plugins: metroCompatibility({ isServer: true, importMode: "sync" })
};

module.exports = [client, server, rsc];
