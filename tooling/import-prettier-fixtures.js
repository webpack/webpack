/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author OpenAI
*/

"use strict";

const { execFileSync } = require("child_process");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

/** @typedef {"javascript" | "css" | "html" | "xml" | "markdown"} Language */
/**
 * @typedef {object} ImportedFixture
 * @property {string} path upstream path
 * @property {string} fixture destination directory, relative to the language
 * @property {number} bytes original byte count
 * @property {string} sha256 original digest
 * @property {string} inputSha256 parser input digest
 * @property {string[]} markers placeholders removed, once each
 */

/** @type {Record<string, Language>} */
const EXTENSIONS = {
	".js": "javascript",
	".cjs": "javascript",
	".mjs": "javascript",
	".wxs": "javascript",
	".css": "css",
	".wxss": "css",
	".html": "html",
	".xhtml": "html",
	".svg": "xml",
	".md": "markdown"
};
/** @type {Record<Language, string>} */
const INDEX = {
	javascript: "index.js",
	css: "index.css",
	html: "index.html",
	xml: "index.xml",
	markdown: "index.md"
};
const MARKERS = [
	"<|>",
	"<<<PRETTIER_RANGE_START>>>",
	"<<<PRETTIER_RANGE_END>>>"
];

/**
 * @param {string | Buffer} value bytes to hash
 * @returns {string} SHA-256 digest
 */
const digest = (value) =>
	crypto.createHash("sha256").update(value).digest("hex");

/**
 * Match Prettier's getFiles: direct regular files beside format.test.js.
 * Never evaluate its test configuration or load fixture JavaScript.
 * @param {string} root checkout root
 * @param {string} relative directory relative to the root, with POSIX separators
 * @returns {string[]} physical input paths, sorted
 */
const inputs = (root, relative) => {
	const entries = fs.readdirSync(path.join(root, relative), {
		withFileTypes: true
	});
	const tested = entries.some((entry) => entry.name === "format.test.js");
	/** @type {string[]} */
	const files = [];
	for (const entry of entries) {
		const file = path.posix.join(relative, entry.name);
		if (entry.isDirectory()) {
			files.push(...inputs(root, file));
		} else if (
			tested &&
			entry.isFile() &&
			!entry.name.startsWith(".") &&
			entry.name !== "format.test.js" &&
			entry.name !== "debug.log" &&
			path.extname(entry.name) !== ".snap"
		) {
			files.push(file);
		}
	}
	return files.sort();
};

/**
 * Copy native language inputs, retaining upstream paths even for equal bytes.
 * Existing snapshots and manually maintained regression metadata are untouched.
 * @param {string} core Prettier checkout
 * @param {string} xml official XML plugin checkout
 * @param {string=} destination fixture root
 * @param {boolean=} check compare without writing
 * @returns {Record<Language, number>} imported counts
 */
