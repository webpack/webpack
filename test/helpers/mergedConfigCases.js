"use strict";

/**
 * Runs every directory inside a config case as a case of its own: each keeps
 * its `webpack.config.js`, `test.config.js`, `test.filter.js`, `errors.js` and
 * `warnings.js`, builds into an output directory of its own and has its test
 * titles prefixed by its name.
 */

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "../../" */
/** @import { CliEnv } from "./prepareOptions.js" */
/** @import { Expected, ExpectationModule } from "./checkArrayExpectation.js" */

/** @typedef {(title: string, fn?: jest.ProvidesCallback, timeout?: number) => void} ItFn */
// The module scope a bundle runs in, as the runner hands it to `moduleScope`.
/** @import { Context as ModuleScope } from "vm" */

/**
 * @typedef {object} PartHooks
 * @property {((index: number, options: Configuration) => string | string[] | undefined)=} findBundle the bundles of one configuration
 * @property {((scope: ModuleScope, options: Configuration, target: string) => void)=} moduleScope prepares a bundle's module scope
 * @property {((options: Configuration | Configuration[]) => void)=} afterExecute runs once the bundles ran
 */

/**
 * The `test.config.js` hooks a part may keep; any other throws, so no hook is
 * silently dropped by the merge.
 */
const HOOKS = ["afterExecute", "findBundle", "moduleScope"];

/**
 * A part's own files the merge does not read; a part holding one throws.
 */
const UNREAD = ["infrastructure-log.js"];

/**
 * The expectation files a part may keep, read by the merged case's own.
 */
const EXPECTATIONS = ["errors.js", "warnings.js"];

/**
 * @typedef {object} Part
 * @property {string} name the part's directory name
 * @property {string} dir the part's directory
 * @property {PartHooks} hooks its `test.config.js` hooks
 */

/**
 * The parts of a merged case, each a directory holding a `webpack.config.js`
 * whose `test.filter.js`, if any, lets it run.
 * @param {string} caseDir the merged case's directory
 * @returns {Part[]} the parts that run, by name
 */
const partsOf = (caseDir) =>
	fs
		.readdirSync(caseDir)
		.sort()
		.filter((name) =>
			fs.existsSync(path.join(caseDir, name, "webpack.config.js"))
		)
		.map((name) => {
			const dir = path.join(caseDir, name);
			for (const file of UNREAD) {
				if (fs.existsSync(path.join(dir, file))) {
					throw new Error(`${name}/${file} is not read by a merged case`);
				}
			}
			const testConfig = path.join(dir, "test.config.js");
			const hooks = fs.existsSync(testConfig) ? require(testConfig) : {};
			for (const key of Object.keys(hooks)) {
				if (!HOOKS.includes(key)) {
					throw new Error(`${name}/test.config.js: unknown hook "${key}"`);
				}
			}
			return { name, dir, hooks };
		})
		.filter(({ dir }) => {
			const filter = path.join(dir, "test.filter.js");
			return !fs.existsSync(filter) || require(filter)();
		});

/** @type {WeakMap<Configuration, { part: Part, index: number, all: Configuration[] }>} */
const owners = new WeakMap();

/**
 * The merged case's `webpack.config.js`: every part's configurations in turn,
 * each with its part's directory as `context`, a `bundle<n>` named by its
 * index within the part and an output directory named after the part.
 * @param {string} caseDir the merged case's directory
 * @returns {(env: CliEnv | undefined, argv: { testPath: string }) => Promise<Configuration[]>} the configurations
 */
const webpackConfigOf = (caseDir) => async (env, argv) => {
	/** @type {Configuration[]} */
	const all = [];
	for (const part of partsOf(caseDir)) {
		const testPath = path.join(argv.testPath, part.name);

		let given = require(path.join(part.dir, "webpack.config.js"));

		if (typeof given === "function") given = await given(env, { testPath });
		/** @type {Configuration[]} */
		const list = await Promise.all(
			(Array.isArray(given) ? given : [given]).map((one) =>
				typeof one === "function" ? one(env, { testPath }) : one
			)
		);
		for (const [index, options] of list.entries()) {
			if (!options.context) options.context = part.dir;
			if (!options.output) options.output = {};
			if (!options.output.path) options.output.path = testPath;
			if (!options.output.filename) {
				options.output.filename = `bundle${index}${
					options.output.module ||
					// a configuration written before `output.module` replaced it
					/** @type {{ outputModule?: boolean }} */ (options.experiments || {})
						.outputModule
						? ".mjs"
						: ".js"
				}`;
			}
			// Names the compiler, so the stats name the part in `compilerPath`.
			if (
				!options.name &&
				EXPECTATIONS.some((file) => fs.existsSync(path.join(part.dir, file)))
			) {
				options.name = list.length === 1 ? part.name : `${part.name}-${index}`;
			}
			owners.set(options, { part, index, all: list });
			all.push(options);
		}
	}
	return all;
};

