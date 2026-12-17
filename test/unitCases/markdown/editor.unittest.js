"use strict";

const { fixture } = require("../../helpers/fixture");
const { markdown } = require("webpack");
const { SourceProcessor } = require("webpack");
const markdownLanguage = markdown.language;
const { parser } = markdown.syntax;
const { A, Field, NodeType, parseMarkdown } = parser;

/**
 * Read the surviving literal text and code values through the public parser.
 * @param {string} source edited Markdown
 * @returns {{ text: string, code: string[] }} its inline values
 */
const inlineValues = (source) => {
	const root = parseMarkdown(source);
	const paragraph = A.child(0, root);
	let text = "";
	/** @type {string[]} */
	const code = [];
	for (let i = 0; i < A.childCount(paragraph); i++) {
		const child = A.child(i, paragraph);
		if (A.type(child) === NodeType.Text) text += String(A.value(child));
		else if (A.type(child) === NodeType.InlineCode)
			code.push(String(A.value(child)));
		else throw new Error("Unexpected edited inline node");
	}
	return { text, code };
};

/**
 * Read literal label text split at escaped punctuation.
 * @param {number} node the label's parent
 * @returns {string} its joined text
 */
const textChildrenValue = (node) => {
	let value = "";
	for (let i = 0; i < A.childCount(node); i++) {
		const child = A.child(i, node);
		if (A.type(child) !== NodeType.Text)
			throw new Error("Expected literal text");
		value += String(A.value(child));
	}
	return value;
};

