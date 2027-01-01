"use strict";

// cspell:ignore modeproduction MODEdefinedstring MODEmodestring Edefinedstring Emodestring

const fs = require("fs");
const os = require("os");
const path = require("path");
const webpack = require("../../../");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;

/** @type {Record<string, string>} */
const FILES = {
	"main.js": `
		const lib = require("lib");
		const isLarge = lib.size > 1;
		exports.size = () => lib.size;
		exports.choice = () => require(isLarge ? "./large" : "./small");
		exports.shouted = () => require("./text.txt");
		exports.mode = () => {
			if (process.env.NODE_ENV === "production") return MODE + process.env.NODE_ENV;
			else dead();
			return require("./development");
		};
		exports.text = () => "MODE" + { MODE }.MODE + typeof MODE;
		exports.missing = () => {
			try {
				return require("./nowhere");
			} catch (err) {
				return err.message + err.code;
			}
		};
		exports.binary = () => {
			try {
				return require("./binary.node");
			} catch (err) {
				return err.code;
			}
		};
		exports.modules = () => import("./barrel.mjs").then((all) => [all.used, log.join()].join());
		exports.computed = (name) => {
			try {
				return require("./" + "small" + (name || ""));
			} catch (err) {
				return err.code;
			}
		};
		const log = globalThis.log = [];
	`,
	"large.js": 'module.exports = "large";',
	"small.js": 'module.exports = "small";',
	"development.js": 'module.exports = "development";',
	"text.txt": "quiet",
	"binary.node": "\u007FELF\0",
	"package.json": '{ "sideEffects": false }',
	"barrel.mjs":
		'export { used } from "./used.mjs"; export { unused } from "./unused.mjs"; import { named } from "./names.js"; log.push(named);',
	"used.mjs": 'export const used = "used";',
	"unused.mjs": 'log.push("ran"); export const unused = 1;',
	"names.js": 'Object.defineProperty(exports, "named", { value: "named" });',
	"other.js": "exports.size = 5;",
	"loader.js":
		"module.exports = (source) => `module.exports = ${JSON.stringify(source.toUpperCase())};`;",
	"node_modules/lib/package.json":
		'{ "main": "wrong.js", "module": "wrong.js", "browser": "wrong.js", "exports": { "import": "./wrong.js", "browser": "./wrong.js", "require": "./right.js" } }',
	"node_modules/lib/right.js": "exports.size = 2;",
	"node_modules/lib/wrong.js": "throw new Error();"
};

describeCompiled("ironclad's programs found by webpack", () => {
	const directory = fs.realpathSync(
		fs.mkdtempSync(path.join(os.tmpdir(), "ironclad-program-"))
	);

	/**
	 * @param {import("../../../").Configuration=} config a webpack configuration
	 * @returns {Promise<{ files: string[], exports: Record<string, () => unknown> }>} the names of its files, and what it exports
	 */
	const load = async (config) => {
		const { compileDynamic } = require("../../../tooling/ironclad/dynamic");
		const { instantiate } = require("../../../tooling/ironclad/dynamic/host");
		const {
			programUnits
		} = require("../../../tooling/ironclad/dynamic/program");

		const units = await programUnits(
			path.join(directory, "main.js"),
			"dynamic",
			config
		);
		return {
			files: units.map(({ file }) => path.basename(file)),
			exports: /** @type {Record<string, () => unknown>} */ (
				instantiate(
					await compileDynamic(units, { optimize: false, isSplit: true })
				).exports
			)
		};
	};

	beforeAll(async () => {
		for (const name of Object.keys(FILES)) {
			const file = path.join(directory, name);
			fs.mkdirSync(path.dirname(file), { recursive: true });
			fs.writeFileSync(file, FILES[name]);
		}
		await require("../../../tooling/ironclad/dynamic").loadLibrary();
	}, 300000);

	afterAll(() => {
		for (const name of Object.keys(FILES)) {
			fs.unlinkSync(path.join(directory, name));
		}
		for (const name of ["node_modules/lib", "node_modules", "."]) {
			fs.rmdirSync(path.join(directory, name));
		}
	});

	it("finds files as Node.js does", async () => {
		const { rules } = {
			rules: [{ test: /\.txt$/, use: path.join(directory, "loader.js") }]
		};
		const { files, exports } = await load({
			module: { rules },
			plugins: [new webpack.DefinePlugin({ MODE: '"defined"' })]
		});
		expect(exports.size()).toBe(2);
		expect(exports.choice()).toBe("large");
		expect(exports.shouted()).toBe("QUIET");
		expect(exports.text()).toBe("MODEdefinedstring");
		expect(exports.missing()).toBe(
			"Cannot find module './nowhere'MODULE_NOT_FOUND"
		);
		expect(exports.binary()).toBe("MODULE_NOT_FOUND");
		expect(await exports.modules()).toBe("used,ran,named");
		expect(files).toContain("development.js");
		expect(files).not.toContain("wrong.js");
	}, 120000);

	it("finds and changes them as a webpack configuration says", async () => {
		const { files, exports } = await load({
			resolve: { alias: { lib: path.join(directory, "other.js") } },
			plugins: [
				new webpack.DefinePlugin({
					MODE: "`mode`",
					"process.env.NODE_ENV": '"production"'
				})
			]
		});
		expect(exports.size()).toBe(5);
		expect(exports.mode()).toBe("modeproduction");
		expect(exports.text()).toBe("MODEmodestring");
		// What only a dead branch, or a `process` that is replaced, asked for.
		expect(files).not.toContain("development.js");
		expect(files).not.toContain("process");
	}, 120000);

	it("says which file it cannot read", async () => {
		const { graphOf } = require("../../../tooling/ironclad/dynamic/graph");

		await expect(graphOf([path.join(directory, "none.js")])).rejects.toThrow(
			/none\.js: .*Can't resolve/
		);
	}, 120000);
});
