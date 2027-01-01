"use strict";

// What `yarn test:allocation-leaks` runs again and again: `LEAK_WORKLOAD` names
// one language, whose every fixture is minified or parsed, or `build`, example
// projects built once each, or `rebuild`, the same ones kept open and rebuilt.

const fs = require("fs");
const path = require("path");
const { Volume, createFsFromVolume } = require("memfs");
const webpack = require("../../");

/** @import { Compiler, Configuration, MultiCompiler, MultiStats, OutputFileSystem, Stats } from "../../" */
/** @typedef {(name: string, source: string) => void | Promise<void>} Read reads one file, and throws where it cannot */

const ROOT = path.resolve(__dirname, "..", "..");
const FIXTURES = path.join(ROOT, "test", "fixtures");
const EXAMPLES = path.join(ROOT, "examples");
// Each builds as it is, with no network and no loader of its own.
const PROJECTS = [
	"asset",
	"code-splitting",
	"commonjs",
	"css",
	"harmony-unused",
	"html",
	"multi-compiler",
	"require.context",
	"scope-hoisting",
	"side-effects",
	"wasm-simple",
	"worker"
];

/** @type {Record<string, { extension: RegExp, read: () => Read }>} each language's files, and how one is read */
const LANGUAGES = {
	css: {
		extension: /\.css$/,
		read: () => {
			const { cssMinify } = webpack.css;
			return async (name, source) => {
				await cssMinify({ [name]: source }, undefined, {});
			};
		}
	},
	html: {
		extension: /\.html$/,
		read: () => {
			const { htmlMinify } = webpack.html;
			return async (name, source) => {
				await htmlMinify({ [name]: source }, undefined, {});
			};
		}
	},
	javascript: {
		extension: /\.[cm]?js$/,
		read: () => {
			const { jsMinify } = webpack.javascript;
			return async (name, source) => {
				await jsMinify({ [name]: source }, undefined, { module: true });
			};
		}
	},
	markdown: {
		extension: /\.md$/,
		read: () => {
			const { parseMarkdown } = webpack.markdown.syntax.parser;
			return (name, source) => {
				parseMarkdown(source, 0, {});
			};
		}
	},
	xml: {
		extension: /\.(?:svg|xml)$/,
		read: () => {
			const { xmlMinify } = webpack.html;
			return async (name, source) => {
				await xmlMinify({ [name]: source }, undefined, {});
			};
		}
	}
};

/**
 * @param {string} directory where to look
 * @param {RegExp} extension what a file's name ends with
 * @returns {string[]} every such file's path, in order
 */
const filesIn = (directory, extension) => {
	/** @type {string[]} */
	const files = [];
	for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
		const file = path.join(directory, entry.name);
		if (entry.isDirectory()) files.push(...filesIn(file, extension));
		else if (extension.test(entry.name)) files.push(file);
	}
	return files.sort();
};

/**
 * @param {string} language which language
 * @returns {() => Promise<void>} reads each of its fixtures once
 */
const readFixtures = (language) => {
	const { extension, read } = LANGUAGES[language];
	const files = filesIn(path.join(FIXTURES, language), extension);
	return async () => {
		const readOne = read();
		let failed = 0;
		for (const file of files) {
			try {
				await readOne(path.basename(file), fs.readFileSync(file, "utf8"));
			} catch (_err) {
				// Some fixtures are syntax errors, which must leak nothing either.
				failed++;
			}
		}
		if (failed * 2 > files.length) {
			throw new Error(`${failed} of ${files.length} ${language} files failed`);
		}
	};
};

/**
 * @param {string} project an example's name
 * @returns {Compiler | MultiCompiler} its compiler, writing to memory
 */
const compilerOf = (project) => {
	const context = path.join(EXAMPLES, project);
	const file = path.join(context, "webpack.config.js");
	/** @type {Configuration | Configuration[]} */
	const written = fs.existsSync(file) ? require(file) : {};
	const configurations = (Array.isArray(written) ? written : [written]).map(
		/**
		 * @param {Configuration} configuration as the example writes it
		 * @returns {Configuration} as it is built here
		 */
		(configuration) => ({
			...configuration,
			context,
			entry: configuration.entry || "./example.js",
			// The `css` example's own plugin writes types beside its source.
			plugins: (configuration.plugins || []).filter(
				(plugin) =>
					!plugin || plugin.constructor.name !== "CssModuleTypesPlugin"
			),
			mode: "production",
			cache: { type: "memory" },
			output: { ...configuration.output, path: "/output" },
			// A minimizer runs in a worker, whose allocations nobody counts.
			optimization: { ...configuration.optimization, minimize: false }
		})
	);
	const compiler =
		configurations.length === 1
			? webpack(configurations[0])
			: webpack(configurations);
	compiler.outputFileSystem = /** @type {OutputFileSystem} */ (
		/** @type {unknown} */ (createFsFromVolume(new Volume()))
	);
	return compiler;
};

/**
 * @param {string} project an example's name
 * @param {Compiler | MultiCompiler} compiler its compiler
 * @returns {Promise<void>} resolves once it built
 */
const build = (project, compiler) =>
	new Promise((resolve, reject) => {
		/**
		 * @param {Error | null} err what stopped the build
		 * @param {(Stats | MultiStats)=} stats what it made
		 */
		const done = (err, stats) => {
			if (err) {
				reject(err);
			} else if (stats !== undefined && stats.hasErrors()) {
				reject(
					new Error(
						`${project}: ${stats.toString({ all: false, errors: true })}`
					)
				);
			} else {
				resolve();
			}
		};
		compiler.run(done);
	});

/**
 * @returns {Promise<void>} resolves once each project was built by a compiler of its own, then closed
 */
const buildProjects = async () => {
	for (const project of PROJECTS) {
		const compiler = compilerOf(project);
		await build(project, compiler);
		await /** @type {Promise<void>} */ (
			new Promise((resolve, reject) => {
				compiler.close((err) => {
					if (err) reject(err);
					else resolve();
				});
			})
		);
	}
};

/** @type {Map<string, Compiler | MultiCompiler>} */
const open = new Map();

/**
 * @returns {Promise<void>} resolves once each project was built again, every module of its own entry anew
 */
const rebuildProjects = async () => {
	for (const project of PROJECTS) {
		let compiler = open.get(project);
		if (compiler === undefined) {
			compiler = compilerOf(project);
			open.set(project, compiler);
		}
		for (const each of "compilers" in compiler
			? compiler.compilers
			: [compiler]) {
			each.modifiedFiles = new Set([path.join(each.context, "example.js")]);
			each.removedFiles = new Set();
		}
		await build(project, compiler);
	}
};

const workload = process.env.LEAK_WORKLOAD || "";

module.exports.run =
	workload === "build"
		? buildProjects
		: workload === "rebuild"
			? rebuildProjects
			: readFixtures(workload);
