"use strict";

const { execFileSync, spawnSync } = require("child_process");
const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");
const rimraf = require("rimraf");
const {
	importFixtures,
	main
} = require("../../../tooling/import-prettier-fixtures");

/** @typedef {import("../../../tooling/import-prettier-fixtures").ImportedFixture} ImportedFixture */
/** @typedef {import("../../../tooling/import-prettier-fixtures").Language} Language */
/**
 * @typedef {object} Manifest
 * @property {string} repository upstream repository
 * @property {string} commit upstream commit
 * @property {string} version upstream version
 * @property {ImportedFixture[]} fixtures copied inputs
 * @property {{ path: string, reason: string }[]} excluded excluded inputs
 */

const FIXTURES = path.resolve(__dirname, "../../fixtures");

/**
 * @param {string} root fixture root
 * @param {Language} language native language
 * @param {string=} source upstream name
 * @returns {Manifest} recorded provenance
 */
const manifest = (root, language, source = "prettier") =>
	/** @type {Manifest} */ (
		JSON.parse(
			fs.readFileSync(
				path.join(root, language, "_shared", source, "manifest.json"),
				"utf8"
			)
		)
	);

/**
 * @param {Language} language native language
 * @param {string} index index filename
 * @returns {Buffer} one imported source
 */
const input = (language, index) => {
	const first = manifest(FIXTURES, language).fixtures[0];
	return fs.readFileSync(path.join(FIXTURES, language, first.fixture, index));
};

