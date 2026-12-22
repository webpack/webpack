"use strict";

const { fixture } = require("../../helpers/fixture");
const { SourceProcessor } = require("../../../lib/javascript/syntax");
const {
	A,
	Field,
	NodeType,
	parseProgram
} = require("../../../lib/javascript/syntax-parser");

/** @typedef {import("../../../lib/javascript/syntax-parser").JavascriptPath} JavascriptPath */
/** @typedef {import("../../../lib/util/SourceProcessor").AnyParts} AnyParts */
/** @typedef {import("../../../lib/util/SourceProcessor").TypedNodePath<JavascriptPath, number, AnyParts, number>} VisitorPath */
/** @typedef {import("../../../lib/javascript/syntax-parser").TreeValue} TreeValue */
/**
 * @template TNode
 * @template TValue
 * @typedef {import("../../../lib/util/SourceProcessor").NodePathEdits<TNode, TValue>} NodePathEdits
 */

// The JavaScript path is held to the members every editing path shares.
/** @type {NodePathEdits<number, TreeValue>} */
const editingPath = A;
/** @typedef {import("../../../lib/javascript/syntax-parser").JavascriptSourceType} JavascriptSourceType */

/**
 * Prints a source after visitors edit it, as ECMAScript 2020 prints it, and
 * checks the output parses as the source did.
 * @param {string} source the source
 * @param {number[]} types the node types the visitor visits
 * @param {((path: VisitorPath) => void) | { enter?: (path: VisitorPath) => void, exit?: (path: VisitorPath) => void }} visitor the visitor
 * @param {JavascriptSourceType=} sourceType what the source is read as
 * @returns {string} the printed text
 */
const edited = (source, types, visitor, sourceType = "module") => {
	const { code } = /** @type {{ code: string }} */ (
		new SourceProcessor()
			.use(types, visitor)
			.process(source, { mode: "minify", sourceType, format: { ecma: 2020 } })
	);
	expect(parseProgram(code, 0, { sourceType })).toBeGreaterThan(0);
	return code;
};

/**
 * @param {VisitorPath} path the path
 * @param {string} name a name
 * @returns {boolean} whether the current node is an identifier of that name
 */
const named = (path, name) =>
	path.type() === NodeType.Identifier && path.name() === name;

