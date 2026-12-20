"use strict";

const {
	parseSnapshotFile,
	snapshotFileText,
	snapshotText
} = require("../helpers/fixture");

describe("fixture snapshot text", () => {
	it("keeps ordinary multiline code as written", () => {
		const code = 'a {\n\tcontent: "text";\n}\n';
		expect(snapshotText(code)).toBe(code);
	});

	it("keeps code quotes and line breaks when control characters need escaping", () => {
		const code = 'a {\n  content: "a\\\r\nb";\n  content: "a\\\fb";\n}\n';
		const text = snapshotText(code);
		expect(text.split("\n")).toEqual([
			"a {",
			String.raw`  content: "a\\\r`,
			'b";',
			String.raw`  content: "a\\\fb";`,
			"}",
			""
		]);
	});

	it("distinguishes escaped controls from literal escape sequences", () => {
		expect(snapshotText("\\r\u0000")).not.toBe(snapshotText("\r\u0000"));
	});

	it.each([
		Array.from(" ".repeat(32), (_value, unit) =>
			String.fromCharCode(unit)
		).join(""),
		"one\r\u0000\ud800",
		"\n\r\n\n",
		'"\\n\\r\\f"\n\r\f\u0000',
		"before\n\ud800\nafter\udc00",
		"\ud83d\ude00\n\u0000",
		"\u007f\n\t"
	])("preserves exact characters in %j", (code) => {
		const text = snapshotText(code);
		expect(
			text.replace(
				/\\(?:\\|b|f|r|u[\da-f]{4})/g,
				(escape) => /** @type {string} */ (JSON.parse(`"${escape}"`))
			)
		).toBe(code);
		expect(Buffer.from(text).toString("utf8")).toBe(text);
		expect(text).not.toMatch(/[\u0000-\u0008\u000B-\u001F\u007F]/);
		expect(snapshotText(text)).toBe(text);
	});

	it("round-trips escaped lines through Markdown fences", () => {
		const text = snapshotText("```\n\u0000\n\n");
		const entries = new Map([["prints: code", text]]);
		expect(parseSnapshotFile(snapshotFileText(entries), "snapshot.md")).toEqual(
			entries
		);
	});
});
