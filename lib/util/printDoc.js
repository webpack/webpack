/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @typedef {string | DocArray | ContainerDoc | LineDoc | LabelDoc | IfBreakDoc | FillDoc | LineSuffixDoc | BoundaryDoc | BreakParentDoc} Doc */
/** @typedef {{ [index: number]: Doc, length: number }} DocArray */
/**
 * @typedef {object} ContainerDoc
 * @property {"group" | "indent"} type the layout command
 * @property {Doc} contents the nested document
 * @property {symbol=} id the named group's identity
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
/** @typedef {{ doc: Doc, indentation: number, flat: boolean, position?: number }} Command */
/** @typedef {{ type: "if-break", breakContents: Doc, flatContents: Doc, groupId?: symbol }} IfBreakDoc */
/** @typedef {{ type: "fill", parts: DocArray }} FillDoc */
/** @typedef {{ type: "line-suffix", contents: Doc }} LineSuffixDoc */
/** @typedef {{ type: "line-suffix-boundary" }} BoundaryDoc */
/** @typedef {{ type: "break-parent" }} BreakParentDoc */
/** @typedef {{ id?: symbol }} GroupOptions */
/** @typedef {{ group: Doc, depth: number, remaining: number }} OpenGroup */

/** @type {Doc} A space when flat, a line break when its group breaks. */
const line = { type: "line", kind: "normal" };
/** @type {Doc} Nothing when flat, a line break when its group breaks. */
const softline = { type: "line", kind: "soft" };
/** @type {Doc} A line break in every layout. */
const hardline = { type: "line", kind: "hard" };
/** @type {Doc} Flush trailing comments before leaving a containing expression. */
const lineSuffixBoundary = { type: "line-suffix-boundary" };
/** @type {Doc} Nothing, but every group holding it breaks. */
const breakParent = { type: "break-parent" };

/**
 * @param {Doc} contents the document
 * @param {GroupOptions=} options the group's identity
 * @returns {Doc} a document flattened together when it fits
 */
const group = (contents, options = {}) => ({
	type: "group",
	contents,
	id: options.id
});

/**
 * @param {Doc} breakContents contents when the group breaks
 * @param {Doc=} flatContents contents when the group stays flat
 * @param {{ groupId?: symbol }=} options a containing or already printed group
 * @returns {Doc} contents selected by a group's layout
 */
const ifBreak = (breakContents, flatContents = "", options = {}) => ({
	type: "if-break",
	breakContents,
	flatContents,
	groupId: options.groupId
});

/**
 * @param {Doc} separator the separator
 * @param {Doc[]} documents the documents
 * @returns {Doc[]} documents separated without flattening their contents
 */
const join = (separator, documents) => {
	/** @type {Doc[]} */
	const parts = [];
	for (let i = 0; i < documents.length; i++) {
		if (i !== 0) parts.push(separator);
		parts.push(documents[i]);
	}
	return parts;
};

/**
 * @param {Doc[]} parts alternating content and separators, each a line that may be indented, follow text or stand in an `ifBreak`
 * @returns {Doc} a list packed one line at a time
 */
const fill = (parts) => {
	if (parts.length !== 0 && parts.length % 2 === 0) {
		throw new TypeError("A fill must end with content");
	}
	for (let i = 1; i < parts.length; i += 2) {
		let separator = parts[i];
		while (typeof separator !== "string") {
			if ("length" in separator) {
				separator =
					separator.length === 0 ? "" : separator[separator.length - 1];
			} else if (separator.type === "indent") {
				separator = separator.contents;
			} else if (separator.type === "if-break") {
				separator = separator.breakContents;
			} else {
				break;
			}
		}
		if (
			typeof separator === "string" ||
			"length" in separator ||
			separator.type !== "line"
		) {
			throw new TypeError("A fill separator must be a line document");
		}
	}
	return { type: "fill", parts };
};

/**
 * @param {Doc} contents trailing contents
 * @returns {Doc} contents deferred until a line boundary or end of output
 */
const lineSuffix = (contents) => ({ type: "line-suffix", contents });

/**
 * @param {Doc} document a suffix to inspect without rendering it
 * @returns {boolean} whether it has no output or position effects
 */
const isEmpty = (document) => {
	const pending = [document];
	while (pending.length !== 0) {
		const doc = /** @type {Doc} */ (pending.pop());
		if (typeof doc === "string") {
			if (doc !== "") return false;
		} else if ("length" in doc) {
			for (let i = 0; i < doc.length; i++) pending.push(doc[i]);
		} else if (
			doc.type === "group" ||
			doc.type === "indent" ||
			doc.type === "line-suffix"
		) {
			if (doc.type === "group" && doc.id !== undefined) return false;
			pending.push(doc.contents);
		} else if (doc.type === "fill") {
			pending.push(doc.parts);
		} else {
			return false;
		}
	}
	return true;
};

