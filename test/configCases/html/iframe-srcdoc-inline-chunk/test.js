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
 * @returns {string[]} the `srcdoc` of each of its frames, which carry no other attribute
 */
const frames = (html) =>
	elements(html)
		.filter((element) => element.name === "iframe")
		.map(({ attributes }) => {
			const { id, srcdoc, ...rest } = attributes;
			expect(Object.keys(rest)).toEqual([]);
			return srcdoc;
		});

/**
 * @param {string} srcdoc a frame's document
 */
const expectInlined = (srcdoc) => {
	const inner = elements(srcdoc);
	expect(inner.filter((element) => element.name === "script")).toEqual([
		{ name: "script", attributes: {} }
	]);
	expect(inner.some((element) => element.name === "style")).toBe(true);
	expect(srcdoc).toContain(`"a-b": "x'y"`);
	expect(srcdoc).toMatch(/content: "a'b";\s*color: red;\s*\}/);
	expect(srcdoc).toMatch(/<\/style>$/);
};

it("should escape a chunk inlined into an `<iframe srcdoc>` for its attribute", () => {
	const html = fs.readFileSync(path.resolve(__dirname, "page.html"), "utf-8");
	expect(html).not.toContain("__WEBPACK_HTML_INLINE__");
	const [double, single, nested] = frames(html);
	expectInlined(double);
	expectInlined(single);
	const [inner] = frames(nested);
	expectInlined(inner);
});