describe("JavaScript node path edits", () => {
	describe("replaceWith, insert and remove", () => {
		it("should move a node, leaving where it stood", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-move-a-node"
					),
					[NodeType.CallExpression],
					(path) => {
						path.insert(
							"before",
							path.field(1, Field.arguments),
							path.field(0, Field.arguments)
						);
					}
				)
			).toBe("f(b,a);");
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-move-a-node-2"
					),
					[NodeType.IfStatement],
					(path) => {
						const consequent = path.field(0, Field.consequent);
						path.replaceWith(";", consequent);
						path.insert(Field.alternate, consequent);
					}
				)
			).toBe("a;if(b);else c;");
		});

		it("should refuse a move that breaks the tree", () => {
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-refuse-a-move"
					),
					[NodeType.Identifier],
					(path) => {
						if (!named(path, "a")) return;
						const h = path.field(1, Field.body, path.ancestor(3));
						path.insert(
							Field.arguments,
							path.ancestor(0),
							path.field(0, Field.expression, h)
						);
					}
				)
			).toThrow(
				"the walk is inside the CallExpression, which cannot move until it leaves it"
			);
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-refuse-a-move-2"
					),
					[NodeType.CallExpression],
					(path) => {
						if (path.name(path.field(0, Field.callee)) === "f") {
							const inner = path.field(0, Field.arguments);
							path.insert(Field.arguments, path.node, inner);
						}
					}
				)
			).toThrow("a CallExpression cannot be put inside itself");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-refuse-a-move-3"
					),
					[NodeType.CallExpression],
					(path) => {
						if (path.name(path.field(0, Field.callee)) !== "f") return;
						const g = path.field(1, Field.body, path.ancestor(1));
						path.insert(
							Field.arguments,
							path.field(0, Field.callee),
							path.field(0, Field.expression, g)
						);
					}
				)
			).toThrow(
				"moving the Identifier would leave a CallExpression's callee empty"
			);
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-refuse-a-move-4"
					),
					[NodeType.CallExpression],
					(path) => {
						path.insert(Field.arguments, 999);
					}
				)
			).toThrow("999 is no node");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-refuse-a-move-5"
					),
					[NodeType.CallExpression],
					(path) => path.remove(0)
				)
			).toThrow("0 is no node");
		});

		it("should place a parsed node where it was put, written nowhere", () => {
			/** @type {number[]} */
			const offsets = [];
			edited(
				fixture(
					"javascript",
					"java-script-node-path-edits-replace-with-insert-and-remove-should-place-a"
				),
				[NodeType.Identifier],
				(path) => {
					if (!named(path, "a")) return;
					const [b] = path.insert("after", "b");
					offsets.push(path.start(b), path.end(b), path.source(b).length);
					expect(path.name(b)).toBe("b");
				}
			);
			expect(offsets).toEqual([3, 3, 0]);
		});
	});

	describe("the walk over an edited tree", () => {
		it("should edit only during a walk", () => {
			parseProgram(
				fixture(
					"javascript",
					"java-script-node-path-edits-the-walk-over-an-edited-tree-should-edit-only"
				)
			);
			expect(() => editingPath.setName("b", 1)).toThrow(
				"javascript syntax: path.setName() edits only a tree a SourceProcessor run walks"
			);
		});

		it("should visit a moved node where it went, not where it was", () => {
			/** @type {string[]} */
			const seen = [];
			edited(
				fixture(
					"javascript",
					"java-script-node-path-edits-the-walk-over-an-edited-tree-should-visit-a-moved"
				),
				[NodeType.AssignmentExpression, NodeType.Identifier],
				(path) => {
					if (path.type() === NodeType.Identifier) {
						seen.push(path.name());
						return;
					}
					const array = path.field(
						0,
						Field.expression,
						path.field(1, Field.body, path.ancestor(1))
					);
					path.replaceWith(
						path.field(0, Field.elements, array),
						path.field(0, Field.left)
					);
				}
			);
			expect(seen).toEqual(["z", "y"]);
		});

		it("should visit, on a walk that prints nothing, what is added past a hole", () => {
			/** @type {(string | number)[]} */
			const seen = [];
			let array = 0;
			new SourceProcessor()
				.use([NodeType.ArrayExpression], (path) => {
					array = path.node;
				})
				.use([NodeType.CallExpression], {
					exit: (path) => {
						if (path.name(path.field(0, Field.callee)) !== "g") return;
						path.insert(Field.elements, [0, "late"], array);
						seen.push(path.fieldCount(Field.elements, array));
					}
				})
				.use([NodeType.Identifier], (path) => {
					seen.push(path.name());
				})
				.process(
					fixture(
						"javascript",
						"java-script-node-path-edits-the-walk-over-an-edited-tree-should-visit-on-a-walk-past-a-hole"
					)
				);
			expect(seen).toEqual(["x", "a", "g", "late", 3]);
		});
	});

	describe("setValue", () => {
		it.each([
			["a string", "dev", '"prod";', "prod"],
			["a number", "dev", "1.5;", 1.5],
			["a bigint", "dev", "10n;", BigInt(10)],
			["a boolean", "dev", "false;", false],
			["null", "dev", "null;", null],
			["a regular expression", "dev", "/a/gi;", /a/gi]
		])("should write %s", (_name, _from, expected, value) => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-write"
					),
					[NodeType.Literal],
					(path) => {
						path.setValue(value);
						expect(path.value()).toEqual(value);
					}
				)
			).toBe(`x;${expected}`);
		});

		it("should refuse a value no literal holds", () => {
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-refuse-a-value-no-literal-holds"
					),
					[NodeType.Literal],
					(path) => path.setValue(-1)
				)
			).toThrow("a Literal holds no -1; replace it with an expression");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-refuse-a-value-no-literal-holds-2"
					),
					[NodeType.Literal],
					(path) => path.setValue(Number.NaN)
				)
			).toThrow("a Literal holds no NaN");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-refuse-a-value-no-literal-holds-3"
					),
					[NodeType.Literal],
					(path) => path.setValue(BigInt(-1))
				)
			).toThrow("a Literal holds no negative bigint");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-refuse-a-value-no-literal-holds-4"
					),
					[NodeType.Literal],
					// @ts-expect-error `undefined` on purpose, which no Literal holds
					(path) => path.setValue(undefined)
				)
			).toThrow("a Literal holds no undefined");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-refuse-a-value-no-literal-holds-5"
					),
					[NodeType.Identifier],
					(path) => path.setValue(1)
				)
			).toThrow("an Identifier has no value");
		});

		it("should write a template element's text", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-write-a-template-element-s-text"
					),
					[NodeType.TemplateElement],
					(path) => {
						if (path.index === 0) path.setValue("x`${y}\\");
						else path.setValue({ raw: "\\n", cooked: "\n" });
					}
				)
			).toBe("`x\\`\\${y}\\\\${b}\\n`;");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-write-a-template-element-s-text-2"
					),
					[NodeType.TemplateElement],
					(path) => path.setValue({ raw: "\\n", cooked: "x" })
				)
			).toThrow('"\\\\n" cooks to "\\n"');
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-write-a-template-element-s-text-3"
					),
					[NodeType.TemplateElement],
					(path) => path.setValue({ raw: "\\u", cooked: null })
				)
			).toThrow('"\\\\u" is no template text');
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-write-a-template-element-s-text-4"
					),
					[NodeType.TemplateElement],
					(path) => path.setValue(1)
				)
			).toThrow("a TemplateElement's value is its text, or `{ raw, cooked }`");
		});
	});
});