/**
 * @param {IfBreakDoc} doc the conditional contents
 * @param {boolean} flat the current mode
 * @param {Map<symbol, boolean>} groups known group modes
 * @param {boolean=} fitting whether unmeasured groups may still stay flat
 * @param {Set<symbol>=} proposedGroups groups flattened by the current trial
 * @returns {Doc} the selected contents
 */
const selectContents = (doc, flat, groups, fitting, proposedGroups) => {
	const mode =
		doc.groupId === undefined
			? flat
			: proposedGroups !== undefined && proposedGroups.has(doc.groupId)
				? true
				: groups.get(doc.groupId);
	if (mode === undefined && fitting) return doc.flatContents;
	if (mode === undefined) throw new Error("Unknown document group");
	return mode ? doc.flatContents : doc.breakContents;
};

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
 * @param {Map<symbol, boolean>} groups known group modes
 * @param {boolean} hasSuffix whether a trailing comment is waiting
 * @param {Map<Doc, number>} widths by group, the columns it is known to take at least, which a failed test adds to
 * @returns {boolean} whether the layout fits
 */
const fits = (remaining, commands, candidate, groups, hasSuffix, widths) => {
	/** @type {Doc[]} */
	const pending = [];
	// The groups around what is measured, outermost first.
	/** @type {OpenGroup[]} */
	const open = [];
	// Whether what is measured may read otherwise once another group is laid out.
	let depends = false;
	/** @type {Set<symbol> | undefined} */
	let proposedGroups;
	let next = commands.length;
	let flat = candidate.flat;
	while (remaining >= 0 && (pending.length !== 0 || next >= 0)) {
		/** @type {Doc} */
		let doc;
		let position = 0;
		if (pending.length === 0) {
			const command = next === commands.length ? candidate : commands[next];
			next--;
			doc = command.doc;
			flat = command.flat;
			position = command.position || 0;
		} else {
			doc = /** @type {Doc} */ (pending.pop());
			// A group is left once what waits behind it is read.
			while (
				open.length !== 0 &&
				open[open.length - 1].depth > pending.length
			) {
				open.pop();
			}
		}
		if (typeof doc === "string") {
			const end = doc.search(/[\r\n\u2028\u2029]/);
			if (end !== -1) return end <= remaining;
			remaining -= doc.length;
		} else if ("length" in doc) {
			for (let i = doc.length - 1; i >= 0; i--) {
				pending.push(doc[i]);
			}
		} else if (doc.type === "line") {
			if (!flat) return true;
			if (doc.kind === "hard") return false;
			if (doc.kind === "normal") remaining--;
		} else if (doc.type === "if-break") {
			if (doc.groupId !== undefined) depends = true;
			pending.push(selectContents(doc, flat, groups, true, proposedGroups));
		} else if (doc.type === "fill") {
			for (let i = doc.parts.length - 1; i >= position; i--) {
				pending.push(doc.parts[i]);
			}
		} else if (doc.type === "line-suffix") {
			if (!isEmpty(doc.contents)) hasSuffix = true;
		} else if (doc.type === "line-suffix-boundary") {
			if (hasSuffix) return false;
		} else if (doc.type === "break-parent") {
			if (flat) return false;
		} else {
			if (doc.type === "group" && doc.id !== undefined && flat) {
				if (proposedGroups === undefined) proposedGroups = new Set();
				proposedGroups.add(doc.id);
			}
			if (doc.type === "group") {
				open.push({ group: doc, depth: pending.length, remaining });
			}
			pending.push(doc.contents);
		}
	}
	if (remaining >= 0) return true;
	// Each group it ran out of columns in is too wide as well, so a deep nesting
	// is measured once and not again from every group in it.
	if (!depends && next >= commands.length - 1) {
		for (const { group, remaining: before } of open) {
			widths.set(group, before - remaining);
		}
	}
	return false;
};

/**
 * What `fits` may not reach, as it stops at a line break inside a string.
 * @param {Doc} document a document that fits flat
 * @param {Map<symbol, boolean>} groups known group modes
 * @returns {boolean} whether a `breakParent` in it breaks it all the same
 */