const importFixtures = (
	core,
	xml,
	destination = path.join(__dirname, "../test/fixtures"),
	check = false
) => {
	/** @type {Record<Language, number>} */
	const counts = { javascript: 0, css: 0, html: 0, xml: 0, markdown: 0 };
	/** @type {string[]} */
	const different = [];
	/**
	 * @param {string} file destination file
	 * @param {string | Buffer} contents expected bytes
	 * @returns {void}
	 */
	const write = (file, contents) => {
		const bytes = Buffer.isBuffer(contents) ? contents : Buffer.from(contents);
		if (fs.existsSync(file) && fs.readFileSync(file).equals(bytes)) return;
		if (check) {
			different.push(path.relative(destination, file));
		} else {
			fs.mkdirSync(path.dirname(file), { recursive: true });
			fs.writeFileSync(file, bytes);
		}
	};
	/** @type {string[]} */
	const coreFiles = [];
	for (const category of ["js", "css", "html", "markdown", "misc"]) {
		coreFiles.push(...inputs(core, `tests/format/${category}`));
	}
	for (const source of [
		{
			root: core,
			name: "prettier",
			repository: "https://github.com/prettier/prettier",
			files: coreFiles
		},
		{
			root: xml,
			name: "prettier-xml-plugin",
			repository: "https://github.com/prettier/plugin-xml",
			files: ["test/fixture.xml"]
		}
	]) {
		const commit = execFileSync(
			"git",
			["-C", source.root, "rev-parse", "HEAD"],
			{
				encoding: "utf8"
			}
		).trim();
		/** @type {{ version: string }} */
		const { version } = JSON.parse(
			fs.readFileSync(path.join(source.root, "package.json"), "utf8")
		);
		/** @type {Map<Language, ImportedFixture[]>} */
		const languages = new Map();
		/** @type {{ path: string, reason: string }[]} */
		const excluded = [];
		for (const file of source.files.sort()) {
			const extension = path.extname(file);
			const language =
				source.name === "prettier-xml-plugin" ? "xml" : EXTENSIONS[extension];
			if (language === undefined || file.includes("/mdx/")) {
				excluded.push({
					path: file,
					reason: "dialect outside the native language corpus"
				});
				continue;
			}
			const raw = fs.readFileSync(path.join(source.root, file));
			const original = raw.toString("utf8");
			const markers = MARKERS.filter((marker) =>
				original.includes(marker)
			).sort((left, right) => original.indexOf(left) - original.indexOf(right));
			let text = original;
			for (const marker of markers) {
				text = text.replace(marker, "");
			}
			const input = markers.length === 0 ? raw : Buffer.from(text);
			const stem = file
				.replace(/[^a-z0-9]+/gi, "-")
				.toLowerCase()
				.slice(0, 72);
			const name = `${source.name}-${stem}-${digest(file).slice(0, 12)}`;
			const directory = path.join(destination, language, name);
			write(path.join(directory, INDEX[language]), input);
			if (markers.length !== 0) {
				write(path.join(directory, `original${extension}`), raw);
			}
			if (language === "markdown") {
				write(
					path.join(directory, "compare.json"),
					`${JSON.stringify({ dialect: "gfm", frontmatter: true }, null, 2)}\n`
				);
				write(
					path.join(directory, "options.json"),
					`${JSON.stringify(
						["beautify", "minify"].map((mode) => ({
							mode,
							dialect: "gfm",
							frontmatter: true
						})),
						null,
						2
					)}\n`
				);
			}
			if (extension === ".cjs" || extension === ".mjs") {
				write(
					path.join(directory, "parse.json"),
					`${JSON.stringify([{ entry: "parseProgram", options: { sourceType: extension === ".cjs" ? "commonjs" : "module" } }], null, 2)}\n`
				);
			}
			let fixtures = languages.get(language);
			if (fixtures === undefined) {
				fixtures = [];
				languages.set(language, fixtures);
			}
			fixtures.push({
				path: file,
				fixture: name,
				bytes: raw.length,
				sha256: digest(raw),
				inputSha256: digest(input),
				markers
			});
			counts[language]++;
		}
		for (const [language, fixtures] of languages) {
			const shared = path.join(destination, language, "_shared", source.name);
			write(
				path.join(shared, "LICENSE"),
				fs.readFileSync(path.join(source.root, "LICENSE"))
			);
			write(
				path.join(shared, "manifest.json"),
				`${JSON.stringify({ repository: source.repository, version, commit, fixtures, excluded }, null, 2)}\n`
			);
			write(
				path.join(shared, "README.md"),
				`Inputs from ${source.repository}, version ${version}, commit ${commit}.\n\nThe upstream MIT license is in \`LICENSE\`; embedded notices remain in each input.\n\`manifest.json\` records original paths, byte counts, SHA-256 digests and removed placeholders.\nImported by \`tooling/import-prettier-fixtures.js\`. See [the import policy](../../../../../docs/prettier-fixtures.md).\n`
			);
		}
	}
	if (different.length !== 0) {
		throw new Error(`Prettier import differs:\n${different.join("\n")}`);
	}
	return counts;
};

/**
 * @param {string[]} args command arguments
 * @param {string=} destination fixture root
 * @returns {void}
 */
const main = (args, destination) => {
	const check = args[0] === "--check";
	const paths = check ? args.slice(1) : args;
	if (paths.length !== 2) {
		throw new Error(
			"usage: yarn import:prettier-fixtures [--check] <prettier checkout> <plugin-xml checkout>"
		);
	}
	console.log(importFixtures(paths[0], paths[1], destination, check));
};

if (require.main === module) main(process.argv.slice(2));

module.exports = { importFixtures, main };