/**
 * Who a configuration belongs to.
 * @param {Configuration} options one configuration the merged case built
 * @returns {{ part: Part, index: number, all: Configuration[] }} its part, its index there and the part's configurations
 */
const ownerOf = (options) => {
	const owner = owners.get(options);
	if (owner === undefined) throw new Error("not a merged case's configuration");
	return owner;
};

/**
 * The merged case's `test.config.js`, handing each part's hooks its own
 * configuration and index.
 * @returns {PartHooks} the hooks
 */
const testConfigOf = () => ({
	/**
	 * @param {number} _i the index among all parts' configurations
	 * @param {Configuration} options one configuration
	 * @returns {string | string[] | undefined} its bundles, relative to the merged case's output
	 */
	findBundle(_i, options) {
		const { part, index } = ownerOf(options);
		const output = /** @type {{ path: string, filename: string }} */ (
			options.output
		);
		/** @type {string | string[] | undefined} */
		let found;
		if (part.hooks.findBundle) {
			found = part.hooks.findBundle(index, options);
		} else if (fs.existsSync(path.join(output.path, output.filename))) {
			found = output.filename;
		}
		if (found === undefined) return found;
		/**
		 * @param {string} file a bundle relative to the part's output
		 * @returns {string} it relative to the merged case's output
		 */
		const within = (file) =>
			path.isAbsolute(file) ? file : `./${path.join(part.name, file)}`;
		return Array.isArray(found) ? found.map(within) : within(found);
	},
	/**
	 * @param {ModuleScope} scope the bundle's module scope
	 * @param {Configuration} options the configuration it was built with
	 * @param {string} target the target it runs as
	 */
	moduleScope(scope, options, target) {
		const { part } = ownerOf(options);
		const it = /** @type {ItFn} */ (scope.it);
		/** @type {ItFn} */
		const prefixed = (title, ...rest) => it(`${part.name}: ${title}`, ...rest);
		scope.it = prefixed;
		if (part.hooks.moduleScope) part.hooks.moduleScope(scope, options, target);
	},
	/**
	 * @param {Configuration | Configuration[]} options every configuration
	 */
	afterExecute(options) {
		/** @type {Set<Part>} */
		const done = new Set();
		for (const one of Array.isArray(options) ? options : [options]) {
			const { part, all } = ownerOf(one);
			if (done.has(part) || !part.hooks.afterExecute) continue;
			done.add(part);
			part.hooks.afterExecute(all.length === 1 ? all[0] : all);
		}
	}
});

/**
 * The merged case's `errors.js` or `warnings.js`: every part's own, each entry
 * matching only what that part's compilers report.
 * @param {"errors" | "warnings"} kind which expectation file to merge
 * @returns {(options: Configuration | Configuration[]) => Expected[]} the expectations
 */
const expectationsOf = (kind) => (options) => {
	/** @type {Expected[]} */
	const expected = [];
	/** @type {Set<Part>} */
	const done = new Set();
	for (const one of Array.isArray(options) ? options : [options]) {
		const owner = owners.get(one);
		if (owner === undefined || done.has(owner.part)) continue;
		const { part, all } = owner;
		done.add(part);
		const file = path.join(part.dir, `${kind}.js`);
		if (!fs.existsSync(file)) continue;

		/** @type {ExpectationModule} */
		const expectation = require(file);

		const own =
			typeof expectation === "function"
				? expectation(all.length === 1 ? all[0] : all)
				: expectation;
		const compilerPath = new RegExp(
			`^${part.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:-\\d+)?$`
		);
		for (const entry of own) expected.push([entry, { compilerPath }]);
	}
	return expected;
};

module.exports = { expectationsOf, testConfigOf, webpackConfigOf };