const isForcedToBreak = (document, groups) => {
	const pending = [document];
	/** @type {Set<symbol>} */
	const proposedGroups = new Set();
	while (pending.length !== 0) {
		const doc = /** @type {Doc} */ (pending.pop());
		if (typeof doc === "string") continue;
		if ("length" in doc) {
			for (let i = doc.length - 1; i >= 0; i--) pending.push(doc[i]);
		} else if (doc.type === "break-parent") {
			return true;
		} else if (doc.type === "if-break") {
			pending.push(selectContents(doc, true, groups, true, proposedGroups));
		} else if (doc.type === "fill") {
			pending.push(doc.parts);
		} else if ("contents" in doc) {
			if (doc.type === "group" && doc.id !== undefined) {
				proposedGroups.add(doc.id);
			}
			pending.push(doc.contents);
		}
	}
	return false;
};

/**
 * Render fixed text and required breaks without layout command allocation.
 * @param {Doc} document the document
 * @returns {string | undefined} its text, or undefined when layout is required
 */
const printLiteralDoc = (document) => {
	const pending = [document];
	let text = "";
	while (pending.length !== 0) {
		const doc = /** @type {Doc} */ (pending.pop());
		if (typeof doc === "string") {
			text += doc;
		} else if ("length" in doc) {
			for (let i = doc.length - 1; i >= 0; i--) pending.push(doc[i]);
		} else if (doc.type === "line" && doc.kind === "hard") {
			text += "\n";
		} else {
			return undefined;
		}
	}
	return text;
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
	if (typeof document === "string" && initial === 0) return document;
	if (initial === 0 && options.onLabel === undefined) {
		const literal = printLiteralDoc(document);
		if (literal !== undefined) return literal;
	}
	/** @type {Command[]} */
	const commands = [{ doc: document, indentation: initial, flat: false }];
	/** @type {Map<symbol, boolean>} */
	const groups = new Map();
	/** @type {Map<Doc, number>} */
	const widths = new Map();
	/** @type {Command[]} */
	const suffixes = [];
	let text = "";
	let column = initial;
	let pendingIndentation = initial;
	while (commands.length !== 0 || suffixes.length !== 0) {
		if (commands.length === 0) {
			for (let i = suffixes.length - 1; i >= 0; i--) commands.push(suffixes[i]);
			suffixes.length = 0;
		}
		const command = /** @type {Command} */ (commands.pop());
		const { doc, indentation, flat } = command;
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
				if (suffixes.length !== 0) {
					commands.push(command);
					for (let i = suffixes.length - 1; i >= 0; i--) {
						commands.push(suffixes[i]);
					}
					suffixes.length = 0;
					continue;
				}
				text += "\n";
				column = indentation;
				pendingIndentation = indentation;
			}
		} else if (doc.type === "if-break") {
			commands.push({
				doc: selectContents(doc, flat, groups),
				indentation,
				flat
			});
		} else if (doc.type === "line-suffix") {
			if (!isEmpty(doc.contents)) {
				suffixes.push({ doc: doc.contents, indentation, flat });
			}
		} else if (doc.type === "line-suffix-boundary") {
			if (suffixes.length !== 0) {
				commands.push({ doc: hardline, indentation, flat: false });
			}
		} else if (doc.type === "break-parent") {
			// The groups holding it broke as they were measured.
		} else if (doc.type === "fill") {
			const position = command.position || 0;
			if (position >= doc.parts.length) continue;
			const contents = doc.parts[position];
			const candidate = { doc: contents, indentation, flat: true };
			const contentFits =
				flat ||
				(fits(
					width - column,
					position + 1 < doc.parts.length ? [] : commands,
					candidate,
					groups,
					suffixes.length !== 0,
					widths
				) &&
					!isForcedToBreak(contents, groups));
			if (position + 1 < doc.parts.length) {
				const separator = doc.parts[position + 1];
				const pairFits =
					flat ||
					(contentFits &&
						fits(
							width - column,
							[],
							{
								doc: [contents, separator, doc.parts[position + 2]],
								indentation,
								flat: true
							},
							groups,
							suffixes.length !== 0,
							widths
						) &&
						!isForcedToBreak(doc.parts[position + 2], groups));
				commands.push({ doc, indentation, flat, position: position + 2 });
				commands.push({ doc: separator, indentation, flat: pairFits });
			}
			commands.push({ ...candidate, flat: contentFits });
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
			const known = widths.get(doc);
			const mode =
				flat ||
				((known === undefined || known <= width - column) &&
					fits(
						width - column,
						commands,
						{ ...candidate, doc },
						groups,
						suffixes.length !== 0,
						widths
					) &&
					!isForcedToBreak(doc, groups));
			if (doc.id !== undefined) groups.set(doc.id, mode);
			commands.push({
				...candidate,
				flat: mode
			});
		}
	}
	return text;
};

module.exports = {
	breakParent,
	fill,
	group,
	hardline,
	ifBreak,
	indent,
	join,
	label,
	line,
	lineSuffix,
	lineSuffixBoundary,
	printDoc,
	softline
};
