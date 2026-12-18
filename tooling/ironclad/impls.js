/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const syntax = require("../../lib/javascript/syntax");

const { Field, Flag, NodeType, Part } = syntax.parser;
const JavascriptSourceProcessor = syntax.SourceProcessor;

/** @import { JavascriptPath } from "../../lib/javascript/syntax-parser.js" */

// What names a class declaration as an impl block: `class C$impl` adds to `C`.
const IMPL_SUFFIX = "$impl";

// A quick check first: the header of an installer, `const install = () => {` then
// `const proto = C.prototype;`, so files without one skip the parse.
const INSTALLER_REGEXP =
	/^const\s+[A-Za-z_$][\w$]*\s*=\s*\(\)\s*=>\s*\{\s*const\s+[A-Za-z_$][\w$]*\s*=\s*[A-Za-z_$][\w$]*\.prototype;/m;

/**
 * @param {string} name a class declaration's name
 * @returns {string | null} the class an impl block of that name adds methods to, `null` for a class of its own
 */
const implementedClass = (name) =>
	name.endsWith(IMPL_SUFFIX) ? name.slice(0, -IMPL_SUFFIX.length) : null;

/**
 * @param {string} text some source
 * @returns {string} it with every character but newlines made a space
 */
const blank = (text) => text.replace(/[^\n]/g, " ");

/**
 * Each top-level `const install = () => { const proto = C.prototype; proto.m =
 * function m() {}; … }` called once, `install();`, becomes `class C$impl { m() {} … }`,
 * as Rust's `impl C` adds methods in another module. Offsets and lines stay.
 * @param {string} written a file's source
 * @returns {string} it with each such installer rewritten
 */
const withImplBlocks = (written) => {
	if (!INSTALLER_REGEXP.test(written)) return written;
	/** @type {{ name: string, header: [number, number, string], installs: [number, number][] }[]} */
	const installers = [];
	/** @type {Map<string, [number, number][]>} */
	const calls = new Map();
	/**
	 * @param {JavascriptPath} site the path
	 * @param {number} statement a top-level statement
	 */
	const readStatement = (site, statement) => {
		if (site.type(statement) === NodeType.ExpressionStatement) {
			const call = site.field(0, Field.expression, statement);
			if (
				site.type(call) !== NodeType.CallExpression ||
				site.fieldCount(Field.arguments, call) !== 0 ||
				site.type(site.field(0, Field.callee, call)) !== NodeType.Identifier
			) {
				return;
			}
			const name = site.name(site.field(0, Field.callee, call));
			const found = calls.get(name) || [];
			found.push([site.start(statement), site.end(statement)]);
			calls.set(name, found);
			return;
		}
		if (
			site.type(statement) !== NodeType.VariableDeclaration ||
			site.textOf(Part.kind, statement) !== "const" ||
			site.fieldCount(Field.declarations, statement) !== 1
		) {
			return;
		}
		const declarator = site.field(0, Field.declarations, statement);
		const id = site.field(0, Field.id, declarator);
		const init = site.field(0, Field.init, declarator);
		if (
			site.type(id) !== NodeType.Identifier ||
			init === 0 ||
			site.type(init) !== NodeType.ArrowFunctionExpression ||
			site.flag(Flag.async, init) ||
			site.fieldCount(Field.params, init) !== 0
		) {
			return;
		}
		const block = site.field(0, Field.body, init);
		if (
			site.type(block) !== NodeType.BlockStatement ||
			site.fieldCount(Field.body, block) < 2
		) {
			return;
		}
		// `const proto = C.prototype;`
		const first = site.field(0, Field.body, block);
		if (
			site.type(first) !== NodeType.VariableDeclaration ||
			site.textOf(Part.kind, first) !== "const" ||
			site.fieldCount(Field.declarations, first) !== 1
		) {
			return;
		}
		const protoDeclarator = site.field(0, Field.declarations, first);
		const proto = site.field(0, Field.id, protoDeclarator);
		const read = site.field(0, Field.init, protoDeclarator);
		if (
			site.type(proto) !== NodeType.Identifier ||
			read === 0 ||
			site.type(read) !== NodeType.MemberExpression ||
			site.flag(Flag.computed, read) ||
			site.type(site.field(0, Field.object, read)) !== NodeType.Identifier ||
			site.name(site.field(0, Field.property, read)) !== "prototype"
		) {
			return;
		}
		const className = site.name(site.field(0, Field.object, read));
		const protoName = site.name(proto);
		/** @type {[number, number][]} */
		const installs = [];
		for (let i = 1; i < site.fieldCount(Field.body, block); i++) {
			// `proto.m = function m(…) {…};`
			const install = site.field(i, Field.body, block);
			const write =
				site.type(install) === NodeType.ExpressionStatement
					? site.field(0, Field.expression, install)
					: 0;
			if (
				write === 0 ||
				site.type(write) !== NodeType.AssignmentExpression ||
				site.textOf(Part.operator, write) !== "="
			) {
				return;
			}
			const left = site.field(0, Field.left, write);
			const fn = site.field(0, Field.right, write);
			if (
				site.type(left) !== NodeType.MemberExpression ||
				site.flag(Flag.computed, left) ||
				site.type(site.field(0, Field.object, left)) !== NodeType.Identifier ||
				site.name(site.field(0, Field.object, left)) !== protoName ||
				site.type(fn) !== NodeType.FunctionExpression ||
				site.flag(Flag.async, fn) ||
				site.flag(Flag.generator, fn)
			) {
				return;
			}
			const fnId = site.field(0, Field.id, fn);
			if (
				fnId === 0 ||
				site.name(fnId) !== site.name(site.field(0, Field.property, left))
			) {
				return;
			}
			installs.push([site.start(install), site.start(fnId)]);
		}
		installers.push({
			name: site.name(id),
			header: [
				site.start(statement),
				site.end(first),
				`class ${className}${IMPL_SUFFIX} {`
			],
			installs
		});
	};
	new JavascriptSourceProcessor()
		.use({
			[NodeType.Program]: (site) => {
				for (let i = 0; i < site.fieldCount(Field.body, site.node); i++) {
					readStatement(site, site.field(i, Field.body, site.node));
				}
			}
		})
		.process(written, { sourceType: "script" });
	/** @type {[number, number, string][]} */
	const spans = [];
	for (const { name, header, installs } of installers) {
		const called = calls.get(name);
		const [start, end, text] = header;
		const line = written.indexOf("\n", start);
		if (
			called === undefined ||
			called.length !== 1 ||
			(line !== -1 && line < end && line - start < text.length)
		) {
			continue;
		}
		spans.push([start, end, text]);
		for (const [from, to] of installs) spans.push([from, to, ""]);
		spans.push([called[0][0], called[0][1], ""]);
	}
	let out = written;
	for (const [start, end, text] of spans.sort((a, b) => b[0] - a[0])) {
		const rest = blank(written.slice(start, end));
		out = `${out.slice(0, start)}${text}${rest.slice(text.length)}${out.slice(end)}`;
	}
	return out;
};

module.exports = { implementedClass, withImplBlocks };
