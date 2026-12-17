"use strict";

const { fixture } = require("../../helpers/fixture");
const SourceProcessor = require("../../../lib/util/SourceProcessor");
const javascriptLanguage = require("../../../lib/javascript/language");
const {
	A,
	Field,
	Flag,
	NodeType,
	Part,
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
		new SourceProcessor(javascriptLanguage)
			.use(types, visitor)
			.processSync(source, {
				mode: "minify",
				sourceType,
				format: { ecma: 2020 }
			})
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
	describe("text parsed for the field it goes in", () => {
		it.each([
			[
				"a statement",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read"
				),
				(/** @type {VisitorPath} */ path) => {
					if (named(path, "a"))
						path.insert("after", "c()", /** @type {number} */ (path.parent));
				},
				"a;c();b;"
			],
			[
				"an expression, parenthesized as it is printed",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-2"
				),
				(/** @type {VisitorPath} */ path) => {
					if (named(path, "y")) path.replaceWith("a + b");
				},
				"x=2*(a+b);"
			],
			[
				"arguments, a spread among them",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-3"
				),
				(/** @type {VisitorPath} */ path) => {
					if (named(path, "a")) path.insert("after", "...b, c");
				},
				"f(a,...b,c);"
			],
			[
				"an array's holes",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-4"
				),
				(/** @type {VisitorPath} */ path) => {
					if (named(path, "a")) path.insert("after", ", b");
				},
				"[a,,b];"
			],
			[
				"a function's body",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-5"
				),
				(/** @type {VisitorPath} */ path) => {
					// A replacement is visited too, and is written nowhere in the input.
					if (path.type() === NodeType.BlockStatement && path.source() !== "") {
						path.replaceWith("{return 1}");
					}
				},
				"function f(){return 1}"
			],
			[
				"an arrow's body, a block",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-6"
				),
				(/** @type {VisitorPath} */ path) => {
					if (named(path, "a")) path.replaceWith("{}");
				},
				"()=>{};"
			],
			[
				"a function's parameters",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-7"
				),
				(/** @type {VisitorPath} */ path) => {
					if (named(path, "a")) path.insert("after", "b = 1, ...c");
				},
				"function f(a,b=1,...c){}"
			],
			[
				"a binding pattern",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-8"
				),
				(/** @type {VisitorPath} */ path) => {
					if (named(path, "a")) path.insert("after", "{ b }");
				},
				"var[a,{b}]=d;"
			],
			[
				"an assignment pattern, which a member stands in",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-9"
				),
				(/** @type {VisitorPath} */ path) => {
					if (named(path, "a")) path.insert("after", "e.f");
				},
				"[a,e.f]=d;"
			],
			[
				"a binding object pattern",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-10"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.ObjectPattern) {
						path.insert(Field.properties, "b, ...c");
					}
				},
				"var{a,b,...c}=d;"
			],
			[
				"an assigned object pattern",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-11"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.ObjectPattern) {
						path.insert(Field.properties, "b: e.f");
					}
				},
				"({a,b:e.f}=d);"
			],
			[
				"an object's properties",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-12"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.ObjectExpression) {
						path.insert(Field.properties, "b: 1, ...c");
					}
				},
				"({a,b:1,...c});"
			],
			[
				"a class's members, a private one among them",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-13"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.ClassBody) {
						path.insert(Field.body, "#x = 1; static { this.#x; }");
					}
				},
				"class A{#x=1;static{this.#x}}"
			],
			[
				"a switch's cases",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-14"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.SwitchStatement) {
						path.insert(Field.cases, "default: b()");
					}
				},
				"switch(a){case 1:default:b()}"
			],
			[
				"a declaration's declarators",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-15"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.VariableDeclaration) {
						path.insert(Field.declarations, "b = 2");
					}
				},
				"let a,b=2;"
			],
			[
				"a for loop's head",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-16"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.ForStatement) {
						path.insert(Field.init, "let i = 0");
					}
				},
				"for(let i=0;;);"
			],
			[
				"a for…of loop's left side",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-17"
				),
				(/** @type {VisitorPath} */ path) => {
					if (named(path, "a")) path.replaceWith("const c");
				},
				"for(const c of b);"
			],
			[
				"a catch clause",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-18"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.TryStatement) {
						path.insert(Field.handler, "catch{}");
					}
				},
				"try{}catch{}finally{}"
			],
			[
				"import specifiers, named and default",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-19"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.ImportDeclaration) {
						path.insert(Field.specifiers, "d");
					}
				},
				'import d from"x";'
			],
			[
				"a named import specifier",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-20"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.ImportDeclaration) {
						path.insert(Field.specifiers, '"b-c" as b');
					}
				},
				'import{a,"b-c"as b}from"x";'
			],
			[
				"import attributes",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-21"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.ImportDeclaration) {
						path.insert(Field.attributes, 'type: "json"');
					}
				},
				'import a from"x"with{type:"json"};'
			],
			[
				"a module's name",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-22"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.Literal && path.source() !== "") {
						path.replaceWith('"y"');
					}
				},
				'import a from"y";'
			],
			[
				"export specifiers",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-23"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.ExportNamedDeclaration) {
						path.insert(Field.specifiers, "default as b");
					}
				},
				'export{default as b}from"x";'
			],
			[
				"an exported declaration",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-24"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.VariableDeclaration) {
						path.replaceWith("function f(){}");
					}
				},
				"export function f(){}"
			],
			[
				"a default export",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-25"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.Literal) {
						path.replaceWith("class {}");
					}
				},
				"export default class{}"
			],
			[
				"a tagged template's template",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-26"
				),
				(/** @type {VisitorPath} */ path) => {
					if (
						path.type() === NodeType.TemplateLiteral &&
						path.source() !== ""
					) {
						path.replaceWith("`b${c}`");
					}
				},
				"t`b${c}`;"
			],
			[
				"a label",
				fixture(
					"javascript",
					"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-27"
				),
				(/** @type {VisitorPath} */ path) => {
					if (path.type() === NodeType.BreakStatement) {
						path.replaceWith("continue a");
					}
				},
				"a:for(;;)continue a;"
			]
		])("should read %s", (_name, source, visitor, expected) => {
			expect(
				edited(
					source,
					Object.values(NodeType),
					/** @type {(path: VisitorPath) => void} */ (visitor)
				)
			).toBe(expected);
		});

		it("should read a name beside a default import as a named one", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-a-name-beside"
					),
					[NodeType.ImportDeclaration],
					(path) => {
						path.insert(Field.specifiers, "b as c");
					}
				)
			).toBe('import a,{b as c}from"m";a;');
		});

		it("should hold an import's specifiers in the order its grammar takes", () => {
			const named = fixture(
				"javascript",
				"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-hold-import-specifiers-in-order"
			);
			const defaulted = fixture(
				"javascript",
				"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-a-name-beside"
			);
			/**
			 * @param {string} source the module
			 * @param {string[]} texts the specifiers, inserted in turn
			 * @returns {string} what it prints as
			 */
			const inserting = (source, texts) =>
				edited(source, [NodeType.ImportDeclaration], (path) => {
					for (const text of texts) path.insert(Field.specifiers, text);
				});
			expect(inserting(defaulted, ["* as ns"])).toBe(
				'import a,*as ns from"m";a;'
			);
			expect(inserting(named, ["d"])).toBe('import{a,d}from"m";a;');
			const order =
				"an ImportDeclaration's specifiers take a default first, then a namespace or named ones, not both";
			expect(() => inserting(named, ["* as ns"])).toThrow(order);
			expect(() => inserting(defaulted, ["* as ns", "b"])).toThrow(order);
		});

		it("should read a function's body as its kind does", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-a"
					),
					[NodeType.Identifier],
					(path) => {
						if (named(path, "a")) path.replaceWith("await (yield b)");
					}
				)
			).toBe("async function*f(){await(yield b)}");
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-a-2"
					),
					[NodeType.Identifier],
					(path) => {
						if (named(path, "a")) path.replaceWith("super.m()");
					}
				)
			).toBe("class A extends B{constructor(){super.m()}m(){super.m()}}");
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-a-3"
					),
					[NodeType.Identifier],
					(path) => {
						if (named(path, "a")) path.replaceWith("super.x");
					}
				)
			).toBe("({get m(){super.x}});");
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-a-4"
					),
					[NodeType.ExpressionStatement],
					(path) => {
						if (path.source() === "a;") path.insert("after", "return");
					},
					"commonjs"
				)
			).toBe("a;return;");
		});

		it("should read a jump as the loops, switches and labels around it do", () => {
			/**
			 * @param {string} source the source
			 * @param {string} jump the statement standing in for `x`
			 * @returns {string} the printed text
			 */
			const jumped = (source, jump) =>
				edited(source, [NodeType.ExpressionStatement], (path) => {
					if (path.source() === "x;") path.replaceWith(jump);
				});
			expect(
				jumped(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-a-5"
					),
					"break a"
				)
			).toBe("a:{for(;;){break a}}");
			expect(
				jumped(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-a-6"
					),
					"continue a"
				)
			).toBe("a:b:for(;;){continue a}");
			expect(
				jumped(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-a-7"
					),
					"break"
				)
			).toBe("switch(0){case 1:break}");
			expect(() =>
				jumped(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-a-8"
					),
					"continue a"
				)
			).toThrow(/does not read/);
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-a-9"
					),
					[NodeType.Identifier],
					(path) => {
						if (named(path, "x")) path.replaceWith("new.target");
					},
					"commonjs"
				)
			).toBe("function f(){new.target}");
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-a-10"
					),
					[NodeType.ExpressionStatement],
					(path) => {
						if (path.source() !== "") path.insert("after", "with(b);");
					},
					"script"
				)
			).toBe('"a";with(b);');
		});

		it("should read text as strict where the code around it is", () => {
			/**
			 * @param {string} source a script
			 * @param {string} text the statement to put after `a;`
			 * @returns {string} the printed text
			 */
			const after = (source, text) =>
				edited(
					source,
					[NodeType.ExpressionStatement],
					(path) => {
						if (path.source() === "a;") path.insert("after", text);
					},
					"script"
				);
			expect(() =>
				after(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-28"
					),
					"with(b);"
				)
			).toThrow(/does not read/);
			expect(() =>
				after(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-29"
					),
					"with(b);"
				)
			).toThrow(/does not read/);
			expect(() =>
				after(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-30"
					),
					"with(b);"
				)
			).toThrow(/does not read/);
			expect(
				after(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-31"
					),
					"b;"
				)
			).toBe('function f(){"use strict";a;b}');
			expect(
				after(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-32"
					),
					"b;"
				)
			).toBe('"use strict";a;b;');
			expect(() =>
				after(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-33"
					),
					"with(b);"
				)
			).toThrow(/does not read/);
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-read-34"
					),
					[NodeType.Identifier],
					(path) => {
						if (named(path, "a")) path.replaceWith("010");
					},
					"script"
				)
			).toThrow(/does not read/);
		});

		it("should refuse text that does not read there", () => {
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-refuse"
					),
					[NodeType.Identifier],
					(path) => {
						if (named(path, "a")) path.replaceWith("await b");
					}
				)
			).toThrow(
				/"await b" does not read as an ExpressionStatement's expression/
			);
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-refuse-2"
					),
					[NodeType.Identifier],
					(path) => {
						path.insert(
							"after",
							"with(b);",
							/** @type {number} */ (path.parent)
						);
					},
					"script"
				)
			).toThrow(/does not read/);
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-refuse-3"
					),
					[NodeType.Identifier],
					(path) => {
						if (named(path, "a")) path.insert("after", "e.f");
					}
				)
			).toThrow(/does not read as an ArrayPattern's elements/);
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-refuse-4"
					),
					[NodeType.TemplateLiteral],
					(path) => {
						path.insert(Field.quasis, "c");
					}
				)
			).toThrow("a TemplateLiteral's quasis takes no text");
		});

		it("should refuse a node the field does not hold", () => {
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-refuse-5"
					),
					[NodeType.IfStatement],
					(path) => {
						path.replaceWith("...b", path.field(0, Field.test));
					}
				)
			).toThrow(/does not read|holds no SpreadElement/);
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-refuse-6"
					),
					[NodeType.Literal],
					(path) => {
						path.replaceWith("1");
					}
				)
			).toThrow("an ImportDeclaration's source holds a string");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-refuse-7"
					),
					[NodeType.ExportNamedDeclaration],
					(path) => {
						path.insert(Field.specifiers, "default as b");
					}
				)
			).toThrow('an export with no source exports a binding, not "default"');
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-refuse-8"
					),
					[NodeType.Literal],
					(path) => {
						path.remove();
					}
				)
			).toThrow('an export with no source exports a binding, not "default"');
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-text-parsed-for-the-field-it-goes-in-should-refuse-9"
					),
					[NodeType.IfStatement],
					(path) => {
						path.replaceWith([0], path.field(0, Field.test));
					}
				)
			).toThrow("an IfStatement's test holds no hole");
		});
	});

	describe("replaceWith, insert and remove", () => {
		it("should remove a statement and an optional field", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-remove-a"
					),
					[NodeType.Identifier],
					(path) => {
						if (named(path, "console")) path.remove(path.ancestor(2));
					}
				)
			).toBe("a();");
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-remove-a-2"
					),
					[NodeType.IfStatement],
					(path) => {
						path.remove(path.field(0, Field.alternate));
					}
				)
			).toBe("if(a)b;");
		});

		it("should refuse to remove a node taken out already", () => {
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-refuse-to-remove-a-node"
					),
					[NodeType.ExpressionStatement],
					(path) => {
						const node = path.node;
						path.remove();
						path.remove(node);
					}
				)
			).toThrow(
				"javascript syntax: the ExpressionStatement is not in the tree"
			);
		});

		it("should refuse to empty what must hold a node", () => {
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-refuse-to"
					),
					[NodeType.Identifier],
					(path) => {
						if (named(path, "f")) path.remove();
					}
				)
			).toThrow("a CallExpression's callee cannot be empty");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-refuse-to-2"
					),
					[NodeType.SequenceExpression],
					(path) => {
						path.remove(path.field(1, Field.expressions));
						path.remove(path.field(0, Field.expressions));
					}
				)
			).toThrow("a SequenceExpression's expressions cannot be empty");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-refuse-to-3"
					),
					[NodeType.Identifier],
					(path) => {
						path.remove();
					}
				)
			).toThrow(/one more quasi than expressions/);
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-refuse-to-4"
					),
					[NodeType.Literal],
					(path) => path.remove()
				)
			).toThrow("a const declaration gives each declarator a value");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-refuse-to-5"
					),
					[NodeType.VariableDeclaration],
					(path) => path.insert(Field.declarations, "b")
				)
			).toThrow("a const declaration gives each declarator a value");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-refuse-to-6"
					),
					[NodeType.Program],
					(path) => path.replaceWith("b")
				)
			).toThrow("the Program is in no field");
		});

		it("should replace with several nodes, or with none in a list", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-replace-with"
					),
					[NodeType.ExpressionStatement],
					(path) => {
						if (path.source() === "a;") path.replaceWith(["c;", "d;"]);
					}
				)
			).toBe("c;d;b;");
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-replace-with-2"
					),
					[NodeType.Identifier],
					(path) => {
						if (named(path, "a")) path.replaceWith([]);
					}
				)
			).toBe("f(b);");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-replace-with-3"
					),
					[NodeType.Identifier],
					(path) => {
						path.replaceWith("b, c");
					}
				)
			).toThrow(/holds one node, not 2/);
		});

		it("should insert into a field only where it has room", () => {
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-insert-into-a"
					),
					[NodeType.Identifier],
					(path) => {
						path.insert("after", "b");
					}
				)
			).toThrow("an IfStatement's test holds one node; replace it instead");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-insert-into-a-2"
					),
					[NodeType.IfStatement],
					(path) => {
						path.insert(Field.test, "b");
					}
				)
			).toThrow(
				"an IfStatement's test holds a node already; replace it instead"
			);
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-insert-into-a-3"
					),
					[NodeType.IfStatement],
					(path) => {
						path.insert(Field.arguments, "b");
					}
				)
			).toThrow("an IfStatement has no field arguments");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-insert-into-a-4"
					),
					[NodeType.IfStatement],
					(path) => {
						path.insert(/** @type {"before"} */ ("inside"), "b");
					}
				)
			).toThrow('insert() takes "before", "after" or a Field, not inside');
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-insert-into-a-5"
					),
					[NodeType.IfStatement],
					(path) => {
						path.insert(Field.alternate, "c");
					}
				)
			).toBe("if(a)b;else c;");
		});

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

		it("should move a node out of a field that may be empty, or onto another's place", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-move-a-node-3"
					),
					[NodeType.IfStatement],
					(path) => {
						path.insert("after", path.field(0, Field.alternate));
					}
				)
			).toBe("if(a)b;c;");
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-move-a-node-4"
					),
					[NodeType.CallExpression],
					(path) => {
						path.replaceWith(
							path.field(1, Field.arguments),
							path.field(0, Field.arguments)
						);
					}
				)
			).toBe("f(b);");
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-replace-with-insert-and-remove-should-move-a-node-5"
					),
					[NodeType.VariableDeclarator],
					(path) => {
						path.replaceWith("[b]", path.field(0, Field.id));
					}
				)
			).toBe("let[b]=1;");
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
		it("should visit every node an edit adds once, as Babel's walk does", () => {
			/** @type {string[]} */
			const seen = [];
			edited(
				fixture(
					"javascript",
					"java-script-node-path-edits-the-walk-over-an-edited-tree-should-visit-every"
				),
				[NodeType.Identifier],
				(path) => {
					seen.push(path.name());
					if (named(path, "a"))
						path.insert("after", "c", /** @type {number} */ (path.parent));
					if (named(path, "b"))
						path.insert("before", "d", /** @type {number} */ (path.parent));
				}
			);
			expect(seen).toEqual(["a", "c", "b", "d"]);
		});

		it("should visit a replacement, and leave what a visitor takes out", () => {
			/** @type {string[]} */
			const seen = [];
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-the-walk-over-an-edited-tree-should-visit-a"
					),
					[NodeType.CallExpression, NodeType.Identifier],
					{
						enter(path) {
							if (path.type() === NodeType.Identifier) seen.push(path.name());
							if (named(path, "a")) path.replaceWith("x(y)");
							if (
								path.type() === NodeType.CallExpression &&
								path.name(path.field(0, Field.callee)) === "g"
							) {
								path.remove(/** @type {number} */ (path.parent));
							}
						},
						exit(path) {
							if (path.type() === NodeType.CallExpression)
								seen.push(`exit ${path.name(path.field(0, Field.callee))}`);
						}
					}
				)
			).toBe("f(x(y));");
			expect(seen).toEqual(["f", "a", "x", "y", "exit x", "exit f"]);
		});

		it("should print nothing of a node its exit visitor takes out", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-the-walk-over-an-edited-tree-should-print-nothing"
					),
					[NodeType.ExpressionStatement],
					{
						exit: (path) => {
							if (path.source() === "a;") path.remove();
						}
					}
				)
			).toBe("b;");
		});

		it("should end the walk where a visitor stops it after an edit", () => {
			/** @type {string[]} */
			const seen = [];
			new SourceProcessor(javascriptLanguage)
				.use([NodeType.Identifier], (path) => {
					seen.push(path.name());
					if (named(path, "a")) {
						path.insert("after", "c", /** @type {number} */ (path.parent));
						path.stop();
					}
				})
				.processSync(
					fixture(
						"javascript",
						"java-script-node-path-edits-the-walk-over-an-edited-tree-should-end-the-walk"
					)
				);
			expect(seen).toEqual(["a"]);
		});

		it("should end the walk where a visitor stops it without an edit", () => {
			/** @type {string[]} */
			const seen = [];
			new SourceProcessor(javascriptLanguage)
				.use([NodeType.Identifier], (path) => {
					seen.push(path.name());
					if (named(path, "b")) path.stop();
				})
				.processSync(
					fixture(
						"javascript",
						"java-script-node-path-edits-the-walk-over-an-edited-tree-should-end-the-walk-without"
					)
				);
			expect(seen).toEqual(["a", "b"]);
		});

		it("should read a node's children as edits leave them", () => {
			/** @type {(number | string[])[]} */
			const seen = [];
			edited(
				fixture(
					"javascript",
					"java-script-node-path-edits-the-walk-over-an-edited-tree-should-read-a-node-s-children"
				),
				[NodeType.CallExpression],
				(path) => {
					path.insert(Field.arguments, "c");
					const second = path.field(1, Field.arguments);
					seen.push(
						path.childCount(),
						path.children().map((child) => path.name(child)),
						path.child(2) === second ? 1 : 0,
						path.child(4)
					);
				}
			);
			expect(seen).toEqual([4, ["f", "a", "b", "c"], 1, 0]);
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

		it("should print what an exit visitor adds to its own node", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-the-walk-over-an-edited-tree-should-print-what-an"
					),
					[NodeType.CallExpression],
					{
						exit: (path) => {
							path.insert(Field.arguments, "z");
						}
					}
				)
			).toBe("f(a,z);");
		});

		it("should refuse an edit to a node already printed", () => {
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-the-walk-over-an-edited-tree-should-refuse-an-edit"
					),
					[NodeType.CallExpression],
					{
						exit: (path) => {
							if (path.name(path.field(0, Field.callee)) === "f") {
								path.insert(
									Field.arguments,
									"z",
									path.field(0, Field.arguments)
								);
							}
						}
					}
				)
			).toThrow(
				"a CallExpression the walk printed already can no longer be edited"
			);
		});

		it("should visit, on a walk that prints nothing, what is added behind it", () => {
			/** @type {string[]} */
			const seen = [];
			new SourceProcessor(javascriptLanguage)
				.use([NodeType.CallExpression], {
					exit: (path) => {
						if (path.name(path.field(0, Field.callee)) === "f") {
							path.insert(
								Field.arguments,
								"late",
								path.field(0, Field.arguments)
							);
						}
					}
				})
				.use([NodeType.Identifier], (path) => {
					seen.push(
						`${path.name()}<${path.type(/** @type {number} */ (path.parent))}`
					);
				})
				.processSync(
					fixture(
						"javascript",
						"java-script-node-path-edits-the-walk-over-an-edited-tree-should-visit-on-a-walk"
					)
				);
			expect(seen).toEqual([
				`f<${NodeType.CallExpression}`,
				`g<${NodeType.CallExpression}`,
				`a<${NodeType.CallExpression}`,
				`late<${NodeType.CallExpression}`
			]);
		});

		it("should visit, on a walk that prints nothing, what is added past a hole", () => {
			/** @type {(string | number)[]} */
			const seen = [];
			let array = 0;
			new SourceProcessor(javascriptLanguage)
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
				.processSync(
					fixture(
						"javascript",
						"java-script-node-path-edits-the-walk-over-an-edited-tree-should-visit-on-a-walk-past-a-hole"
					)
				);
			expect(seen).toEqual(["x", "a", "g", "late", 3]);
		});

		it("should edit only during a walk", () => {
			expect(
				parseProgram(
					fixture(
						"javascript",
						"java-script-node-path-edits-the-walk-over-an-edited-tree-should-edit-only"
					)
				)
			).toBeGreaterThan(0);
			expect(() => editingPath.setName("b", 1)).toThrow(
				"javascript syntax: path.setName() edits only a tree a SourceProcessor run walks"
			);
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-the-walk-over-an-edited-tree-should-edit-only-2"
					),
					[NodeType.Identifier],
					(path) => {
						if (!named(path, "a")) return;
						const a = path.node;
						path.remove();
						path.replaceWith("b", a);
					}
				)
			).toThrow("the Identifier is not in the tree");
		});
	});

	describe("setName", () => {
		it("should rename a reference, a key and a private name", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-name-should-rename-a-reference-a-key-and-a"
					),
					[NodeType.Identifier, NodeType.PrivateIdentifier],
					(path) => {
						if (path.type() === NodeType.PrivateIdentifier) path.setName("e");
						else if (path.name() === "b") path.setName("class");
						else if (path.name() === "c") path.setName("if");
						else if (path.name() === "a") path.setName("$x");
					}
				)
			).toBe("$x.class;({if:1});class A{#e;m(){this.#e}}");
		});

		it("should write a shorthand property out where its names part", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-name-should-write-a-shorthand-property-out"
					),
					[NodeType.Identifier],
					(path) => {
						if (
							path.parent !== null &&
							path.type(path.parent) === NodeType.AssignmentPattern &&
							path.name() === "b"
						)
							path.setName("d");
						if (path.name() === "a" && path.index === 1) path.setName("e");
					}
				)
			).toBe("({a:e});({b:d=1}=c);");
		});

		it("should rename a re-exported name to any identifier name", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-name-should-rename-a-re-exported-name-to-any"
					),
					[NodeType.Identifier],
					(path) => {
						if (path.name() === "a") path.setName("default");
					}
				)
			).toBe('export{default as b}from"x";');
		});

		it("should refuse a name that does not read there", () => {
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-name-should-refuse-a-name-that-does-not-read"
					),
					[NodeType.Identifier],
					(path) => path.setName("class")
				)
			).toThrow(/"class" cannot name an ExpressionStatement's expression/);
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-name-should-refuse-a-name-that-does-not-read-2"
					),
					[NodeType.Identifier],
					(path) => path.setName("a-b")
				)
			).toThrow('"a-b" is no identifier name');
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-name-should-refuse-a-name-that-does-not-read-3"
					),
					[NodeType.Identifier],
					(path) => path.setName("")
				)
			).toThrow('"" is no identifier name');
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-name-should-refuse-a-name-that-does-not-read-4"
					),
					[NodeType.ExpressionStatement],
					(path) => path.setName("y")
				)
			).toThrow("an ExpressionStatement has no name");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-name-should-refuse-a-name-that-does-not-read-5"
					),
					[NodeType.Identifier],
					(path) => {
						if (path.name() === "target") path.setName("x");
					}
				)
			).toThrow("a MetaProperty's names are its syntax; replace it instead");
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

		it("should keep a directive's string a directive", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-keep-a-directive-s-string-a"
					),
					[NodeType.Literal],
					(path) => {
						path.setValue("use asm");
						expect(
							path.textOf(Part.directive, /** @type {number} */ (path.parent))
						).toBe("use asm");
					},
					"script"
				)
			).toBe('"use asm";a;');
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-keep-a-directive-s-string-a-2"
					),
					[NodeType.Literal],
					(path) => path.setValue(1),
					"script"
				)
			).toThrow(
				"a directive's literal holds a string; replace its statement instead"
			);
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

		it("should refuse a value the field holding the literal does not take", () => {
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-refuse-a-value-the-field-holding"
					),
					[NodeType.Literal],
					(path) => path.setValue(5)
				)
			).toThrow("an ImportDeclaration's source holds a string");
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-refuse-a-value-the-field-holding-2"
					),
					[NodeType.Literal],
					(path) => {
						if (path.value() === "a") path.setValue(/a/);
					}
				)
			).toThrow("a key that is not computed is a string or a number, not /a/");
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-value-should-refuse-a-value-the-field-holding-3"
					),
					[NodeType.Literal],
					(path) => {
						if (path.value() === "a") path.setValue(2);
					}
				)
			).toBe("({2:1});");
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

	describe("setFlag", () => {
		it("should set and clear what the fields allow", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-flag-should-set-and-clear-what-the-fields-allow"
					),
					[
						NodeType.MemberExpression,
						NodeType.Property,
						NodeType.YieldExpression,
						NodeType.UpdateExpression
					],
					(path) => {
						const type = path.type();
						if (
							type === NodeType.MemberExpression &&
							path.name(path.field(0, Field.property)) === "c"
						) {
							path.setFlag(Flag.optional, true);
						}
						if (
							type === NodeType.MemberExpression &&
							path.name(path.field(0, Field.property)) === "b"
						) {
							path.setFlag(Flag.computed, true);
						}
						if (
							type === NodeType.Property &&
							path.name(path.field(0, Field.key)) === "e"
						) {
							path.setFlag(Flag.method, false);
						}
						if (
							type === NodeType.Property &&
							path.name(path.field(0, Field.key)) === "i"
						) {
							path.setFlag(Flag.shorthand, true);
						}
						if (type === NodeType.YieldExpression)
							path.setFlag(Flag.delegate, true);
						if (type === NodeType.UpdateExpression)
							path.setFlag(Flag.prefix, true);
					}
				)
			).toBe(
				"a?.[b]?.c;({d:1});x={e:function(){}};function*f(){yield*g}++a;h={i};"
			);
		});

		it("should read a chain through the members and calls it opens", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-flag-should-read-a-chain-through-the-members"
					),
					[NodeType.MemberExpression],
					(path) => {
						if (path.name(path.field(0, Field.property)) === "c") {
							path.setFlag(Flag.optional, true);
						}
					}
				)
			).toBe("a?.b?.c.d;");
		});

		it("should write shorthand where it reads, and leave a flag set as it is", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-flag-should-write-shorthand-where-it-reads-and"
					),
					[NodeType.Property, NodeType.MemberExpression],
					(path) => {
						if (path.type() === NodeType.MemberExpression) {
							path.setFlag(Flag.computed, false);
							return;
						}
						path.setFlag(Flag.shorthand, !path.flag(Flag.shorthand));
					}
				)
			).toBe("({a});({b=1}=c);x.y;");
		});

		it("should set a function's kind and a loop's await where they read", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-flag-should-set-a-function-s-kind-and-a-loop-s"
					),
					[
						NodeType.FunctionDeclaration,
						NodeType.ArrowFunctionExpression,
						NodeType.MethodDefinition,
						NodeType.ForOfStatement
					],
					(path) => {
						const type = path.type();
						if (type === NodeType.FunctionDeclaration)
							path.setFlag(Flag.generator, true);
						if (type === NodeType.ArrowFunctionExpression)
							path.setFlag(Flag.async, true);
						if (type === NodeType.MethodDefinition)
							path.setFlag(Flag.static, false);
						if (type === NodeType.ForOfStatement)
							path.setFlag(Flag.await, true);
					}
				)
			).toBe("function*f(){}async()=>1;class A{m(){}}for await(a of b);");
		});

		it("should keep a function's kind as its own code reads it", () => {
			/**
			 * @param {string} source the source
			 * @param {number} flag `Flag.async` or `Flag.generator`
			 * @param {boolean} on whether to set it
			 * @param {import("../../../lib/javascript/syntax-parser").JavascriptSourceType=} sourceType what the source is read as
			 * @returns {string} the printed text
			 */
			const flagged = (source, flag, on, sourceType = "module") =>
				edited(
					source,
					[NodeType.FunctionDeclaration],
					(path) => path.setFlag(flag, on),
					sourceType
				);
			expect(() =>
				flagged(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-flag-should-keep-a-function-s-kind-as-its-own"
					),
					Flag.async,
					false
				)
			).toThrow("its code holds await");
			expect(() =>
				flagged(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-flag-should-keep-a-function-s-kind-as-its-own-2"
					),
					Flag.async,
					false
				)
			).toThrow("its code holds await");
			expect(() =>
				flagged(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-flag-should-keep-a-function-s-kind-as-its-own-3"
					),
					Flag.generator,
					false
				)
			).toThrow("its code holds yield");
			expect(() =>
				flagged(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-flag-should-keep-a-function-s-kind-as-its-own-4"
					),
					Flag.async,
					true,
					"script"
				)
			).toThrow("its code names something await");
			expect(
				flagged(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-flag-should-keep-a-function-s-kind-as-its-own-5"
					),
					Flag.async,
					false
				)
			).toBe("function f(){async()=>await a}");
			expect(
				flagged(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-flag-should-keep-a-function-s-kind-as-its-own-6"
					),
					Flag.async,
					true,
					"script"
				)
			).toBe("async function f(){a.await;yield:;}");
		});

		it.each([
			[
				"no such flag",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse"
				),
				NodeType.MemberExpression,
				Flag.async,
				true,
				"a MemberExpression has no flag async"
			],
			[
				"a private name computed",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-2"
				),
				NodeType.MemberExpression,
				Flag.computed,
				true,
				"a private name is never computed"
			],
			[
				"a shorthand computed",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-3"
				),
				NodeType.Property,
				Flag.computed,
				true,
				"it is shorthand"
			],
			[
				"a computed key that is no name",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-4"
				),
				NodeType.MemberExpression,
				Flag.computed,
				false,
				"its BinaryExpression key is no name"
			],
			[
				"optional outside a chain",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-5"
				),
				NodeType.MemberExpression,
				Flag.optional,
				true,
				"no ChainExpression holds it"
			],
			[
				"a method that is no function",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-6"
				),
				NodeType.Property,
				Flag.method,
				true,
				"its value is no plain function"
			],
			[
				"shorthand of two names",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-7"
				),
				NodeType.Property,
				Flag.shorthand,
				true,
				"its key and value are not one name"
			],
			[
				"delegating nothing",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-8"
				),
				NodeType.YieldExpression,
				Flag.delegate,
				true,
				"it yields nothing"
			],
			[
				"a unary operator after",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-9"
				),
				NodeType.UnaryExpression,
				Flag.prefix,
				false,
				"a unary operator is always a prefix"
			],
			[
				"what follows from where it stands",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-10"
				),
				NodeType.ArrowFunctionExpression,
				Flag.expression,
				false,
				"it follows from where the node stands"
			],
			[
				"a generator arrow",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-11"
				),
				NodeType.ArrowFunctionExpression,
				Flag.generator,
				true,
				"an arrow function is never a generator"
			],
			[
				"an async getter",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-12"
				),
				NodeType.FunctionExpression,
				Flag.async,
				true,
				"a get is a plain function"
			],
			[
				"a static constructor",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-13"
				),
				NodeType.MethodDefinition,
				Flag.static,
				true,
				"a constructor is never static"
			],
			[
				"await outside async",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-flag-should-refuse-14"
				),
				NodeType.ForOfStatement,
				Flag.await,
				true,
				"no async function or module holds it"
			]
		])("should refuse %s", (_name, source, type, flag, on, message) => {
			expect(() =>
				edited(source, [type], (path) => path.setFlag(flag, on))
			).toThrow(message);
		});
	});

	describe("setText", () => {
		it("should set operators, kinds, a raw spelling and a phase", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-text-should-set-operators-kinds-a-raw-spelling"
					),
					Object.values(NodeType),
					(path) => {
						const type = path.type();
						if (type === NodeType.VariableDeclaration)
							path.setText(Part.kind, "const");
						if (type === NodeType.BinaryExpression)
							path.setText(Part.operator, "!==");
						if (type === NodeType.LogicalExpression)
							path.setText(Part.operator, "??");
						if (
							type === NodeType.AssignmentExpression &&
							path.textOf(Part.operator) === "+="
						)
							path.setText(Part.operator, "**=");
						if (type === NodeType.UnaryExpression)
							path.setText(Part.operator, "typeof");
						if (type === NodeType.UpdateExpression)
							path.setText(Part.operator, "--");
						if (type === NodeType.Literal && path.value() === 0)
							path.setText(Part.raw, "0x10");
						if (type === NodeType.Property) path.setText(Part.kind, "init");
						if (type === NodeType.MethodDefinition)
							path.setText(Part.kind, "set");
						if (type === NodeType.ImportDeclaration)
							path.setText(Part.phase, "defer");
					}
				)
			).toBe(
				'const a=1;if(a!==2)b??c;d**=1;typeof e;f--;g=16;({h:function(){return 1}});class I{set j(k){}}import defer*as l from"m";'
			);
		});

		it("should leave an optional part out for an empty text", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-text-should-leave-an-optional-part-out-for-an"
					),
					[NodeType.ImportDeclaration],
					(path) => {
						path.setText(Part.phase, "");
					}
				)
			).toBe('import*as a from"b";');
		});

		it.each([
			[
				"no such part",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse"
				),
				NodeType.Identifier,
				Part.operator,
				"+",
				"an Identifier has no part operator"
			],
			[
				"what follows from other fields",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-2"
				),
				NodeType.ExpressionStatement,
				Part.directive,
				"x",
				"it follows from the node's other fields"
			],
			[
				"a word that is no operator",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-3"
				),
				NodeType.BinaryExpression,
				Part.operator,
				"&&",
				"it is no such operator"
			],
			[
				"a pattern assigned otherwise than with =",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-4"
				),
				NodeType.AssignmentExpression,
				Part.operator,
				"+=",
				"a pattern is only assigned with ="
			],
			[
				"a kind no declaration has",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-5"
				),
				NodeType.VariableDeclaration,
				Part.kind,
				"val",
				"no declaration reads so here"
			],
			[
				"const without values",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-6"
				),
				NodeType.VariableDeclaration,
				Part.kind,
				"const",
				"a const declaration gives each declarator a value"
			],
			[
				"using with a pattern",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-7"
				),
				NodeType.VariableDeclaration,
				Part.kind,
				"using",
				/using declaration binds names only|no declaration reads/
			],
			[
				"a getter with parameters",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-8"
				),
				NodeType.Property,
				Part.kind,
				"get",
				"a getter is a plain function of no parameters"
			],
			[
				"a setter without one",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-9"
				),
				NodeType.MethodDefinition,
				Part.kind,
				"set",
				"a setter is a plain function of one parameter"
			],
			[
				"a property kind",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-10"
				),
				NodeType.Property,
				Part.kind,
				"method",
				"a property is init, get or set"
			],
			[
				"a method's kind on a shorthand",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-11"
				),
				NodeType.Property,
				Part.kind,
				"get",
				"it is a method or shorthand"
			],
			[
				"a constructor named otherwise",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-12"
				),
				NodeType.MethodDefinition,
				Part.kind,
				"constructor",
				"a constructor is a plain method named constructor"
			],
			[
				"a method kind",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-13"
				),
				NodeType.MethodDefinition,
				Part.kind,
				"init",
				"a method is method, get, set or constructor"
			],
			[
				"a phase",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-14"
				),
				NodeType.ImportDeclaration,
				Part.phase,
				"now",
				"a phase is defer or source"
			],
			[
				"a deferred default",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-15"
				),
				NodeType.ImportDeclaration,
				Part.phase,
				"defer",
				"a deferred import imports a namespace alone"
			],
			[
				"a source namespace",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-16"
				),
				NodeType.ImportDeclaration,
				Part.phase,
				"source",
				"a source import imports a default alone"
			],
			[
				"a raw spelling of no literal",
				fixture(
					"javascript",
					"java-script-node-path-edits-set-text-should-refuse-17"
				),
				NodeType.Literal,
				Part.raw,
				"a",
				'"a" is no literal'
			]
		])("should refuse %s", (_name, source, type, part, text, message) => {
			expect(() =>
				edited(
					source,
					[type],
					(path) => path.setText(part, text),
					source.startsWith('"use') ? "script" : "module"
				)
			).toThrow(message);
		});

		it("should refuse a raw spelling that reads as no literal", () => {
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-text-should-refuse-a-raw-spelling-that-reads-as-no-literal"
					),
					[NodeType.Literal],
					(path) => path.setText(Part.raw, '"open')
				)
			).toThrow('javascript syntax: "\\"open" is no literal');
		});

		it("should refuse text that is no string", () => {
			expect(() =>
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-text-should-refuse-text-that-is-no-string"
					),
					[NodeType.BinaryExpression],
					// @ts-expect-error a number on purpose, which the edit refuses
					(path) => path.setText(Part.operator, 1)
				)
			).toThrow("a operator is text");
		});

		it("should make a constructor of a method named so", () => {
			expect(
				edited(
					fixture(
						"javascript",
						"java-script-node-path-edits-set-text-should-make-a-constructor-of-a-method"
					),
					[NodeType.MethodDefinition],
					(path) => {
						path.setText(Part.kind, "method");
						path.setText(Part.kind, "constructor");
					}
				)
			).toBe("class A{constructor(){}}");
		});
	});
});