describe("Prettier fixture importer", () => {
	const root = fs.mkdtempSync(
		path.join(os.tmpdir(), "webpack-prettier-import-")
	);
	const core = path.join(root, "core");
	const xml = path.join(root, "xml");
	const destination = path.join(root, "fixtures");
	const javascript = input("javascript", "index.js");
	const markdown = input("markdown", "index.md");
	const marked = manifest(FIXTURES, "javascript").fixtures.find(
		({ markers }) => markers.length !== 0
	);
	if (marked === undefined) throw new Error("expected a cursor fixture");
	const original = fs.readFileSync(
		path.join(FIXTURES, "javascript", marked.fixture, "original.js")
	);
	const range = manifest(FIXTURES, "javascript").fixtures.find(
		({ markers }) =>
			markers.includes("<<<PRETTIER_RANGE_START>>>") &&
			markers.includes("<<<PRETTIER_RANGE_END>>>")
	);
	if (range === undefined) throw new Error("expected a range fixture");
	const rangeOriginal = fs.readFileSync(
		path.join(FIXTURES, "javascript", range.fixture, "original.js")
	);
	const repeated = Buffer.concat([
		original,
		rangeOriginal,
		original,
		rangeOriginal
	]);
	const placeholderCases = [
		{
			name: "created-marker.js",
			chunk: "<<<PRETTIER_<|>RANGE_START>>>",
			expected: "<<<PRETTIER_RANGE_START>>>",
			markers: ["<|>"]
		},
		{
			name: "marker-order.js",
			chunk: "<<<<PRETTIER_RANGE_END>>>|>BEFORE<|>AFTER",
			expected: "BEFORE<|>AFTER",
			markers: ["<<<PRETTIER_RANGE_END>>>", "<|>"]
		}
	];

	/**
	 * @param {string} file temporary checkout path
	 * @param {string | Buffer} text file bytes
	 * @returns {void}
	 */
	const write = (file, text) => {
		fs.mkdirSync(path.dirname(file), { recursive: true });
		fs.writeFileSync(file, text);
	};
	/** @type {Record<Language, number>} */
	const counts = { javascript: 8, css: 2, html: 2, xml: 2, markdown: 2 };

	beforeAll(() => {
		for (const category of ["js", "css", "html", "markdown", "misc"]) {
			write(
				path.join(core, "tests/format", category, "case/format.test.js"),
				"throw new Error('must not execute');\n"
			);
		}
		for (const name of ["a-b.js", "a_b.js", "module.mjs", "common.cjs"]) {
			write(path.join(core, "tests/format/js/case", name), javascript);
		}
		write(path.join(core, "tests/format/js/case/marked.js"), repeated);
		for (const { name, chunk } of placeholderCases) {
			write(
				path.join(core, "tests/format/js/case", name),
				original.toString("utf8").replace("<|>", chunk)
			);
		}
		for (const name of [".hidden.js", "debug.log", "output.snap"]) {
			write(path.join(core, "tests/format/js/case", name), javascript);
		}
		write(path.join(core, "tests/format/js/orphan/unused.js"), javascript);
		write(
			path.join(core, "tests/format/js/case/__snapshots__/output.js"),
			javascript
		);
		write(
			path.join(core, "tests/format/js/case/directory.js/unused.js"),
			javascript
		);
		write(
			path.join(core, "tests/format/css/case/bom.css"),
			Buffer.concat([
				Buffer.from([0xef, 0xbb, 0xbf]),
				input("css", "index.css")
			])
		);
		write(
			path.join(core, "tests/format/html/case/input.html"),
			input("html", "index.html")
		);
		write(
			path.join(core, "tests/format/html/case/input.svg"),
			input("xml", "index.xml")
		);
		write(path.join(core, "tests/format/markdown/case/input.md"), markdown);
		for (const [extension, bytes] of [
			["wxs", javascript],
			["wxss", input("css", "index.css")],
			["xhtml", input("html", "index.html")],
			["md", markdown],
			["mdx", markdown],
			["flow", javascript]
		]) {
			write(
				path.join(core, "tests/format/misc/case", `input.${extension}`),
				bytes
			);
		}
		write(path.join(core, "tests/format/misc/case/mdx/format.test.js"), "");
		write(path.join(core, "tests/format/misc/case/mdx/input.md"), markdown);
		write(path.join(xml, "test/fixture.xml"), input("xml", "index.xml"));
		for (const checkout of [core, xml]) {
			write(
				path.join(checkout, "package.json"),
				JSON.stringify({ version: "1.0.0" })
			);
			write(
				path.join(checkout, "LICENSE"),
				fs.readFileSync(
					path.join(
						FIXTURES,
						"xml/_shared",
						checkout === core ? "prettier" : "prettier-xml-plugin",
						"LICENSE"
					)
				)
			);
		}
		execFileSync("git", ["init", "--quiet"], { cwd: root });
		execFileSync("git", ["add", "."], { cwd: root });
		execFileSync(
			"git",
			[
				"-c",
				"user.name=alexander-akait",
				"-c",
				"user.email=4567934+alexander-akait@users.noreply.github.com",
				"commit",
				"--quiet",
				"-m",
				"test inputs"
			],
			{ cwd: root }
		);
	});
	afterAll(() => rimraf.sync(root));

	it("selects physical inputs without evaluating configuration and preserves distinct paths", () => {
		expect(importFixtures(core, xml, destination)).toEqual(counts);
		const imported = manifest(destination, "javascript");
		expect(imported).toMatchObject({
			version: "1.0.0",
			repository: "https://github.com/prettier/prettier"
		});
		expect(imported.commit).toMatch(/^[a-f0-9]{40}$/);
		expect(new Set(imported.fixtures.map(({ fixture }) => fixture)).size).toBe(
			8
		);
		expect(imported.fixtures.map(({ path }) => path)).not.toEqual(
			expect.arrayContaining([expect.stringContaining("unused.js")])
		);
		expect(imported.excluded.map(({ path }) => path)).toEqual([
			"tests/format/misc/case/input.flow",
			"tests/format/misc/case/input.mdx",
			"tests/format/misc/case/mdx/input.md"
		]);
		expect(
			fs.readFileSync(
				path.join(destination, "xml/_shared/prettier-xml-plugin/LICENSE")
			)
		).toEqual(fs.readFileSync(path.join(xml, "LICENSE")));
	});

	it("removes only the first placeholder, retains original bytes and hashes both", () => {
		importFixtures(core, xml, destination);
		const entry = manifest(destination, "javascript").fixtures.find(
			({ path }) => path.endsWith("/marked.js")
		);
		if (entry === undefined) throw new Error("missing marked input");
		const directory = path.join(destination, "javascript", entry.fixture);
		const raw = repeated;
		const processed = Buffer.from(
			raw
				.toString("utf8")
				.replace("<|>", "")
				.replace("<<<PRETTIER_RANGE_START>>>", "")
				.replace("<<<PRETTIER_RANGE_END>>>", "")
		);
		expect(fs.readFileSync(path.join(directory, "original.js"))).toEqual(raw);
		expect(fs.readFileSync(path.join(directory, "index.js"))).toEqual(
			processed
		);
		expect(entry).toMatchObject({
			bytes: raw.length,
			markers: [
				"<|>",
				"<<<PRETTIER_RANGE_START>>>",
				"<<<PRETTIER_RANGE_END>>>"
			],
			sha256: crypto.createHash("sha256").update(raw).digest("hex"),
			inputSha256: crypto.createHash("sha256").update(processed).digest("hex")
		});
		const css = manifest(destination, "css").fixtures.find(({ path }) =>
			path.endsWith("/bom.css")
		);
		if (css === undefined) throw new Error("missing BOM input");
		expect(
			fs
				.readFileSync(path.join(destination, "css", css.fixture, "index.css"))
				.subarray(0, 3)
		).toEqual(Buffer.from([0xef, 0xbb, 0xbf]));
	});

	it.each(placeholderCases)(
		"uses original placeholder positions for $name",
		({ name, expected, markers }) => {
			importFixtures(core, xml, destination);
			const entry = manifest(destination, "javascript").fixtures.find(
				({ path }) => path.endsWith(`/${name}`)
			);
			if (entry === undefined) throw new Error(`missing ${name}`);
			expect(entry.markers).toEqual(markers);
			expect(
				fs.readFileSync(
					path.join(destination, "javascript", entry.fixture, "index.js"),
					"utf8"
				)
			).toBe(original.toString("utf8").replace("<|>", expected));
		}
	);

	it("adds filename parse goals and Markdown dialect runs", () => {
		importFixtures(core, xml, destination);
		for (const entry of manifest(destination, "javascript").fixtures) {
			if (!entry.path.endsWith(".cjs") && !entry.path.endsWith(".mjs")) {
				continue;
			}
			/** @type {import("../../helpers/fixture").ParseRun[]} */
			const parses = JSON.parse(
				fs.readFileSync(
					path.join(destination, "javascript", entry.fixture, "parse.json"),
					"utf8"
				)
			);
			expect(parses).toEqual([
				{
					entry: "parseProgram",
					options: {
						sourceType: entry.path.endsWith(".cjs") ? "commonjs" : "module"
					}
				}
			]);
		}
		const entry = manifest(destination, "markdown").fixtures[0];
		const directory = path.join(destination, "markdown", entry.fixture);
		/** @type {import("../../../lib/markdown/syntax-parser").MarkdownParseOptions} */
		const compare = JSON.parse(
			fs.readFileSync(path.join(directory, "compare.json"), "utf8")
		);
		/** @type {import("../../../lib/markdown/syntax-parser").MarkdownProcessOptions[]} */
		const options = JSON.parse(
			fs.readFileSync(path.join(directory, "options.json"), "utf8")
		);
		expect(compare).toEqual({ dialect: "gfm", frontmatter: true });
		expect(options).toHaveLength(2);
	});

	it("is idempotent, preserves regression files and detects missing or changed outputs without writing", () => {
		importFixtures(core, xml, destination);
		const entry = manifest(destination, "javascript").fixtures[0];
		const directory = path.join(destination, "javascript", entry.fixture);
		const file = path.join(directory, "index.js");
		const before = fs.statSync(file).mtimeMs;
		write(path.join(directory, "snapshot.md"), "keep snapshot\n");
		write(path.join(directory, "expected.json"), "[]\n");
		expect(importFixtures(core, xml, destination, true)).toEqual(counts);
		importFixtures(core, xml, destination);
		expect(fs.statSync(file).mtimeMs).toBe(before);
		expect(fs.readFileSync(path.join(directory, "snapshot.md"), "utf8")).toBe(
			"keep snapshot\n"
		);
		expect(fs.readFileSync(path.join(directory, "expected.json"), "utf8")).toBe(
			"[]\n"
		);
		write(file, "changed");
		fs.unlinkSync(path.join(destination, "markdown/_shared/prettier/LICENSE"));
		expect(() => importFixtures(core, xml, destination, true)).toThrow(
			"Prettier import differs:"
		);
		expect(fs.readFileSync(file, "utf8")).toBe("changed");
		expect(importFixtures(core, xml, destination)).toEqual(counts);
		expect(importFixtures(core, xml, destination, true)).toEqual(counts);
	});

	it("rejects invalid command arguments", () => {
		expect(() => main([])).toThrow("usage: yarn import:prettier-fixtures");
		const result = spawnSync(
			"node",
			[path.resolve(__dirname, "../../../tooling/import-prettier-fixtures.js")],
			{ encoding: "utf8" }
		);
		expect(result.status).toBe(1);
		expect(result.stderr).toContain("usage: yarn import:prettier-fixtures");
	});

	it("runs the import and read-only check commands", () => {
		const output = jest.spyOn(console, "log").mockImplementation(() => {});
		try {
			main([core, xml], destination);
			main(["--check", core, xml], destination);
			expect(output).toHaveBeenCalledTimes(2);
			expect(output).toHaveBeenLastCalledWith(counts);
		} finally {
			output.mockRestore();
		}
	});
});