describe("Markdown syntax editor", () => {
	for (const mode of /** @type {const} */ (["beautify", "minify"])) {
		it.each(["formatted", "literal"])(
			`keeps autolink label structure for %s edits in ${mode}`,
			(edit) => {
				const source = fixture(
					"markdown",
					"review-autolink-label-collision"
				).trimEnd();
				const body = fixture(
					"markdown",
					"review-autolink-label-collision-body"
				).trimEnd();
				const { code } = new SourceProcessor(markdownLanguage)
					.use({
						[NodeType.Link]: (path) => {
							path.setText(parser.Part.url, "/next");
						},
						[NodeType.Text]: (path) => {
							if (
								edit === "formatted" &&
								path.within(NodeType.Link) &&
								path.value() === body
							)
								path.replaceWith(body);
						}
					})
					.processSync(source, { mode });
				const expected = edit === "formatted" ? "formatted" : "literal";
				expect(code).toBe(
					fixture(
						"markdown",
						`review-autolink-label-collision-${expected}-expected`
					).trimEnd()
				);
				const link = A.child(0, A.child(0, parseMarkdown(code)));
				expect(A.type(link)).toBe(NodeType.Link);
				expect(A.textOf(parser.Part.url, link)).toBe("/next");
				if (edit === "formatted") {
					expect(
						A.children(link).some((node) => A.type(node) === NodeType.Emphasis)
					).toBe(true);
				} else {
					expect(textChildrenValue(link)).toBe(body);
				}
			}
		);
	}

	for (const mode of /** @type {const} */ (["beautify", "minify"])) {
		it(`keeps literal autolink labels after destination edits in ${mode}`, () => {
			const source = fixture(
				"markdown",
				"review-gfm-autolink-label-entity-tail"
			)
				.split("\n\n")[2]
				.trimEnd();
			const { code } = new SourceProcessor(markdownLanguage)
				.use({
					[NodeType.Link]: (path) => path.setText(parser.Part.url, "/next")
				})
				.processSync(source, { mode, dialect: "gfm" });
			expect(code).toBe(
				fixture(
					"markdown",
					"review-autolink-edited-destination-expected"
				).trimEnd()
			);
			const link = A.child(
				0,
				A.child(0, parseMarkdown(code, 0, { dialect: "gfm" }))
			);
			expect(A.type(link)).toBe(NodeType.Link);
			expect(A.textOf(parser.Part.url, link)).toBe("/next");
			expect(textChildrenValue(link)).toBe(source);
		});
		it.each(["value", "fragment"])(
			`keeps an edited autolink body %s in ${mode}`,
			(edit) => {
				const source = fixture(
					"markdown",
					"review-gfm-autolink-label-entity-tail"
				)
					.split("\n\n")[2]
					.trimEnd();
				const body = fixture("markdown", "spec-mixed-delimiters").split(
					"\n\n"
				)[0];
				const { code } = new SourceProcessor(markdownLanguage)
					.use({
						[NodeType.Text]: (path) => {
							if (path.within(NodeType.Link) && path.value() === source) {
								if (edit === "value") path.setValue(body);
								else path.replaceWith(body);
							}
						}
					})
					.processSync(source, { mode, dialect: "gfm" });
				expect(code).toBe(
					fixture(
						"markdown",
						`review-autolink-edited-${edit}-expected`
					).trimEnd()
				);
				const link = A.child(
					0,
					A.child(0, parseMarkdown(code, 0, { dialect: "gfm" }))
				);
				expect(A.type(link)).toBe(NodeType.Link);
				expect(A.textOf(parser.Part.url, link)).toBe(source);
				const child = A.child(0, link);
				expect(A.type(child)).toBe(
					edit === "value" ? NodeType.Text : NodeType.Emphasis
				);
				if (edit === "value") expect(textChildrenValue(link)).toBe(body);
			}
		);
	}

	for (const mode of /** @type {const} */ (["beautify", "minify", "copy"])) {
		it.each([
			"review-joined-literal-backticks",
			"review-joined-literal-backticks-chain"
		])(`keeps literal runs joined by removal in %s, ${mode}`, (name) => {
			const source = fixture("markdown", name);
			const expected = fixture("markdown", `${name}-expected`);
			const processor = new SourceProcessor(markdownLanguage).use({
				[NodeType.Emphasis]: (path) => {
					if (mode === "copy") path.replaceText("");
					else path.remove();
				}
			});
			const { code } =
				mode === "copy"
					? processor.processSync(source, { mode: "copy" })
					: processor.processSync(source, { mode });
			expect(inlineValues(code)).toEqual(inlineValues(expected));
			if (mode === "copy") expect(code).toBe(expected);
		});
	}

	it.each([false, true])(
		"keeps code fences separate from edited literal backticks, reverse %s",
		(reverse) => {
			const parts = [
				fixture("markdown", "spec-literal-backtick"),
				fixture("markdown", "spec-code-fence-fragment")
			];
			if (reverse) parts.reverse();
			const { code } = new SourceProcessor(markdownLanguage)
				.use({
					[NodeType.Text]: (path) => {
						if (path.value() === "old") path.replaceWith(parts);
					}
				})
				.processSync(fixture("markdown", "editor-old"), { mode: "beautify" });
			const root = parseMarkdown(code);
			const paragraph = A.child(0, root);
			expect(A.childCount(paragraph)).toBe(2);
			const first = A.child(0, paragraph);
			const second = A.child(1, paragraph);
			expect([A.type(first), A.type(second)]).toEqual(
				reverse
					? [NodeType.InlineCode, NodeType.Text]
					: [NodeType.Text, NodeType.InlineCode]
			);
			expect([A.value(first), A.value(second)]).toEqual(
				reverse ? ["bar", "`"] : ["`", "bar"]
			);
		}
	);

	it("parses mixed emphasis widths in replacement fragments", () => {
		/** @type {number[]} */
		const seen = [];
		new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Text]: (path) => {
					if (path.value() === "old") {
						path.replaceWith(
							fixture("markdown", "spec-mixed-delimiters").split("\n\n")[0]
						);
					}
				},
				[NodeType.Emphasis]: () => seen.push(NodeType.Emphasis),
				[NodeType.Strong]: () => seen.push(NodeType.Strong)
			})
			.processSync(fixture("markdown", "editor-old"), { mode: "beautify" });
		expect(seen).toEqual([NodeType.Emphasis, NodeType.Strong]);
	});

	it("rejects an outer link around a link in replacement fragments", () => {
		/** @type {string[]} */
		const seen = [];
		new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Text]: (path) => {
					if (path.value() === "old") {
						path.replaceWith(
							fixture("markdown", "spec-nested-links").split("\n\n")[0]
						);
					}
				},
				[NodeType.Link]: (path) => seen.push(path.textOf(parser.Part.url) || "")
			})
			.processSync(fixture("markdown", "editor-old"), { mode: "beautify" });
		expect(seen).toEqual(["c"]);
	});

	/** @type {[number, string[]][]} */
	const scopeReplacements = [
		[6, ["~~*a~~", "*c*"]],
		[7, ["*b~~ c*"]],
		[8, ["_b~~ c_d_"]]
	];
	it.each(scopeReplacements)(
		"keeps GFM emphasis scope in replacement fragment %s",
		(index, expected) => {
			/** @type {string[]} */
			const seen = [];
			new SourceProcessor(markdownLanguage)
				.use({
					[NodeType.Text]: (path) => {
						if (path.value() === "old") {
							path.replaceWith(
								fixture("markdown", "spec-gfm-delete-emphasis-scope")
									.trimEnd()
									.split("\n\n")[index]
							);
						}
					},
					[NodeType.Delete]: (path) => seen.push(path.source()),
					[NodeType.Emphasis]: (path) => seen.push(path.source())
				})
				.processSync(fixture("markdown", "editor-old"), {
					mode: "beautify",
					dialect: "gfm"
				});
			expect(seen).toEqual(expected);
		}
	);

	it("replaces inline nodes and visits the replacement", () => {
		/** @type {(string | number)[]} */
		const seen = [];
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Text]: (path) => {
					seen.push(path.value());
					if (path.value() === "old") path.replaceWith("**new**");
				}
			})
			.processSync(fixture("markdown", "editor-old").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("**new**");
		expect(seen).toEqual(["old", "new"]);
	});

	it("removes blocks and inserts siblings and children", () => {
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Heading]: (path) => path.remove(),
				[NodeType.Paragraph]: (path) => {
					if (path.source().trim() === "body") {
						path.insert("before", "# before");
						path.insert("after", "after");
						path.insert(Field.children, " **end**");
					}
				}
			})
			.processSync(fixture("markdown", "editor-remove-heading").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("body **end**\n\nafter");
	});

	it("sets decoded values without turning text into markup", () => {
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Text]: (path) => path.setValue("*literal* &amp;")
			})
			.processSync(fixture("markdown", "editor-old").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("\\*literal\\* &amp;amp;");
	});

	it("rejects editing outside a processor", () => {
		const root = parseMarkdown(fixture("markdown", "editor-old").trimEnd());
		expect(() => A.remove(A.child(0, root))).toThrow(/SourceProcessor/);
	});
});