describe("JavaScript node path edits — an edit an early error refuses", () => {
	it("refuses a return moved to the top of a module", () => {
		/** @type {number} */
		let returned = 0;
		expect(() =>
			new SourceProcessor()
				.use([NodeType.Program, NodeType.ExpressionStatement], (path) => {
					if (path.type() === NodeType.Program) {
						const find = (/** @type {number} */ node) => {
							if (path.type(node) === NodeType.ReturnStatement) {
								returned = node;
							}
							for (const child of path.children(node)) find(child);
						};
						find(path.node);
					} else if (path.source() === "x();" && returned !== 0) {
						path.insert("before", returned);
						path.remove();
					}
				})
				.process(
					fixture(
						"javascript",
						"java-script-node-path-edits-an-edit-an-early-error-refuses-7"
					),
					{
						mode: "minify",
						compress: false,
						mangle: false,
						sourceType: "module"
					}
				)
		).toThrow(
			/^javascript syntax: the tree the visitors edited prints as code that does not parse: /
		);
	});
});

describe("JavaScript node path edits — a function minify moves to its read", () => {
	const options = /** @type {const} */ ({
		mode: "minify",
		sourceType: "script",
		compress: {},
		mangle: false
	});

	it.each(["", "-2"])(
		"prints it where it is read with a visitor walking (%s)",
		(suffix) => {
			const source = fixture(
				"javascript",
				`java-script-node-path-edits-a-function-minify-moves-to-its-read${suffix}`
			);
			/** @type {number[]} */
			const visited = [];
			const { code } = /** @type {{ code: string }} */ (
				new SourceProcessor()
					.use([NodeType.FunctionDeclaration], (path) => {
						visited.push(path.node);
					})
					.process(source, options)
			);
			const { code: unvisited } = /** @type {{ code: string }} */ (
				new SourceProcessor().process(source, options)
			);
			expect(code).toBe(unvisited);
			expect(code).toContain("function(o");
			expect(visited).toHaveLength(1);
		}
	);

	it("refuses an edit inside it from a visitor outside it once it printed", () => {
		/** @type {number} */
		let callee = 0;
		let references = 0;
		/**
		 * @param {VisitorPath} path the path
		 * @param {number} node a node under which to find the last `o`
		 * @returns {void}
		 */
		const findCallee = (path, node) => {
			if (path.type(node) === NodeType.Identifier && path.name(node) === "o") {
				callee = node;
			}
			for (const child of path.children(node)) findCallee(path, child);
		};
		expect(() =>
			new SourceProcessor()
				.use([NodeType.Program, NodeType.Identifier], (path) => {
					if (path.type() === NodeType.Program) {
						findCallee(path, path.node);
					} else if (named(path, "h") && references++ === 0) {
						path.setName("p", callee);
					}
				})
				.process(
					fixture(
						"javascript",
						"java-script-node-path-edits-a-function-minify-moves-to-its-read"
					),
					options
				)
		).toThrow(
			"javascript syntax: path.setName() edits a node the print already wrote, inside a function moved to where it is read"
		);
	});

	it("refuses a move of a statement inside it once it printed", () => {
		/** @type {number} */
		let bodyStatement = 0;
		/** @type {number} */
		let callStatement = 0;
		let references = 0;
		/**
		 * @param {VisitorPath} path the path
		 * @param {number} node a node under which to find the statements
		 * @returns {void}
		 */
		const findStatements = (path, node) => {
			if (path.type(node) === NodeType.ExpressionStatement) {
				const source = path.source(node);
				if (source.includes("g(h)")) bodyStatement = node;
				if (source.trim() === "o();") callStatement = node;
			}
			for (const child of path.children(node)) findStatements(path, child);
		};
		expect(() =>
			new SourceProcessor()
				.use([NodeType.Program, NodeType.Identifier], (path) => {
					if (path.type() === NodeType.Program) {
						findStatements(path, path.node);
					} else if (named(path, "h") && references++ === 0) {
						path.insert("after", callStatement, bodyStatement);
					}
				})
				.process(
					fixture(
						"javascript",
						"java-script-node-path-edits-a-function-minify-moves-to-its-read"
					),
					options
				)
		).toThrow(
			"javascript syntax: path.insert() edits a node the print already wrote, inside a function moved to where it is read"
		);
	});
});

