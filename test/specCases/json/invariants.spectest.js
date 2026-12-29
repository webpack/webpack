"use strict";

const fs = require("fs");
const path = require("path");
const WebManifestParser = require("../../../lib/asset/WebManifestParser");
const jsonMinify = require("../../../lib/json/json-minify");
const {
	fixture,
	saveFixtureSnapshots,
	snapshotEntries,
	snapshotText
} = require("../../helpers/fixture");

/** @import HtmlSourceDependency from "../../../lib/dependencies/html/HtmlSourceDependency.js" */
/** @import { JsonValue } from "../../../lib/fs/fs.js" */
/** @import NormalModule from "../../../lib/module/NormalModule.js" */
/** @import { ParserState, PreparsedAst } from "../../../lib/module/Parser.js" */

const DIR = path.join(__dirname, "../../fixtures/json");
const NAMES = fs.readdirSync(DIR);

/**
 * The URLs a manifest names, by fixture: without `buildHttp`, then with it. One left out names none.
 * @type {Record<string, [string[], string[]]>}
 */
const URLS = {
	"web-manifest-parser-bundles-remote-icons-only-with-build-http": [
		[],
		["https://x/y.png"]
	],
	"web-manifest-parser-offsets-past-a-byte-order-mark": [["ä.png"], ["ä.png"]],
	"web-manifest-parser-reads-icon-sources-past-holes-non-objects-and-unquoted-keys":
		[
			["a.png", "b.png", "c.png", "g.png"],
			["a.png", "b.png", "https://x/y.png", "c.png", "g.png"]
		]
};

/**
 * @param {string} source a text
 * @returns {JsonValue | undefined} what it says, undefined where it is not JSON
 */
const meaning = (source) => {
	try {
		return JSON.parse(source);
	} catch (_err) {
		return undefined;
	}
};

/**
 * @param {string | Buffer} source a web manifest
 * @param {boolean} buildHttp whether remote URLs are bundled
 * @returns {string[]} the text of the manifest each dependency the parse adds covers
 */
const urlsOf = (source, buildHttp) => {
	/** @type {HtmlSourceDependency[]} */
	const dependencies = [];
	/** @type {Pick<NormalModule, "context" | "buildInfo" | "addDependency" | "addCodeGenerationDependency">} */
	const module = {
		context: "/project",
		buildInfo: {},
		addDependency: (dep) => {
			dependencies.push(/** @type {HtmlSourceDependency} */ (dep));
		},
		addCodeGenerationDependency: () => {}
	};
	new WebManifestParser().parse(
		source,
		/** @type {ParserState} */ ({
			module,
			options: {
				// the parse only asks whether it is set
				experiments: { buildHttp: buildHttp ? { allowedUris: [] } : undefined }
			}
		})
	);
	const text = source.toString("utf8");
	return dependencies.map(({ range }) => text.slice(range[0], range[1]));
};

// The `webmanifest-*` config cases hold a build's URLs and errors; the fixtures
// here hold the shapes those don't write.
describe("JSON — invariants", () => {
	afterAll(saveFixtureSnapshots);

	for (const name of NAMES) {
		describe(name, () => {
			const source = fixture("json", name);

			it("prints", async () => {
				const { code } = await jsonMinify({ "data.json": source });
				snapshotEntries(path.join(DIR, name), [["code", snapshotText(code)]]);
				expect(meaning(code)).toEqual(meaning(source));
				if (meaning(source) === undefined) expect(code).toBe(source);
				for (const input of [code, Buffer.from(source)]) {
					expect((await jsonMinify({ "data.json": input })).code).toBe(code);
				}
			});

			it("reads as a web manifest, past a byte order mark too", () => {
				const marked = Buffer.concat([
					Buffer.from([0xef, 0xbb, 0xbf]),
					Buffer.from(source)
				]);
				for (const buildHttp of [false, true]) {
					const urls = (URLS[name] || [[], []])[buildHttp ? 1 : 0];
					expect(urlsOf(source, buildHttp)).toEqual(urls);
					expect(urlsOf(Buffer.from(source), buildHttp)).toEqual(urls);
					expect(urlsOf(marked, buildHttp)).toEqual(urls);
				}
			});
		});
	}

	it("refuses a preparsed AST as a web manifest", () => {
		expect(() =>
			new WebManifestParser().parse(
				/** @type {PreparsedAst} */ ({}),
				/** @type {ParserState} */ ({})
			)
		).toThrow("webpackAst is unexpected");
	});
});
