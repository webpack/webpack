"use strict";

const { execFileSync } = require("child_process");
const { createHash } = require("crypto");
const fs = require("fs");
const path = require("path");
const prettier = require("prettier");
// eslint-disable-next-line import-x/no-extraneous-dependencies -- Exercise the public API of this package, which has no exports map.
const webpack = require("webpack");
const { fixture, snapshotText } = require("../helpers/fixture");
const {
	agree,
	compare,
	digest,
	failure
} = require("../helpers/prettierComparison");
const { currentPart, isInPart } = require("../helpers/testParts");

/** @import { ImportedFixture, Language } from "../../tooling/import-prettier-fixtures.js" */
/** @import { Difference, Outcome } from "../helpers/prettierComparison.js" */
/** @typedef {{ version: string, commit: string, fixtures: ImportedFixture[] }} Manifest */

const ROOT = path.resolve(__dirname, "../fixtures");
const UPSTREAM = path.resolve(__dirname, "../external/prettier");
const UPDATE = process.env.WEBPACK_UPDATE_PRETTIER_BASELINE === "1";
const SETTINGS = "width-80-tab-2";
/** @type {Record<Language, number>} */
const COUNTS = { javascript: 1215, css: 177, html: 170, xml: 2, markdown: 306 };

/**
 * @param {string} file JSON file
 * @returns {Manifest} pinned upstream manifest
 */
const manifest = (file) =>
	/** @type {Manifest} */ (JSON.parse(fs.readFileSync(file, "utf8")));

/**
 * @param {Language} language input language
 * @param {string} source original input
 * @param {string} filename original upstream filename
 * @returns {Outcome} webpack's independent beautify result
 */
const printWebpack = (language, source, filename) => {
	const options = {
		mode: /** @type {const} */ ("beautify"),
		printWidth: 80,
		tabWidth: 2
	};
	try {
		/** @type {string} */
		let text;
		switch (language) {
			case "javascript":
				text = new webpack.javascript.syntax.SourceProcessor().process(source, {
					...options,
					format: { comments: "all" },
					...(filename.endsWith(".cjs")
						? { sourceType: /** @type {const} */ ("commonjs") }
						: filename.endsWith(".mjs")
							? { sourceType: /** @type {const} */ ("module") }
							: {})
				}).code;
				break;
			case "css":
				text = new webpack.css.syntax.SourceProcessor().process(
					source,
					options
				).code;
				break;
			case "markdown":
				text = new webpack.markdown.syntax.SourceProcessor().process(source, {
					...options,
					dialect: "gfm",
					frontmatter: true
				}).code;
				break;
			default:
				text = new webpack.html.syntax.SourceProcessor().process(source, {
					...options,
					xml: language === "xml"
				}).code;
		}
		return { kind: "code", text };
	} catch (error) {
		if (!(error instanceof Error)) throw error;
		return failure(error);
	}
};

/**
 * @param {Language} language input language
 * @param {string} source original input
 * @param {string} filename original upstream filename
 * @returns {Promise<Outcome>} Prettier's independent result
 */
const printPrettier = async (language, source, filename) => {
	try {
		return {
			kind: "code",
			text: await prettier.format(source, {
				parser: language === "javascript" ? "babel" : language,
				filepath: filename,
				printWidth: 80,
				tabWidth: 2,
				endOfLine: "lf",
				...(language === "xml" && {
					plugins: [require.resolve("@prettier/plugin-xml")]
				})
			})
		};
	} catch (error) {
		if (!(error instanceof Error)) throw error;
		return failure(error);
	}
};

/**
 * @param {Outcome} ours webpack's outcome
 * @param {Outcome} reference Prettier's outcome
 * @returns {string} what the baseline records, without claiming equivalence
 */
const explanation = (ours, reference) => {
	if (ours.kind === "code" && reference.kind === "code") {
		return `${ours.text}\n` === reference.text
			? "Prettier adds a final line break."
			: "Existing printed bytes differ; review the paired output snapshot.";
	}
	return `Webpack ${ours.kind}, Prettier ${reference.kind}; review the paired diagnostic.`;
};