describe("JavaScript node path edits — an else keeps its if", () => {
	it("braces an if an edit puts before an else", () => {
		expect(
			edited(
				fixture(
					"javascript",
					"java-script-node-path-edits-an-else-keeps-its-if"
				),
				[NodeType.IfStatement],
				(path) => {
					if (path.source() === "if (a) x(); else e;") {
						path.replaceWith("if (b) c;", path.field(0, Field.consequent));
					}
				}
			)
		).toBe("if(a){if(b)c}else e;");
	});

	it("braces an if with an empty body an edit puts before an else", () => {
		expect(
			edited(
				fixture(
					"javascript",
					"java-script-node-path-edits-an-else-keeps-its-if"
				),
				[NodeType.ExpressionStatement],
				(path) => {
					if (path.source() === "x();") path.replaceWith("if (b) {}");
				}
			)
		).toBe("if(a){if(b){}}else e;");
	});

	it("braces an if whose own else an edit removes", () => {
		expect(
			edited(
				fixture(
					"javascript",
					"java-script-node-path-edits-an-else-keeps-its-if-2"
				),
				[NodeType.IfStatement],
				(path) => {
					if (path.source() === "if (b) c; else d;") {
						path.remove(path.field(0, Field.alternate));
					}
				}
			)
		).toBe("if(a){if(b)c}else e;");
	});

	it("braces an if an edit puts at the end of a loop before an else", () => {
		expect(
			edited(
				fixture(
					"javascript",
					"java-script-node-path-edits-an-else-keeps-its-if-3"
				),
				[NodeType.ExpressionStatement],
				(path) => {
					if (path.source() === "x();") path.replaceWith("if (b) c;");
				}
			)
		).toBe("if(a){for(;;)if(b)c}else e;");
	});
});

