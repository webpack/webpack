"use strict";

const { fixture } = require("../../helpers/fixture");
const {
	loadMarkdownReference,
	normalizeHtml
} = require("../../helpers/markdownReference");

const testReference =
	Number(process.versions.node.split(".")[0]) >= 22 &&
	process.versions.bun === undefined &&
	process.versions.deno === undefined
		? describe
		: describe.skip;

testReference("Markdown reference HTML normalization", () => {
	/** @type {typeof import("parse5").parseFragment} */
	let parseFragment = () => {
		throw new Error("HTML reference was not loaded");
	};
	/** @type {Awaited<ReturnType<typeof loadMarkdownReference>>["canonicalHtml"]} */
	let canonicalHtml = () => {
		throw new Error("HTML reference was not loaded");
	};
	beforeAll(async () => {
		canonicalHtml = (await loadMarkdownReference()).canonicalHtml;
		parseFragment = require("parse5").parseFragment;
	});

	/**
	 * @param {string} name the normalization fixture suffix
	 * @returns {string} its raw HTML input
	 */
	const source = (name) =>
		fixture("markdown", `_shared/reference-html-normalization-${name}`);

	/**
	 * @param {string} html a raw HTML fragment
	 * @param {"style" | "textarea" | "#comment"} kind its first node
	 * @returns {string} the parsed content, including significant EOF whitespace
	 */
	const content = (html, kind) => {
		const node = parseFragment(html).childNodes[0];
		if (kind === "#comment") {
			if (node === undefined || !("data" in node)) {
				throw new Error("Missing HTML comment");
			}
			return node.data;
		}
		if (node === undefined || !("tagName" in node) || node.tagName !== kind) {
			throw new Error(`Missing ${kind} element`);
		}
		return node.childNodes
			.map((child) => {
				if (!("value" in child)) throw new Error("Expected HTML text");
				return child.value;
			})
			.join("");
	};

	it("ignores a final formatting newline outside a closed element", () => {
		const input = source("closed");
		const withoutNewline = source("closed-no-newline");
		expect(normalizeHtml(input)).toBe(withoutNewline);
		expect(canonicalHtml(input)).toBe(canonicalHtml(withoutNewline));
	});

	it("keeps newline-free HTML unchanged", () => {
		const input = source("closed-no-newline");
		expect(normalizeHtml(input)).toBe(input);
		expect(canonicalHtml(input)).toBe(input);
	});

	/** @type {[string, "style" | "textarea" | "#comment", string][]} */
	const cases = [
		["style", "style", "\nx\n"],
		["textarea", "textarea", "x\n"],
		["comment", "#comment", "x\n"]
	];
	it.each(cases)(
		"preserves the final %s content newline",
		(name, kind, value) => {
			const input = source(name);
			const withoutNewline = source(`${name}-no-newline`);
			expect(content(input, kind)).toBe(value);
			expect(content(withoutNewline, kind)).toBe(value.slice(0, -1));
			expect(normalizeHtml(input)).toBe(input);
			expect(content(normalizeHtml(input), kind)).toBe(value);
			expect(content(canonicalHtml(input), kind)).toBe(value);
			expect(canonicalHtml(input)).not.toBe(canonicalHtml(withoutNewline));
		}
	);

	it("normalizes CRLF without removing an unclosed element's content", () => {
		const input = source("style-crlf");
		expect(content(input, "style")).toBe("\nx\n");
		expect(normalizeHtml(input)).toBe(source("style"));
		expect(content(canonicalHtml(input), "style")).toBe("\nx\n");
		expect(normalizeHtml(source("closed-crlf"))).toBe(
			source("closed-no-newline")
		);
	});

	it("preserves text fostered outside an unclosed table", () => {
		const input = source("fostered");
		const first = parseFragment(input).childNodes[0];
		if (first === undefined || !("value" in first)) {
			throw new Error("Missing fostered HTML text");
		}
		expect(first.value).toBe("x\n");
		expect(normalizeHtml(input)).toBe(input);
		expect(canonicalHtml(input)).not.toBe(
			canonicalHtml(source("fostered-no-newline"))
		);
	});
});
