/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @typedef {string | DocArray | ContainerDoc | LineDoc | LabelDoc} Doc */
/** @typedef {{ [index: number]: Doc, length: number }} DocArray */
/**
 * @typedef {object} ContainerDoc
 * @property {"group" | "indent"} type the layout command
 * @property {Doc} contents the nested document
 */
/**
 * @typedef {object} LineDoc
 * @property {"line"} type the layout command
 * @property {"normal" | "soft" | "hard"} kind its flat and broken behavior
 */
/**
 * @typedef {object} LabelDoc
 * @property {"label"} type the layout command
 * @property {number} label the source-map label
 * @property {Doc} contents the labeled document
 */
/** @typedef {{ printWidth?: number, tabWidth?: number }} LayoutOptions */
/** @typedef {LayoutOptions & { initialIndent?: number, onLabel?: (label: number, offset: number) => void }} Options */
/** @typedef {{ doc: Doc, indentation: number, flat: boolean }} Command */

/** @type {Doc} A space when flat, a line break when its group breaks. */
const line = { type: "line", kind: "normal" };
/** @type {Doc} Nothing when flat, a line break when its group breaks. */
const softline = { type: "line", kind: "soft" };
/** @type {Doc} A line break in every layout. */
const hardline = { type: "line", kind: "hard" };

/**
 * @param {Doc} contents the document
 * @returns {Doc} a document flattened together when it fits
 */
const group = (contents) => ({ type: "group", contents });

/**
 * @param {Doc} contents the document
 * @returns {Doc} a document indented after its line breaks
 */
const indent = (contents) => ({ type: "indent", contents });

/**
 * @param {number} id a source-map label
 * @param {Doc} contents the document starting at that label
 * @returns {Doc} a document with an output-position label
 */
const label = (id, contents) => ({ type: "label", label: id, contents });

/**
 * Test a proposed flat layout through the next broken line.
 * @param {number} remaining columns left
 * @param {Command[]} commands the continuation, in stack order
 * @param {Command} candidate the proposed layout
 * @returns {boolean} whether the layout fits
 */
const fits = (remaining, commands, candidate) => {
	const pending = [candidate];
	let next = commands.length - 1;
	while (remaining >= 0 && (pending.length !== 0 || next >= 0)) {
		const command = /** @type {Command} */ (
			pending.length === 0 ? commands[next--] : pending.pop()
		);
		const { doc, indentation, flat } = command;
		if (typeof doc === "string") {
			const end = doc.search(/[\r\n\u2028\u2029]/);
			if (end !== -1) return end <= remaining;
			remaining -= doc.length;
		} else if ("length" in doc) {
			for (let i = doc.length - 1; i >= 0; i--) {
				pending.push({ doc: doc[i], indentation, flat });
			}
		} else if (doc.type === "line") {
			if (!flat) return true;
			if (doc.kind === "hard") return false;
			if (doc.kind === "normal") remaining--;
		} else {
			pending.push({ doc: doc.contents, indentation, flat });
		}
	}
	return remaining >= 0;
};

/**
 * Render a document using groups, indentation and width-sensitive breaks.
 * Strings are opaque: line breaks inside literals never gain indentation.
 * @param {Doc} document the document
 * @param {Options=} options layout settings
 * @returns {string} the laid-out text
 */
const printDoc = (document, options = {}) => {
	const width = options.printWidth === undefined ? 80 : options.printWidth;
	const size = options.tabWidth === undefined ? 2 : options.tabWidth;
	const initial =
		options.initialIndent === undefined ? 0 : options.initialIndent;
	/** @type {Command[]} */
	const commands = [{ doc: document, indentation: initial, flat: false }];
	let text = "";
	let column = initial;
	let pendingIndentation = initial;
	while (commands.length !== 0) {
		const { doc, indentation, flat } = /** @type {Command} */ (commands.pop());
		if (typeof doc === "string") {
			if (doc.length === 0) continue;
			if (pendingIndentation !== 0) {
				text += " ".repeat(pendingIndentation);
				column = pendingIndentation;
				pendingIndentation = 0;
			}
			text += doc;
			const last = Math.max(
				doc.lastIndexOf("\n"),
				doc.lastIndexOf("\r"),
				doc.lastIndexOf("\u2028"),
				doc.lastIndexOf("\u2029")
			);
			column = last === -1 ? column + doc.length : doc.length - last - 1;
		} else if ("length" in doc) {
			for (let i = doc.length - 1; i >= 0; i--) {
				commands.push({ doc: doc[i], indentation, flat });
			}
		} else if (doc.type === "line") {
			if (flat && doc.kind !== "hard") {
				if (doc.kind === "normal") {
					text += " ";
					column++;
				}
			} else {
				text += "\n";
				column = indentation;
				pendingIndentation = indentation;
			}
		} else if (doc.type === "label") {
			if (options.onLabel !== undefined) {
				options.onLabel(doc.label, text.length + pendingIndentation);
			}
			commands.push({ doc: doc.contents, indentation, flat });
		} else if (doc.type === "indent") {
			commands.push({
				doc: doc.contents,
				indentation: indentation + size,
				flat
			});
		} else {
			const candidate = { doc: doc.contents, indentation, flat: true };
			commands.push({
				...candidate,
				flat: flat || fits(width - column, commands, candidate)
			});
		}
	}
	return text;
};

module.exports = { group, hardline, indent, label, line, printDoc, softline };