describe("JavaScript node path edits — a body of one statement", () => {
	/**
	 * @param {string} name the fixture's name after the describe's
	 * @param {string} text what replaces the `a();` statement
	 * @param {JavascriptSourceType=} sourceType what the source is read as
	 * @returns {string} the printed text
	 */
	const replacingA = (name, text, sourceType = "module") =>
		edited(
			fixture(
				"javascript",
				`java-script-node-path-edits-a-body-of-one-statement${name}`
			),
			[NodeType.ExpressionStatement],
			(path) => {
				if (path.source() === "a();") path.replaceWith(text);
			},
			sourceType
		);

	it.each([
		["", "let y = 1;", "module"],
		["", "function g(){}", "module"],
		["", "class C{}", "script"],
		["-2", "function f(){}", "script"],
		["-3", "const b = 1;", "script"],
		["-4", "class C{}", "script"],
		["-5", "let y = 1;", "script"],
		["-6", "const y = 1;", "script"]
	])(
		"refuses a declaration no statement position holds (%s, %j, %s)",
		(name, text, sourceType) => {
			expect(() =>
				replacingA(name, text, /** @type {JavascriptSourceType} */ (sourceType))
			).toThrow(/does not read as an? \w+'s \w+/);
		}
	);

	it.each(["", "-2", "-4", "-5"])(
		"refuses two statements as its body (%s)",
		(name) => {
			expect(() => replacingA(name, "b(); c();", "script")).toThrow(
				/holds one node, not 2/
			);
		}
	);

	it("refuses an else the probe would take as the if's alternate", () => {
		expect(() => replacingA("", "b(); else c();", "script")).toThrow(
			/holds one node, not 2/
		);
	});

	it.each([
		["", "var y = 1;", "module", "if(x)var y=1;"],
		["", "function g(){}", "script", "if(x)function g(){}"],
		["-4", "function g(){}", "script", "l:function g(){}"],
		["-2", "if (b) break;", "module", "while(x)if(b)break;"],
		["-3", "continue;", "module", "for(;;)continue;"],
		["-6", "if (b) c();", "module", "if(x){if(b)c()}else b();"]
	])(
		"takes a statement there (%s, %j, %s)",
		(name, text, sourceType, expected) => {
			expect(
				replacingA(name, text, /** @type {JavascriptSourceType} */ (sourceType))
			).toBe(expected);
		}
	);
});

describe("JavaScript node path edits — a declaration's kind where it stands", () => {
	/**
	 * @param {string} name the fixture's name after the describe's
	 * @param {string} kind the kind to set
	 * @returns {string} the printed text
	 */
	const setKind = (name, kind) =>
		edited(
			fixture(
				"javascript",
				`java-script-node-path-edits-a-declaration-s-kind-where-it-stands${name}`
			),
			[NodeType.VariableDeclaration],
			(path) => {
				path.setText(Part.kind, kind);
			},
			"script"
		);

	it.each([
		["", "let"],
		["", "const"],
		["-2", "let"],
		["-4", "let"]
	])("refuses one no declaration there takes (%s, %s)", (name, kind) => {
		expect(() => setKind(name, kind)).toThrow(/cannot be "\w+"/);
	});

	it("takes one the declaration there takes", () => {
		expect(setKind("-3", "let")).toBe("for(let a in b);");
	});
});

describe("JavaScript node path edits — a let an edit opens a statement with", () => {
	it.each([
		["replaced", (/** @type {VisitorPath} */ path) => path.replaceWith("let")],
		["renamed", (/** @type {VisitorPath} */ path) => path.setName("let")]
	])("parenthesizes one %s before a bracket", (_kind, edit) => {
		expect(
			edited(
				fixture(
					"javascript",
					"java-script-node-path-edits-a-let-an-edit-opens-a-statement-with"
				),
				[NodeType.Identifier],
				(path) => {
					if (named(path, "a")) edit(path);
				},
				"script"
			)
		).toBe("(let)[0]=1;");
	});
});

describe("JavaScript node path edits — an edit an early error refuses", () => {
	it.each([
		[
			"a name declared twice",
			"",
			[NodeType.VariableDeclaration],
			(/** @type {VisitorPath} */ path) => {
				if (path.source() === "let a;") path.insert("after", "let a;");
			}
		],
		[
			"a parameter named twice",
			"-2",
			[NodeType.Identifier],
			(/** @type {VisitorPath} */ path) => {
				if (named(path, "b")) path.setName("a");
			}
		],
		[
			"arguments in a class field",
			"-3",
			[NodeType.Identifier],
			(/** @type {VisitorPath} */ path) => {
				if (named(path, "y")) path.setName("arguments");
			}
		],
		[
			"a name exported twice",
			"-4",
			[NodeType.ExportNamedDeclaration],
			(/** @type {VisitorPath} */ path) => {
				if (path.source() === "export const a = 1;") {
					path.insert("after", "export const a = 2;");
				}
			}
		]
	])("refuses %s", (_name, suffix, types, visitor) => {
		expect(() =>
			edited(
				fixture(
					"javascript",
					`java-script-node-path-edits-an-edit-an-early-error-refuses${suffix}`
				),
				types,
				visitor
			)
		).toThrow(
			/^javascript syntax: the tree the visitors edited prints as code that does not parse: /
		);
	});

	it.each([
		["a script", "-5", {}],
		["bare returns", "-6", { parse: { bare_returns: true } }]
	])("reads the print as the source was read, %s", (_name, suffix, options) => {
		expect(
			new SourceProcessor(javascriptLanguage)
				.use([NodeType.Identifier], (path) => {
					if (named(path, "x")) path.setName("y");
				})
				.processSync(
					fixture(
						"javascript",
						`java-script-node-path-edits-an-edit-an-early-error-refuses${suffix}`
					),
					{ mode: "minify", compress: false, mangle: false, ...options }
				).code
		).toMatch(/y\b/);
	});

	it("refuses a return moved to the top of a module", () => {
		/** @type {number} */
		let returned = 0;
		expect(() =>
			new SourceProcessor(javascriptLanguage)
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
				.processSync(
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

	it("checks a plain print too", () => {
		expect(() =>
			new SourceProcessor(javascriptLanguage)
				.use([NodeType.VariableDeclaration], (path) => {
					if (path.source() === "let a;") path.insert("after", "let a;");
				})
				.processSync(
					fixture(
						"javascript",
						"java-script-node-path-edits-an-edit-an-early-error-refuses"
					),
					{ mode: "beautify", sourceType: "module" }
				)
		).toThrow(/does not parse/);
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
				new SourceProcessor(javascriptLanguage)
					.use([NodeType.FunctionDeclaration], (path) => {
						visited.push(path.node);
					})
					.processSync(source, options)
			);
			const { code: unvisited } = /** @type {{ code: string }} */ (
				new SourceProcessor(javascriptLanguage).processSync(source, options)
			);
			expect(code).toBe(unvisited);
			expect(code).toContain("function(o");
			expect(visited).toHaveLength(1);
		}
	);

	it("refuses an edit inside it once it printed", () => {
		expect(() =>
			new SourceProcessor(javascriptLanguage)
				.use([NodeType.Identifier], (path) => {
					if (path.name() === "o" && path.source() === "o") {
						path.setName("p");
					}
				})
				.processSync(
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
			new SourceProcessor(javascriptLanguage)
				.use([NodeType.Program, NodeType.Identifier], (path) => {
					if (path.type() === NodeType.Program) {
						findCallee(path, path.node);
					} else if (named(path, "h") && references++ === 0) {
						path.setName("p", callee);
					}
				})
				.processSync(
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
			new SourceProcessor(javascriptLanguage)
				.use([NodeType.Program, NodeType.Identifier], (path) => {
					if (path.type() === NodeType.Program) {
						findStatements(path, path.node);
					} else if (named(path, "h") && references++ === 0) {
						path.insert("after", callStatement, bodyStatement);
					}
				})
				.processSync(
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
	/**
	 * @param {string} suffix the fixture's name after the describe's
	 * @param {string} from the name to set
	 * @param {string} to what to set it to
	 * @param {boolean | object} compress whether and how it compresses
	 * @returns {string} the printed text
	 */
	const renaming = (suffix, from, to, compress) =>
		/** @type {{ code: string }} */ (
			new SourceProcessor(javascriptLanguage)
				.use([NodeType.Identifier], (path) => {
					if (named(path, from)) path.setName(to);
				})
				.processSync(
					fixture(
						"javascript",
						`java-script-node-path-edits-a-name-an-edit-sets-while-mangling${suffix}`
					),
					{ mode: "minify", sourceType: "script", compress, mangle: {} }
				)
		).code;

	it.each([false, {}])(
		"prints the name a global reference is given (compress %j)",
		(compress) => {
			expect(renaming("", "x", "z", compress)).toBe("z();");
		}
	);

	it("prints the name every reference of a local is given", () => {
		expect(renaming("-2", "b", "z", false)).toBe(
			"(function(a){var z=a;return z})(1);"
		);
	});

	it("refuses a name mangling already gave another binding", () => {
		expect(() =>
			new SourceProcessor(javascriptLanguage)
				.use([NodeType.Identifier], (path) => {
					if (named(path, "x")) path.setName("z");
				})
				.processSync(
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
			new SourceProcessor(javascriptLanguage)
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
				.processSync(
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
				new SourceProcessor(javascriptLanguage)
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
					.processSync(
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