describe("Markdown editor traversal and ownership", () => {
	it("edits in exit visitors and walks added descendants", () => {
		/** @type {[string | number, number, boolean][]} */
		const seen = [];
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Paragraph]: {
					exit: (path) => {
						if (path.source() === "first")
							path.insert(Field.children, " **tail**");
					}
				},
				[NodeType.Text]: (path) =>
					seen.push([
						path.value(),
						path.type(/** @type {number} */ (path.parent)),
						path.within(NodeType.Root)
					])
			})
			.processSync(fixture("markdown", "editor-first").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("first **tail**");
		expect(seen).toEqual([
			["first", NodeType.Paragraph, true],
			[" ", NodeType.Paragraph, true],
			["tail", NodeType.Strong, true]
		]);
	});

	it("edits during walk only and honors skipChildren while printing", () => {
		/** @type {(string | number)[]} */
		const seen = [];
		const processor = new SourceProcessor(markdownLanguage).use({
			[NodeType.Paragraph]: (path) => {
				path.insert(Field.children, " **tail**");
				path.skipChildren();
			},
			[NodeType.Text]: (path) => seen.push(path.value())
		});
		expect(
			processor.processSync(fixture("markdown", "editor-first").trimEnd(), {
				mode: "beautify"
			}).code
		).toBe("first **tail**");
		expect(seen).toEqual([]);
		expect(
			processor.processSync(fixture("markdown", "editor-first").trimEnd())
		).toBeUndefined();
		expect(seen).toEqual([]);
	});

	it("moves existing nodes without visiting them twice", () => {
		/** @type {(string | number)[]} */
		const seen = [];
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Root]: (path) => path.insert(Field.children, path.child(0)),
				[NodeType.Text]: (path) => seen.push(path.value())
			})
			.processSync(fixture("markdown", "editor-move-blocks").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("second\n\nfirst");
		expect(seen).toEqual(["second", "first"]);
	});

	it("keeps GFM options for fragments when replaying a kept tree", () => {
		const tree = new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "editor-body").trimEnd(),
			{
				dialect: "gfm",
				mode: "tree"
			}
		).tree;
		new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "editor-unrelated").trimEnd()
		);
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Text]: (path) => {
					if (path.value() === "body") path.replaceWith("~~new~~");
				}
			})
			.processSync(tree, { mode: "beautify" });
		expect(result.code).toBe("~~new~~");
		expect(() =>
			new SourceProcessor(markdownLanguage).processSync(tree)
		).toThrow(/consumed/);
		tree.release();
	});

	it("rejects kept walk edits without consuming the tree", () => {
		const tree = new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "editor-body").trimEnd(),
			{ mode: "tree" }
		).tree;
		expect(() =>
			new SourceProcessor(markdownLanguage)
				.use({ [NodeType.Text]: (path) => path.remove() })
				.processSync(tree)
		).toThrow(/during its print/);
		expect(
			new SourceProcessor(markdownLanguage).processSync(tree, {
				mode: "beautify"
			}).code
		).toBe("body");
		tree.release();
	});

	it("restores the outer edited walk after a nested processor", () => {
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Text]: (path) => {
					path.setValue("outer");
					expect(
						new SourceProcessor(markdownLanguage)
							.use({ [NodeType.Text]: (inner) => inner.setValue("inner") })
							.processSync(fixture("markdown", "editor-nested").trimEnd(), {
								mode: "beautify"
							}).code
					).toBe("inner");
					expect(path.value()).toBe("outer");
				}
			})
			.processSync(fixture("markdown", "editor-original").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("outer");
	});

	it("sets heading depth, code language and link parts", () => {
		const { Part } = parser;
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Heading]: (path) => path.setValue(3),
				[NodeType.Code]: (path) => {
					path.setName("js");
					path.setText(Part.meta, "title");
					path.setValue("body\n");
				},
				[NodeType.Link]: (path) => {
					path.setText(Part.url, "a b&c");
					path.setText(Part.title, 'a"b');
				}
			})
			.processSync(fixture("markdown", "editor-set-parts").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe(
			"### old\n\n```js title\nbody\n```\n\n[x](<a b&amp;c> 'a\"b')"
		);
	});

	it("rejects invalid values and child types, then remains reusable", () => {
		const processor = new SourceProcessor(markdownLanguage).use({
			[NodeType.Heading]: (path) => {
				expect(() => path.setValue(7)).toThrow(/invalid/);
				expect(() => path.setName("bad")).toThrow(/invalid/);
				expect(() => path.insert(999, "bad")).toThrow(/field/);
				expect(() =>
					path.insert(Field.children, /** @type {number} */ (path.parent))
				).toThrow();
				path.setValue(2);
			}
		});
		expect(
			processor.processSync(fixture("markdown", "editor-heading").trimEnd(), {
				mode: "beautify"
			}).code
		).toBe("## body");
		expect(
			processor.processSync(fixture("markdown", "editor-plain").trimEnd(), {
				mode: "beautify"
			}).code
		).toBe("plain");
	});
});

