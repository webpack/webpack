"use strict";

// String constants, typed as `Readonly` literals, and a constant no program
// reads, refused only where it is read.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/** @type {Readonly<"css">} */
const CSS = "css";

/** @type {Readonly<"html">} */
const HTML = "html";

/** @type {Readonly<"html">} */
const MARKUP = HTML;

/** @type {ReadonlySet<"css" | "html">} */
const KINDS = new Set([CSS, MARKUP]);

/** @type {i32} */
const UNREAD = Math.random();

module.exports = { CSS, KINDS, MARKUP, UNREAD };
