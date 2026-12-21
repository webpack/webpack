const fs = require("fs");
const path = require("path");
const { SourceProcessor, parser } = require("webpack").html.syntax;

/**
 * @param {string} html a document
 * @returns {{ name: string, attributes: Record<string, string> }[]} its elements, attribute values decoded
 */
const elements = (html) => {
	/** @type {{ name: string, attributes: Record<string, string> }[]} */
	const out = [];
	new SourceProcessor()
		.use({
			[parser.NodeType.Element]: (nodePath) => {
				/** @type {Record<string, string>} */
				const attributes = {};
				const count = nodePath.fieldCount(parser.Field.attributes);
				for (let i = 0; i < count; i++) {
					const attribute = nodePath.field(i, parser.Field.attributes);
					attributes[nodePath.name(attribute)] = nodePath.value(attribute);
				}
				out.push({ name: nodePath.name(), attributes });
			}
		})
		.process(html, {});
	return out;
};

/**
 * @param {string} html a document
 * @returns {Record<string, string>} the `srcdoc` of each of its frames by `id`, which carry no other attribute
 */
const frames = (html) => {
	/** @type {Record<string, string>} */
	const out = {};
	for (const { name, attributes } of elements(html)) {
		if (name !== "iframe") continue;
		expect(Object.keys(attributes).sort()).toEqual(
			attributes.id === undefined ? ["srcdoc"] : ["id", "srcdoc"]
		);
		out[attributes.id || "inner"] = attributes.srcdoc;
	}
	return out;
};

/**
 * @param {string} srcdoc a frame's document
 */
const expectInlined = (srcdoc) => {
	const inner = elements(srcdoc);
	expect(inner.filter((element) => element.name === "script")).toEqual([
		{ name: "script", attributes: {} }
	]);
	expect(inner.some((element) => element.name === "style")).toBe(true);
	// a minifier may drop spaces and requote the value
	expect(srcdoc).toMatch(/"a-b":\s?["`]x'y["`]\s?\}/);
	expect(srcdoc).toMatch(/content:\s?"a'b";\s*color:\s?red;?\s*\}/);
	expect(srcdoc).toMatch(/<\/style>$/);
};

// each build's files start with its mode, as does this file
const mode = path.basename(__filename).replace("-test.js", "");
/**
 * @param {string} name the file's name after the mode
 * @returns {string} the file's content
 */
const read = (name) =>
	fs.readFileSync(path.resolve(__dirname, `${mode}-${name}`), "utf-8");

const html = read("page.html");

it("should escape a chunk inlined into an `<iframe srcdoc>` for its attribute", () => {
	expect(html).not.toContain("__WEBPACK_HTML_INLINE__");
	const { double, single, nested } = frames(html);
	expectInlined(double);
	expectInlined(single);
	expectInlined(frames(nested).inner);
});

it("should keep a `<noscript>` around an `<iframe srcdoc>` open", () => {
	// Read as markup, as with scripting off, the `<noscript>` holds the frame.
	const noscript = html.slice(
		html.indexOf("<noscript>"),
		html.indexOf("</noscript>") + "</noscript>".length
	);
	expect(noscript).not.toMatch(/<\/noscript>[\s\S]*<\/noscript>/);
	expect(noscript.match(/<\/noscript/gi)).toHaveLength(1);
	expectInlined(frames(noscript).noscript);
});

it("should drop a nested inline sentinel from a page imported into JavaScript", () => {
	// the JavaScript entry is a page too, its chunk inlined
	const main = read("main.html");
	expect(main).toContain("srcdoc");
	expect(main).not.toContain("__WEBPACK_HTML_INLINE__");
});