describe("Markdown editor validation", () => {
	it("changes serialization flags and rejects derived flags", () => {
		const { Flag } = parser;
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Emphasis]: (path) => {
					path.setFlag(Flag.underscore, true);
					path.setFlag(Flag.underscore, false);
				},
				[NodeType.Heading]: (path) => path.setFlag(Flag.setext, true),
				[NodeType.Text]: (path) =>
					expect(() => path.setFlag(Flag.task, true)).toThrow(
						/follows from syntax/
					)
			})
			.processSync(fixture("markdown", "editor-flags").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("title\n===\n\n*x*");
	});

	it("inserts list items and rejects incompatible replacements", () => {
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.List]: (path) => {
					expect(() => path.insert(Field.children, "plain")).toThrow(/list/);
					path.insert(Field.children, "- new");
				},
				[NodeType.Text]: (path) => {
					expect(() => path.setText(parser.Part.url, "bad")).toThrow(/invalid/);
					if (path.value() === "new") path.setValue("added");
				}
			})
			.processSync(fixture("markdown", "editor-list").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("- old\n- added");
	});
});

describe("Markdown parser regression assertions", () => {
	it.each(["\n", "\r\n", "\r"])(
		"ends a hard break before the next quote prefix (%j)",
		(ending) => {
			const source = `> a  ${ending}> b\\${ending}> c`;
			const root = parseMarkdown(source);
			const quote = A.child(0, root);
			const paragraph = A.child(0, quote);
			const breaks = A.children(paragraph).filter(
				(n) => A.type(n) === NodeType.Break
			);
			expect(breaks.map((n) => A.source(n))).toEqual([
				`  ${ending}`,
				`\\${ending}`
			]);
		}
	);

	it("tokenizes every depth of a nested list", () => {
		let lists = 0;
		parser.tokenize(fixture("markdown", "nested-token-lists"), 0, {
			enter: (input, type) => {
				if (type === parser.TokenType.listUnordered) lists++;
			}
		});
		expect(lists).toBe(4);
	});
});

