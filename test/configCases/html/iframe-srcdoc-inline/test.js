const fs = require("fs");
const path = require("path");
const { SourceProcessor, parser } = require("webpack").html.syntax;

/**
 * @param {string} name emitted file
 * @returns {string} its content
 */
const read = (name) =>
	fs.readFileSync(path.resolve(__dirname, name), "utf-8");

/**
 * @param {string} html a document
 * @returns {Record<string, string>[]} attributes of each `<iframe>` in document order
 */
const iframesOf = (html) => {
	/** @type {Record<string, string>[]} */
	const out = [];
	new SourceProcessor()
		.use({
			[parser.NodeType.Element]: (nodePath) => {
				if (nodePath.name() !== "iframe") return;
				/** @type {Record<string, string>} */
				const attributes = {};
				const count = nodePath.fieldCount(parser.Field.attributes);
				for (let i = 0; i < count; i++) {
					const attribute = nodePath.field(i, parser.Field.attributes);
					attributes[nodePath.name(attribute)] = nodePath.value(attribute);
				}
				out.push(attributes);
			}
		})
		.process(html, {});
	return out;
};

/**
 * @param {string} html a document
 * @param {string} tagName tag name
 * @returns {string[]} inner text of each matching element
 */
const textsOf = (html, tagName) => {
	/** @type {string[]} */
	const out = [];
	new SourceProcessor()
		.use({
			[parser.NodeType.Element]: (nodePath) => {
				if (nodePath.name() !== tagName) return;
				const start = nodePath.startOf(parser.Part.content);
				const end = nodePath.endOf(parser.Part.content);
				if (start !== -1 && end !== -1) {
					out.push(nodePath.source(start, end));
				}
			}
		})
		.process(html, {});
	return out;
};

it("should escape inlined script and style chunks inside <iframe srcdoc> in production", () => {
	const html = read("prod.html");
	expect(html).not.toContain("__WEBPACK_HTML_INLINE__");

	const frames = iframesOf(html);
	expect(frames).toHaveLength(3);
	for (const attributes of frames) {
		expect(Object.keys(attributes)).toEqual(["srcdoc"]);
	}

	const [direct, nestedOuter, noscriptFrame] = frames;

	const directScripts = textsOf(direct.srcdoc, "script");
	expect(directScripts).toHaveLength(1);
	expect(directScripts[0]).toContain("a-b");
	expect(directScripts[0]).toContain("x'y&lt;div&gt;");
	expect(directScripts[0]).toContain("<\\/script>");

	const directStyles = textsOf(direct.srcdoc, "style");
	expect(directStyles).toHaveLength(1);
	expect(directStyles[0]).toContain("a'b&amp;");
	expect(directStyles[0]).toContain("<\\/style>");

	const nestedFrames = iframesOf(nestedOuter.srcdoc);
	expect(nestedFrames).toHaveLength(1);
	expect(Object.keys(nestedFrames[0])).toEqual(["srcdoc"]);
	const innerScripts = textsOf(nestedFrames[0].srcdoc, "script");
	const innerStyles = textsOf(nestedFrames[0].srcdoc, "style");
	expect(innerScripts).toHaveLength(1);
	expect(innerScripts[0]).toContain("a-b");
	expect(innerScripts[0]).toContain("x'y&lt;div&gt;");
	expect(innerStyles).toHaveLength(1);
	expect(innerStyles[0]).toContain("a'b&amp;");

	const noscriptScripts = textsOf(noscriptFrame.srcdoc, "script");
	expect(noscriptScripts).toHaveLength(1);
	expect(noscriptScripts[0]).toContain("<\\/noscript>");
});

it("should escape inlined eval devtool scripts inside <iframe srcdoc> in development", () => {
	const html = read("dev.html");
	expect(html).not.toContain("__WEBPACK_HTML_INLINE__");

	const frames = iframesOf(html);
	expect(frames).toHaveLength(3);
	for (const attributes of frames) {
		expect(Object.keys(attributes)).toEqual(["srcdoc"]);
	}

	const scripts = textsOf(frames[0].srcdoc, "script");
	expect(scripts).toHaveLength(1);
	expect(scripts[0]).toContain("eval(");
	expect(scripts[0]).toContain("x'y&lt;div&gt;");
});

it("should strip nested inline sentinels when HTML is imported from JavaScript", () => {
	const wrapper = read("js-imports-html-wrapper.html");
	expect(wrapper).not.toContain("__WEBPACK_HTML_INLINE__");
	expect(wrapper).toContain("srcdoc");
});