describe("Prettier printer comparison", () => {
	it("requires the pinned upstream corpus", () => {
		expect(fs.existsSync(path.join(UPSTREAM, "package.json"))).toBe(true);
	});

	for (const language of /** @type {const} */ ([
		"javascript",
		"css",
		"html",
		"xml",
		"markdown"
	])) {
		describe(language, () => {
			const shared = path.join(ROOT, language, "_shared/prettier");
			const core = manifest(path.join(shared, "manifest.json"));
			const plugin =
				language === "xml"
					? manifest(
							path.join(
								ROOT,
								language,
								"_shared/prettier-xml-plugin/manifest.json"
							)
						)
					: undefined;
			const inputs = [
				...core.fixtures,
				...(plugin === undefined ? [] : plugin.fixtures)
			];
			const index =
				language === "javascript"
					? "index.js"
					: language === "markdown"
						? "index.md"
						: `index.${language}`;
			const file = path.join(shared, "format-differences.json");
			/** @type {Record<string, Difference>} */
			const differences = fs.existsSync(file)
				? JSON.parse(fs.readFileSync(file, "utf8"))
				: {};
			/** @type {Record<string, Difference>} */
			const recorded = {};
			const keys = new Set(
				inputs.map((input) => `${input.fixture}/${SETTINGS}`)
			);
			const state = { processed: 0, referenceValidated: false };

			beforeAll(() => {
				expect(prettier.version).toBe(core.version);
				expect(
					execFileSync("git", ["-C", UPSTREAM, "rev-parse", "HEAD"], {
						encoding: "utf8"
					}).trim()
				).toBe(core.commit);
				expect(keys.size).toBe(inputs.length);
				expect(inputs).toHaveLength(COUNTS[language]);
				if (!UPDATE) {
					for (const key of Object.keys(differences)) {
						expect(keys.has(key)).toBe(true);
					}
				}
				if (plugin !== undefined) {
					const installed = /** @type {{ version: string }} */ (
						JSON.parse(
							fs.readFileSync(
								require.resolve("@prettier/plugin-xml/package.json"),
								"utf8"
							)
						)
					);
					expect(installed.version).toBe(plugin.version);
				}
				state.referenceValidated = true;
			});

			if (
				UPDATE &&
				(currentPart()[1] !== 1 ||
					process.argv.some(
						(arg) =>
							arg.startsWith("-t") || /^--test-?name-?pattern(?:=|$)/i.test(arg)
					))
			) {
				throw new Error(
					"Record the complete Prettier baseline without parts or a name filter"
				);
			}

			afterAll(() => {
				if (!UPDATE) return;
				if (!state.referenceValidated || state.processed !== inputs.length) {
					throw new Error("Incomplete Prettier baseline; nothing written");
				}
				fs.writeFileSync(file, `${JSON.stringify(recorded, null, 2)}\n`);
			});

			for (const input of inputs) {
				const key = `${input.fixture}/${SETTINGS}`;
				(isInPart(`${language}/${key}`) ? it : it.skip)(
					input.path,
					async () => {
						const source = fixture(language, input.fixture);
						expect(
							createHash("sha256")
								.update(
									fs.readFileSync(
										path.join(ROOT, language, input.fixture, index)
									)
								)
								.digest("hex")
						).toBe(input.inputSha256);
						if (core.fixtures.includes(input)) {
							expect(
								createHash("sha256")
									.update(fs.readFileSync(path.join(UPSTREAM, input.path)))
									.digest("hex")
							).toBe(input.sha256);
						}
						const ours = printWebpack(language, source, input.path);
						const reference = await printPrettier(language, source, input.path);
						if (ours.kind === "failed" || reference.kind === "failed") {
							compare(key, source, ours, reference, undefined);
						}
						state.processed++;
						if (UPDATE) {
							if (!agree(ours, reference)) {
								recorded[key] = {
									sha256: digest(key, source, ours, reference),
									why:
										differences[key] === undefined
											? explanation(ours, reference)
											: differences[key].why
								};
							}
						} else {
							compare(key, source, ours, reference, differences[key]);
						}
						if (!agree(ours, reference)) {
							expect({
								webpack: `${ours.kind}\n${snapshotText(ours.text)}`,
								prettier: `${reference.kind}\n${snapshotText(reference.text)}`
							}).toMatchSnapshot();
						}
					}
				);
			}
		});
	}
});