describe("Markdown editor references", () => {
	it("retains a shortcut's target after its display text changes", () => {
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Text]: (path) => {
					if (path.within(NodeType.LinkReference)) path.setValue("new");
				}
			})
			.processSync(fixture("markdown", "editor-shortcut").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("[new][old]\n\n[old]: /target");
	});

	it("uses kept definitions while parsing an inserted reference", () => {
		const tree = new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "editor-reference").trimEnd(),
			{
				mode: "tree"
			}
		).tree;
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Text]: (path) => {
					if (path.value() === "body") path.replaceWith("[label][target]");
				}
			})
			.processSync(tree, { mode: "beautify" });
		expect(result.code).toBe("[label][target]\n\n[target]: /url");
		tree.release();
	});
});

describe("Markdown heading edits", () => {
	it("clears setext spelling when a heading grows beyond depth two", () => {
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Heading]: (path) => {
					path.setFlag(parser.Flag.setext, true);
					path.setValue(3);
					expect(() => path.setFlag(parser.Flag.setext, true)).toThrow();
				}
			})
			.processSync(fixture("markdown", "editor-heading").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("### body");
	});
});

describe("Markdown printed nodes", () => {
	it("rejects changing a node the printer already consumed", () => {
		let first = 0;
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Text]: (path) => {
					if (first === 0) first = path.node;
					else
						expect(() => path.setValue("changed", first)).toThrow(
							/printed already/
						);
				}
			})
			.processSync(fixture("markdown", "editor-move-blocks").trimEnd(), {
				mode: "beautify"
			});
		expect(result.code).toBe("first\n\nsecond");
	});
});

describe("Markdown literal text edits", () => {
	it.each(["    code", "text  \nnext", "\n\nnext", "text   ", "\ttext\r\n"])(
		"keeps %j as decoded text",
		(value) => {
			const { toMdast } = require("../../helpers/markdownMdast");
			const result = new SourceProcessor(markdownLanguage)
				.use({ [NodeType.Text]: (path) => path.setValue(value) })
				.processSync(fixture("markdown", "editor-old").trimEnd(), {
					mode: "beautify"
				});
			expect(toMdast(result.code)).toEqual({
				type: "root",
				children: [{ type: "paragraph", children: [{ type: "text", value }] }]
			});
		}
	);
});

describe("Markdown table edits", () => {
	it("escapes inserted pipes without changing the column count", () => {
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.TableCell]: (path) => path.insert(Field.children, " a|b")
			})
			.processSync(fixture("markdown", "quoted-gfm-table"), {
				mode: "beautify",
				dialect: "gfm"
			});
		expect(result.code).toContain("a\\|b");
		const root = parseMarkdown(result.code, 0, { dialect: "gfm" });
		const table = A.child(0, A.child(0, root));
		expect(A.type(table)).toBe(NodeType.Table);
		expect(A.childCount(A.child(0, table))).toBe(2);
	});
});

describe("Markdown code info edits", () => {
	it("keeps literal entities in edited language and metadata", () => {
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Code]: (path) => {
					path.setName("a&copy;");
					path.setText(parser.Part.meta, "b&copy;");
				}
			})
			.processSync(fixture("markdown", "editor-set-parts"), {
				mode: "beautify"
			});
		const root = parseMarkdown(result.code);
		const code = A.children(root).find((n) => A.type(n) === NodeType.Code);
		expect(A.name(code)).toBe("a&copy;");
		expect(A.textOf(parser.Part.meta, code)).toBe("b&copy;");
	});
});

