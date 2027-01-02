"use strict";

const {
	breakParent,
	fill,
	group,
	ifBreak,
	indent,
	join,
	line,
	lineSuffix,
	lineSuffixBoundary,
	softline,
	hardline,
	label,
	printDoc
} = require("../../lib/util/printDoc");

describe("document layout", () => {
	it("renders fixed nested documents and falls back to layout after text", () => {
		const prefix = ["first\r\n raw", [], [hardline, "last", hardline]];
		expect(printDoc(prefix, { printWidth: 1 })).toBe("first\r\n raw\nlast\n");
		expect(printDoc([prefix, indent([hardline, "body"])])).toBe(
			"first\r\n raw\nlast\n\n  body"
		);
	});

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

	it("preserves opaque string documents and their initial indentation", () => {
		const text = "first\n raw\r\nlast\u2028line\u2029end";
		expect(printDoc(text, { printWidth: 1 })).toBe(text);
		expect(printDoc(text, { initialIndent: 4 })).toBe(`    ${text}`);
		expect(printDoc("", { initialIndent: 4 })).toBe("");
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

	it("selects contents from a named containing or already printed group", () => {
		const id = Symbol("list");
		const document = [
			group(["[", indent([softline, "item", ifBreak(",")]), softline, "]"], {
				id
			}),
			ifBreak(" broken", " flat", { groupId: id })
		];
		expect(printDoc(document)).toBe("[item] flat");
		expect(printDoc(document, { printWidth: 5 })).toBe("[\n  item,\n] broken");
		expect(() =>
			printDoc(ifBreak("broken", "flat", { groupId: Symbol() }))
		).toThrow("Unknown document group");
	});

	it("keeps nested named group decisions independent", () => {
		const outer = Symbol("outer");
		const inner = Symbol("inner");
		const document = group(
			[
				group(["a", line, "b"], { id: inner }),
				line,
				"longer",
				ifBreak("!", "?", { groupId: inner }),
				ifBreak("!", "?", { groupId: outer })
			],
			{ id: outer }
		);
		expect(printDoc(document, { printWidth: 9 })).toBe("a b\nlonger?!");
		expect(printDoc(group(["a", ifBreak(hardline, " "), "b"]))).toBe("a b");
	});

	it("measures an unprinted named continuation in its proposed flat mode", () => {
		const id = Symbol("continuation");
		expect(
			printDoc(
				[
					group(["a", line, "b"]),
					group([ifBreak("LONG", "", { groupId: id }), "x"], { id })
				],
				{ printWidth: 4 }
			)
		).toBe("a bx");
	});

	it("joins and fills only the separators that need to break", () => {
		const document = fill(join(line, ["alpha", "beta", "gamma"]));
		expect(printDoc(document, { printWidth: 10 })).toBe("alpha beta\ngamma");
		expect(printDoc(document, { printWidth: 9 })).toBe("alpha\nbeta\ngamma");
		expect(printDoc(indent([hardline, document]), { printWidth: 12 })).toBe(
			"\n  alpha beta\n  gamma"
		);
		expect(printDoc(fill([]))).toBe("");
		expect(join(line, [])).toEqual([]);
		expect(
			printDoc([fill([["aaa", line, "bbb"], line, "x"]), "1234"], {
				printWidth: 7
			})
		).toBe("aaa bbb\nx1234");
		expect(() => fill(["a", " ", "b"])).toThrow("fill separator");
		expect(() => fill(["a", line])).toThrow("fill must end");
	});

	it("breaks the groups around a break and no others", () => {
		const list = [softline, "a", line, "b"];
		expect(printDoc(group([breakParent, group(list), line, "c"]))).toBe(
			"a b\nc"
		);
		expect(printDoc(["a", breakParent])).toBe("a");
		// A line break inside a string hides none after it.
		const raw = ["a\nb", line, "c", indent(ifBreak("", breakParent))];
		expect(printDoc(group(raw))).toBe("a\nb\nc");
		expect(printDoc(fill([group(raw), line, "d"]))).toBe("a\nb\nc\nd");
		expect(printDoc(group(fill(["a\nb", line, [breakParent, "c"]])))).toBe(
			"a\nb\nc"
		);
		// One in the contents a broken group leaves out breaks nothing.
		const id = Symbol("group");
		const other = ifBreak("", breakParent, { groupId: id });
		expect(
			printDoc([
				group(["x", hardline, "y"], { id }),
				group(["a\nb", line, "c", other])
			])
		).toBe("x\nya\nb c");
		expect(printDoc(group(["a\nb", line, "c", other], { id }))).toBe("a\nb\nc");
	});

	it("fills around separators that are more than a line", () => {
		const spaced = ifBreak(["_", softline], " ");
		const document = fill(["a", spaced, "b", ["!", indent(hardline)], "c"]);
		expect(printDoc(document)).toBe("a b!\n  c");
		expect(printDoc(document, { printWidth: 2 })).toBe("a_\nb!\n  c");
		expect(() => fill(["a", ["b", []], "c"])).toThrow("fill separator");
	});

	it("keeps fill layout stable after an already broken separator", () => {
		const child = group(["[", indent([softline, "x"]), softline, "]"]);
		/**
		 * @param {import("../../lib/util/printDoc").Doc} separator the first break
		 * @returns {import("../../lib/util/printDoc").Doc} the filled document
		 */
		const document = (separator) =>
			fill(["aa", separator, "bb", line, child, line, "y"]);
		expect(printDoc(document(softline), { printWidth: 3 })).toBe(
			printDoc(document(hardline), { printWidth: 3 })
		);
		expect(
			printDoc(fill(["unbreakable", line, child]), { printWidth: 3 })
		).toBe("unbreakable\n[x]");
	});

	it("flushes suffixes after punctuation, at boundaries and at end of output", () => {
		expect(printDoc(["value", lineSuffix(" // note"), ";", hardline])).toBe(
			"value; // note\n"
		);
		expect(
			printDoc(["{", lineSuffix(" // note"), lineSuffixBoundary, "}"])
		).toBe("{ // note\n}");
		expect(printDoc(["value;", lineSuffix(" // end")])).toBe("value; // end");
		expect(
			printDoc([
				"a",
				lineSuffix(" // first"),
				hardline,
				lineSuffix("// second"),
				hardline
			])
		).toBe("a // first\n// second\n");
	});

	it("does not break groups for empty suffixes", () => {
		for (const contents of [
			"",
			[],
			group(indent(["", []])),
			fill([]),
			fill([""]),
			lineSuffix("")
		]) {
			expect(
				printDoc(
					group(["a", lineSuffix(contents), lineSuffixBoundary, line, "b"])
				)
			).toBe("a b");
		}
		const id = Symbol("suffix");
		expect(
			printDoc([
				"a",
				lineSuffix(group("", { id })),
				lineSuffixBoundary,
				ifBreak("!", "?", { groupId: id })
			])
		).toBe("a\n?");
	});

	it("measures a group apart from what follows it in a group too wide", () => {
		const document = group([
			group(["one", softline, "2"]),
			softline,
			[group(["four", softline, "five"]), softline, "nine"]
		]);
		for (const [printWidth, lines] of /** @type {[number, string[]][]} */ ([
			[16, [["one2", "four", "five", "nine"].join("")]],
			[15, ["one2", ["four", "five"].join(""), "nine"]],
			[7, ["one2", "four", "five", "nine"]],
			[3, ["one", "2", "four", "five", "nine"]]
		])) {
			expect(printDoc(document, { printWidth }).split("\n")).toEqual(lines);
		}
	});

	it("breaks a deep nesting of groups from the outside in", () => {
		/** @type {import("../../lib/util/printDoc").Doc} */
		let document = "a";
		for (let i = 0; i < 6; i++) document = group([document, softline, ".b"]);
		expect(printDoc(document, { printWidth: 9 })).toBe("a.b.b.b.b\n.b\n.b");
	});

	it("agrees with Prettier on fills, conditional groups and suffix boundaries", () => {
		const { builders, printer } = require("prettier/doc");
		const ours = Symbol("ours");
		const theirs = Symbol("theirs");
		const document = [
			group(
				["<tag", indent([line, fill(join(line, ["one", "two", "three"]))])],
				{ id: ours }
			),
			ifBreak(softline, "", { groupId: ours }),
			">",
			lineSuffix(" // comment"),
			lineSuffixBoundary,
			"tail"
		];
		const reference = [
			builders.group(
				[
					"<tag",
					builders.indent([
						builders.line,
						builders.fill(builders.join(builders.line, ["one", "two", "three"]))
					])
				],
				{ id: theirs }
			),
			builders.ifBreak(builders.softline, "", { groupId: theirs }),
			">",
			builders.lineSuffix(" // comment"),
			builders.lineSuffixBoundary,
			"tail"
		];
		for (const printWidth of [5, 9, 10, 11, 19, 20, 80]) {
			expect(printDoc(document, { printWidth })).toBe(
				printer.printDocToString(reference, { printWidth, tabWidth: 2 })
					.formatted
			);
		}
	});
});