describe("JavaScript node path edits — a name an edit sets while mangling", () => {
	it("refuses a name mangling already gave another binding", () => {
		expect(() =>
			new SourceProcessor()
				.use([NodeType.Identifier], (path) => {
					if (named(path, "x")) path.setName("z");
				})
				.process(
					fixture(
						"javascript",
						"java-script-node-path-edits-a-name-an-edit-sets-while-mangling-3"
					),
					{
						mode: "minify",
						sourceType: "script",
						compress: false,
						mangle: { nthIdentifier: { get: () => "z" } }
					}
				)
		).toThrow(
			'javascript syntax: path.setName() sets "z", which mangling already gave another binding'
		);
	});

	it("leaves the name unchanged when that refusal throws", () => {
		/** @type {string | undefined} */
		let after;
		expect(() =>
			new SourceProcessor()
				.use([NodeType.Identifier], (path) => {
					if (named(path, "x")) {
						try {
							path.setName("z");
						} catch (error) {
							after = path.name();
							throw error;
						}
					}
				})
				.process(
					fixture(
						"javascript",
						"java-script-node-path-edits-a-name-an-edit-sets-while-mangling-3"
					),
					{
						mode: "minify",
						sourceType: "script",
						compress: false,
						mangle: { nthIdentifier: { get: () => "z" } }
					}
				)
		).toThrow(
			'javascript syntax: path.setName() sets "z", which mangling already gave another binding'
		);
		expect(after).toBe("x");
	});

	it("takes a property name that matches a mangled binding", () => {
		expect(
			/** @type {{ code: string }} */ (
				new SourceProcessor()
					.use([NodeType.Identifier], (path) => {
						const parent = /** @type {number} */ (path.parent);
						if (
							named(path, "x") &&
							path.type(parent) === NodeType.MemberExpression &&
							path.field(0, Field.property, parent) === path.node
						) {
							path.setName("z");
						}
					})
					.process(
						fixture(
							"javascript",
							"java-script-node-path-edits-a-name-an-edit-sets-while-mangling-4"
						),
						{
							mode: "minify",
							sourceType: "script",
							compress: false,
							mangle: { nthIdentifier: { get: () => "z" } }
						}
					)
			).code
		).toBe("(function(z){return obj.z(z)})(1);");
	});
});