describe("Markdown editor failed acquisition", () => {
	it("keeps a direct lend reusable after a released-tree replay fails", () => {
		const live = new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "editor-body").trimEnd(),
			{ mode: "tree" }
		).tree;
		const dead = new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "editor-plain").trimEnd(),
			{ mode: "tree" }
		).tree;
		dead.release();
		new SourceProcessor(markdownLanguage)
			.use({ [NodeType.Text]: (path) => path.setValue("changed") })
			.processSync(fixture("markdown", "editor-old").trimEnd(), {
				mode: "beautify"
			});
		parser.readParsedTree(live);
		expect(() =>
			new SourceProcessor(markdownLanguage).processSync(dead, {
				mode: "beautify"
			})
		).toThrow(/released/);
		expect(
			new SourceProcessor(markdownLanguage).processSync(live, {
				mode: "beautify"
			}).code
		).toBe("body");
		live.release();
	});
});

describe("Markdown editor error and walk paths", () => {
	it("restores a walk-only visitor after visiting children added to an earlier block", () => {
		let first = 0;
		/** @type {(string | number)[]} */
		const seen = [];
		new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Paragraph]: (path) => {
					if (first === 0) first = path.node;
				},
				[NodeType.Text]: (path) => {
					seen.push(path.value());
					if (path.value() === "second") {
						path.insert(Field.children, " **late**", first);
						expect(path.value()).toBe("second");
					}
				}
			})
			.processSync(fixture("markdown", "editor-move-blocks").trimEnd());
		expect(seen).toEqual(["first", "second", " ", "late"]);
	});

	it("rejects unsupported leaf values and row edits", () => {
		new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Root]: (path) =>
					expect(() => path.setValue("bad")).toThrow(/no editable value/),
				[NodeType.InlineCode]: (path) =>
					expect(() => path.setValue("")).toThrow(/nonempty/)
			})
			.processSync(fixture("markdown", "code-span-across-lines"));
		new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.TableRow]: (path) =>
					expect(() => path.insert(Field.children, "bad")).toThrow(
						/replace the table/
					)
			})
			.processSync(fixture("markdown", "quoted-gfm-table"), { dialect: "gfm" });
	});

	it("rejects moving a block into inline content", () => {
		let second = 0;
		new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Root]: (path) => {
					second = path.child(1);
				},
				[NodeType.Text]: (path) => {
					if (path.value() === "first")
						expect(() => path.replaceWith(second)).toThrow(
							/incompatible child/
						);
				}
			})
			.processSync(fixture("markdown", "editor-move-blocks").trimEnd());
	});
});

describe("Markdown loose-list tokens", () => {
	it("emits blank lines between items inside the list and outside items", () => {
		let items = 0;
		let lists = 0;
		/** @type {number[]} */
		const blankDepths = [];
		parser.tokenize(fixture("markdown", "list-loose"), 0, {
			enter: (input, type) => {
				if (type === parser.TokenType.listUnordered) lists++;
				if (type === parser.TokenType.listItem) items++;
				if (type === parser.TokenType.lineEndingBlank) {
					expect(lists).toBe(1);
					blankDepths.push(items);
				}
			},
			exit: (input, type) => {
				if (type === parser.TokenType.listUnordered) lists--;
				if (type === parser.TokenType.listItem) items--;
			}
		});
		expect(blankDepths).toEqual([0, 0, 1]);
	});
});

describe("Markdown reference source ranges", () => {
	it("keeps table links and code spans in original CRLF coordinates", () => {
		const source = fixture("markdown", "reference-table-source-ranges");
		/** @type {string[]} */
		const links = [];
		/** @type {string[]} */
		const spans = [];
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Link]: (path) => {
					links.push(path.source());
					expect(source.slice(path.start(), path.end())).toBe(path.source());
					path.replaceText("[changed](/next)");
				},
				[NodeType.InlineCode]: (path) => spans.push(path.source())
			})
			.processSync(source, { mode: "copy", dialect: "gfm" });
		expect(links).toEqual(['[one](/first "title")', "[two](/second)"]);
		expect(spans).toEqual(["`a\\|b`"]);
		expect(result.code).toBe(
			source
				.replace('[one](/first "title")', "[changed](/next)")
				.replace("[two](/second)", "[changed](/next)")
		);
	});
});

describe("Markdown code serialization flags", () => {
	it("prints an explicitly indented code block", () => {
		const { code } = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Code]: (path) => path.setFlag(parser.Flag.indented, true)
			})
			.processSync(fixture("markdown", "reference-indented-flag"), {
				mode: "beautify"
			});
		expect(code).toBe("    body");
	});
});