it("keeps every imported input consistent with its provenance manifest", () => {
	/** @type {[Language, string, number][]} */
	const corpora = [
		["javascript", "index.js", 1215],
		["css", "index.css", 177],
		["html", "index.html", 170],
		["markdown", "index.md", 306],
		["xml", "index.xml", 1]
	];
	for (const [language, index, count] of corpora) {
		const upstream = manifest(FIXTURES, language);
		expect(upstream.commit).toBe("8a71c996df67a1d16d0471c5c0c94f70fb55fdc6");
		expect(upstream.fixtures).toHaveLength(count);
		for (const entry of upstream.fixtures) {
			const directory = path.join(FIXTURES, language, entry.fixture);
			const bytes = fs.readFileSync(path.join(directory, index));
			const raw =
				entry.markers.length === 0
					? bytes
					: fs.readFileSync(
							path.join(directory, `original${path.extname(entry.path)}`)
						);
			expect(raw.length).toBe(entry.bytes);
			expect(crypto.createHash("sha256").update(raw).digest("hex")).toBe(
				entry.sha256
			);
			expect(crypto.createHash("sha256").update(bytes).digest("hex")).toBe(
				entry.inputSha256
			);
			let text = raw.toString("utf8");
			for (const marker of entry.markers) text = text.replace(marker, "");
			expect(bytes.toString("utf8")).toBe(text);
		}
	}
	const plugin = manifest(FIXTURES, "xml", "prettier-xml-plugin");
	expect(plugin.commit).toBe("a09a1f430c2b12efe06343d66b4ace0a37ac0a47");
	expect(plugin.fixtures).toHaveLength(1);
	const entry = plugin.fixtures[0];
	expect(
		crypto
			.createHash("sha256")
			.update(
				fs.readFileSync(path.join(FIXTURES, "xml", entry.fixture, "index.xml"))
			)
			.digest("hex")
	).toBe(entry.sha256);
});
