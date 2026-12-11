"use strict";

const {
	group,
	indent,
	line,
	softline,
	hardline,
	label,
	printDoc
} = require("../../lib/util/printDoc");

describe("document layout", () => {
	const call = group([
		"render(",
		indent([softline, "first", ",", line, "second"]),
		softline,
		")"
	]);

	it("keeps a group flat at the width boundary", () => {
		expect(printDoc(call, { printWidth: 21 })).toMatchSnapshot();
	});

	it("breaks and indents a group that does not fit", () => {
		expect(printDoc(call, { printWidth: 20, tabWidth: 4 })).toMatchSnapshot();
	});

	it("includes the continuation when choosing a group layout", () => {
		expect(printDoc([call, ";"], { printWidth: 21 })).toMatchSnapshot();
	});

	it("breaks nested groups independently", () => {
		expect(
			printDoc(
				group([
					"[",
					indent([softline, call, ",", line, "last"]),
					softline,
					"]"
				]),
				{ printWidth: 25 }
			)
		).toMatchSnapshot();
	});

	it("keeps hard lines and avoids trailing indentation", () => {
		expect(
			printDoc(
				group(["{", indent([hardline, "body", hardline]), "}", hardline])
			)
		).toMatchSnapshot();
	});

	it("preserves line breaks and spaces inside opaque text", () => {
		expect(
			printDoc([
				"{",
				indent([hardline, "`first\n raw\r\nlast`"]),
				hardline,
				"}"
			])
		).toMatchSnapshot();
	});

	it("records labels after indentation and line breaking", () => {
		/** @type {Map<number, number>} */
		const offsets = new Map();
		const text = printDoc(
			["{", indent([hardline, label(1, "body")]), hardline, "}"],
			{ onLabel: (id, offset) => offsets.set(id, offset) }
		);
		expect(text.slice(offsets.get(1))).toBe("body\n}");
	});

	it("renders deep documents without recursive traversal", () => {
		/** @type {import("../../lib/util/printDoc").Doc} */
		let document = "text";
		for (let i = 0; i < 20000; i++) document = group(indent(document));
		expect(printDoc(document)).toBe("text");
	});

	it("accounts for initial indentation when wrapping", () => {
		expect(
			printDoc(call, { printWidth: 23, initialIndent: 4 })
		).toMatchSnapshot();
	});

	it("agrees with Prettier's group layout across widths", () => {
		const { builders, printer } = require("prettier/doc");
		const reference = builders.group([
			"render(",
			builders.indent([
				builders.softline,
				"first",
				",",
				builders.line,
				"second"
			]),
			builders.softline,
			")"
		]);
		for (const printWidth of [10, 20, 21, 80]) {
			expect(printDoc(call, { printWidth })).toBe(
				printer.printDocToString(reference, { printWidth, tabWidth: 2 })
					.formatted
			);
		}
	});

	it("renders empty documents without adding indentation", () => {
		expect(printDoc(["", [], indent("")])).toBe("");
	});
});
