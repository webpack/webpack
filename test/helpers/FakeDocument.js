"use strict";

const fs = require("fs");
const path = require("path");
const { decodeUrlPath } = require("../harness/runner/RunnerHelpers");

// A minifier drops the quotes around a url where it can.
const IMPORT_URL = /@import url\((?:"([^"]*)"|'([^']*)'|([^"')\s]+))\);/g;
// Only CSS whitespace: a no-break space around a value is part of it.
const CSS_WHITESPACE_AROUND = /^[ \t\n\f\r]+|[ \t\n\f\r]+$/g;

/**
 * @param {string | undefined} double the url `"` quoted
 * @param {string | undefined} single the url `'` quoted
 * @param {string} bare the url unquoted
 * @returns {string} the url, whichever way it was written
 */
const importUrl = (double, single, bare) =>
	double !== undefined ? double : single !== undefined ? single : bare;

/**
 * @param {string} list a selector list
 * @returns {string[]} its selectors, split at commas outside strings and brackets
 */
const splitSelectorList = (list) => {
	/** @type {string[]} */
	const selectors = [];
	let depth = 0;
	/** @type {string | undefined} */
	let quote;
	let start = 0;
	for (let i = 0; i < list.length; i++) {
		const char = list[i];
		if (quote !== undefined) {
			if (char === "\\") i++;
			else if (char === quote) quote = undefined;
		} else if (char === '"' || char === "'") {
			quote = char;
		} else if (char === "(" || char === "[") {
			depth++;
		} else if (char === ")" || char === "]") {
			depth--;
		} else if (char === "," && depth === 0) {
			selectors.push(list.slice(start, i).trim());
			start = i + 1;
		}
	}
	selectors.push(list.slice(start).trim());
	return selectors;
};

/** @import { MutableToken } from "../../lib/css/syntax-tokenizer.js" */
/** @import syntax from "../../lib/html/syntax.js" */
/** @typedef {(property: string) => string | undefined} GetPropertyValue */
/** @typedef {{ [property: string]: string | GetPropertyValue | undefined, getPropertyValue: GetPropertyValue }} StyleDeclaration */
/** @typedef {{ selectorText: string | undefined, style: StyleDeclaration, cssText: string }} CssRule */
/** @typedef {{ type: string, target?: FakeElement }} FakeEvent */
/** @typedef {(event: FakeEvent) => void} EventHandler */

/**
 * @this {StyleDeclaration}
 * @param {string} property property
 * @returns {string | undefined} value
 */
function getPropertyValue(property) {
	// Declarations hold strings; only `getPropertyValue` itself is a function.
	return /** @type {string | undefined} */ (this[property]);
}

/** @type {typeof syntax | undefined} */
let htmlSyntax;

// Serialized without a closing tag, so `outerHTML` can round-trip them.
const VOID_ELEMENTS = new Set([
	"area",
	"base",
	"br",
	"col",
	"embed",
	"hr",
	"img",
	"input",
	"link",
	"meta",
	"source",
	"track",
	"wbr"
]);

/**
 * The top-level elements of an HTML fragment, each with its attributes and text.
 * Parsing goes through webpack's own HTML parser so this fake models no HTML
 * itself; a nested element is skipped by its range falling inside the last one
 * kept, and the implied `<html>` / `<head>` wrappers carry an empty range.
 * @param {string} html fragment source
 * @returns {{ tag: string, attributes: { name: string, value: string }[], text: string }[]} the fragment's top-level elements
 */
const parseFragment = (html) => {
	if (htmlSyntax === undefined) htmlSyntax = require("../../lib/html/syntax");
	const { SourceProcessor } = htmlSyntax;

	const { Field, NodeType } = require("../../lib/html/syntax-parser");

	/** @type {{ tag: string, attributes: { name: string, value: string }[], text: string }[]} */
	const elements = [];
	let lastEnd = 0;
	/** @type {{ tag: string, attributes: { name: string, value: string }[], text: string } | undefined} */
	let open;
	new SourceProcessor()
		.use({
			[NodeType.Element]: {
				enter: (path) => {
					const end = path.range()[1];
					if (end === 0 || path.range()[0] < lastEnd) return;
					lastEnd = end;
					open = {
						tag: path.name(),
						attributes: Array.from(
							{ length: path.fieldCount(Field.attributes) },
							(_, i) => {
								const attribute = path.field(i, Field.attributes);
								return {
									name: path.name(attribute),
									value: path.value(attribute)
								};
							}
						),
						text: ""
					};
					elements.push(open);
				},
				exit: () => {
					open = undefined;
				}
			},
			[NodeType.Text]: (path) => {
				if (open !== undefined) open.text += path.value();
			}
		})
		.process(html, {});
	return elements;
};

class FakeDocument {
	/**
	 * @param {string} basePath base path
	 */
	constructor(basePath) {
		this.head = this.createElement("head");
		this.body = this.createElement("body");
		this.baseURI = "https://test.cases/path/index.html";
		this.title = "";
		/** @type {Map<string, FakeElement[]>} */
		this._elementsByTagName = new Map([
			["head", [this.head]],
			["body", [this.body]]
		]);
		this._basePath = basePath;
		/** @type {undefined | ((src: string) => void)} */
		this.onScript = undefined;
	}

	/**
	 * @param {string} type element type
	 * @returns {FakeElement} element
	 */
	createElement(type) {
		return new FakeElement(this, type, this._basePath);
	}

	/**
	 * @param {FakeElement} element element
	 * @returns {void}
	 */
	_onElementAttached(element) {
		const type = element._type;
		let list = this._elementsByTagName.get(type);
		if (list === undefined) {
			list = [];
			this._elementsByTagName.set(type, list);
		}
		list.push(element);
	}

	/**
	 * @param {FakeElement} element element
	 * @returns {void}
	 */
	_onElementRemoved(element) {
		const type = element._type;
		const list = this._elementsByTagName.get(type);
		if (list === undefined) return;
		const idx = list.indexOf(element);
		if (idx >= 0) list.splice(idx, 1);
	}

	/**
	 * @param {string} name tag name
	 * @returns {FakeElement[]} elements
	 */
	getElementsByTagName(name) {
		return this._elementsByTagName.get(name) || [];
	}

	/**
	 * @param {string} selector selector
	 * @returns {FakeElement[]} matching elements
	 */
	querySelectorAll(selector) {
		// Simple selector support for common cases
		// Tag selector: "link", "script", etc.
		if (/^[a-zA-Z][a-zA-Z0-9-]*$/.test(selector)) {
			return this.getElementsByTagName(selector);
		}
		// Class selector: ".class"
		if (selector.startsWith(".")) {
			const className = selector.slice(1);
			/** @type {FakeElement[]} */
			const allElements = [];
			for (const elements of this._elementsByTagName.values()) {
				for (const element of elements) {
					if (element.getAttribute("class") === className) {
						allElements.push(element);
					}
				}
			}
			return allElements;
		}
		// ID selector: "#id"
		if (selector.startsWith("#")) {
			const id = selector.slice(1);
			for (const elements of this._elementsByTagName.values()) {
				for (const element of elements) {
					if (element.getAttribute("id") === id) {
						return [element];
					}
				}
			}
			return [];
		}
		// Attribute selector: "[attr]", "[attr=value]"
		if (selector.startsWith("[") && selector.endsWith("]")) {
			const attrSelector = selector.slice(1, -1);
			/** @type {FakeElement[]} */
			const allElements = [];
			if (attrSelector.includes("=")) {
				const [attr, value] = attrSelector
					.split("=")
					.map((s) => s.trim().replace(/^["']|["']$/g, ""));
				for (const elements of this._elementsByTagName.values()) {
					for (const element of elements) {
						if (element.getAttribute(attr) === value) {
							allElements.push(element);
						}
					}
				}
			} else {
				for (const elements of this._elementsByTagName.values()) {
					for (const element of elements) {
						if (element.getAttribute(attrSelector) !== undefined) {
							allElements.push(element);
						}
					}
				}
			}
			return allElements;
		}
		// Default: return empty array for unsupported selectors
		return [];
	}

	/**
	 * @param {FakeElement} element element
	 * @returns {StyleDeclaration} computed style
	 */
	getComputedStyle(element) {
		/** @type {StyleDeclaration} */
		const style = { getPropertyValue };
		const links = this.getElementsByTagName("link");
		for (const link of links) {
			if (!link.sheet) continue;
			for (const rule of link.sheet.cssRules) {
				if (
					rule.selectorText !== undefined &&
					splitSelectorList(rule.selectorText).includes(element._type)
				) {
					Object.assign(style, rule.style);
				}
			}
		}
		return style;
	}
}

class FakeElement {
	/**
	 * @param {FakeDocument} document owning document
	 * @param {string} type element type
	 * @param {string} basePath base path
	 */
	constructor(document, type, basePath) {
		this._document = document;
		this._type = type;
		/** @type {FakeElement[]} */
		this._children = [];
		/** @type {Record<string, string>} */
		this._attributes = Object.create(null);
		/** @type {string | undefined} */
		this._src = undefined;
		/** @type {string | undefined} */
		this._href = undefined;
		/** @type {FakeElement | undefined} */
		this.parentNode = undefined;
		this.sheet = type === "link" ? new FakeSheet(this, basePath) : undefined;
		this._textContent = "";
		this._innerHTML = "";
		/** @type {Map<string, EventHandler[]> | undefined} */
		this._eventListeners = undefined;
		/** @type {EventHandler | undefined} */
		this.onload = undefined;
	}

	get nodeName() {
		return this._type.toUpperCase();
	}

	get textContent() {
		return this._textContent;
	}

	// eslint-disable-next-line unicorn/prefer-default-parameters
	set textContent(value) {
		this._textContent = value || "";
	}

	get innerHTML() {
		return this._innerHTML;
	}

	set innerHTML(value) {
		this._innerHTML =
			value === undefined || value === null ? "" : String(value);
		// Kept verbatim above, since tests read the raw string back, and parsed into
		// children here for the HMR head reconciliation. Parsing registers nothing
		// document-wide: a `createElement` container is detached.
		for (const child of this._children) {
			this._document._onElementRemoved(child);
			child.parentNode = undefined;
		}
		this._children = [];
		for (const { tag, attributes, text } of parseFragment(this._innerHTML)) {
			const element = this._document.createElement(tag);
			for (const { name, value } of attributes) {
				element.setAttribute(name, value);
			}
			element.textContent = text;
			element.parentNode = this;
			this._children.push(element);
		}
	}

	get children() {
		return this._children;
	}

	get attributes() {
		return Object.keys(this._attributes).map((name) => ({
			name,
			value: this._attributes[name]
		}));
	}

	get outerHTML() {
		let html = `<${this._type}`;
		for (const { name, value } of this.attributes) {
			html += value === "" ? ` ${name}` : ` ${name}="${value}"`;
		}
		html += ">";
		if (VOID_ELEMENTS.has(this._type)) return html;
		return `${html}${this._textContent}</${this._type}>`;
	}

	/**
	 * @param {FakeElement} node node to attach
	 * @returns {void}
	 */
	_attach(node) {
		this._document._onElementAttached(node);
		this._children.push(node);
		node.parentNode = this;
	}

	/**
	 * @param {FakeElement} node node to load
	 * @returns {void}
	 */
	_load(node) {
		if (node._type === "link") {
			const timer = setTimeout(() => {
				const loadEvent = { type: "load", target: node };
				if (node.onload) node.onload(loadEvent);
				node._dispatchEvent(loadEvent);
			}, 10);
			// Don't let this cosmetic load timer keep the worker's event loop alive
			// past teardown (Deno's setTimeout returns a number, hence the guard).
			if (typeof timer.unref === "function") timer.unref();
		} else if (
			node._type === "script" &&
			node.src !== undefined &&
			this._document.onScript
		) {
			Promise.resolve().then(() => {
				/** @type {(src: string) => void} */
				(this._document.onScript)(/** @type {string} */ (node.src));
			});
		}
	}

	/**
	 * @param {FakeElement} node node to insert
	 * @param {FakeElement=} reference child to insert before (appends without one)
	 * @returns {void}
	 */
	insertBefore(node, reference) {
		const index = reference ? this._children.indexOf(reference) : -1;
		if (index === -1) {
			this._attach(node);
		} else {
			this._document._onElementAttached(node);
			this._children.splice(index, 0, node);
			node.parentNode = this;
		}
		this._load(node);
	}

	/**
	 * @param {FakeElement} node node to append
	 * @returns {void}
	 */
	appendChild(node) {
		this._attach(node);
		this._load(node);
	}

	/**
	 * @param {...FakeElement} nodes nodes to append, as `ParentNode.append()` does
	 * @returns {void}
	 */
	append(...nodes) {
		for (const node of nodes) this.appendChild(node);
	}

	/**
	 * Detaches the element from its parent, as `ChildNode.remove()` does.
	 * @returns {void}
	 */
	remove() {
		if (this.parentNode) this.parentNode.removeChild(this);
	}

	/**
	 * @param {FakeElement} node node to remove
	 * @returns {void}
	 */
	removeChild(node) {
		const idx = this._children.indexOf(node);
		if (idx >= 0) {
			this._children.splice(idx, 1);
			this._document._onElementRemoved(node);
			node.parentNode = undefined;
		}
	}

	/**
	 * @param {string} name attribute name
	 * @param {string} value attribute value
	 * @returns {void}
	 */
	setAttribute(name, value) {
		// Recorded raw for `outerHTML`; `href` / `src` additionally go through their
		// setters, which resolve the URL and no-op on the wrong element type.
		this._attributes[name] = value;
		if (name === "href") this.href = value;
		else if (name === "src") this.src = value;
	}

	/**
	 * @param {string} name attribute name
	 * @returns {void}
	 */
	removeAttribute(name) {
		delete this._attributes[name];
	}

	/**
	 * @param {string} name attribute name
	 * @returns {string | undefined} attribute value
	 */
	getAttribute(name) {
		if (this._type === "link" && name === "href") {
			return this.href;
		}

		return this._attributes[name];
	}

	/**
	 * @param {string} value raw url value
	 * @returns {string} resolved url
	 */
	_toRealUrl(value) {
		if (/^\//.test(value)) {
			return `https://test.cases${value}`;
		} else if (/^\.\.\//.test(value)) {
			return `https://test.cases${value.slice(2)}`;
		} else if (/^\.\//.test(value)) {
			return `https://test.cases/path${value.slice(1)}`;
		} else if (/^\w+:\/\//.test(value)) {
			return value;
		} else if (/^\/\//.test(value)) {
			return `https:${value}`;
		}

		return `https://test.cases/path/${value}`;
	}

	get type() {
		// A script reads an absent `type` as "", which the chunk loader matches
		if (this._type === "script") return this._attributes.type || "";
		return this._attributes.type;
	}

	set type(value) {
		this._attributes.type = value;
	}

	set src(value) {
		if (this._type === "script") {
			this._src = this._toRealUrl(/** @type {string} */ (value));
		}
	}

	get src() {
		return this._src;
	}

	set href(value) {
		if (this._type === "link") {
			this._href = this._toRealUrl(/** @type {string} */ (value));
			try {
				if (this.sheet) {
					this.sheet._css = this.sheet.css;
					this.sheet._cssRules = this.sheet.cssRules;
				}
			} catch (_error) {
				// Ignore error
			}
		}
	}

	get href() {
		return this._href;
	}

	get rel() {
		if (this._type === "link") {
			return this._attributes.rel || "stylesheet";
		}
		return this._attributes.rel;
	}

	set rel(value) {
		this._attributes.rel = value;
	}

	/**
	 * @param {string} event event name
	 * @param {EventHandler} handler handler
	 * @returns {void}
	 */
	addEventListener(event, handler) {
		if (!this._eventListeners) {
			this._eventListeners = new Map();
		}
		let handlers = this._eventListeners.get(event);
		if (handlers === undefined) {
			handlers = [];
			this._eventListeners.set(event, handlers);
		}
		handlers.push(handler);
	}

	/**
	 * @param {string} event event name
	 * @param {EventHandler} handler handler
	 * @returns {void}
	 */
	removeEventListener(event, handler) {
		if (!this._eventListeners) return;
		const handlers = this._eventListeners.get(event);
		if (!handlers) return;
		const index = handlers.indexOf(handler);
		if (index >= 0) {
			handlers.splice(index, 1);
		}
	}

	/**
	 * @param {FakeEvent} event event
	 * @returns {void}
	 */
	_dispatchEvent(event) {
		if (!this._eventListeners) return;
		const handlers = this._eventListeners.get(event.type);
		for (const handler of handlers || []) {
			handler(event);
		}
	}

	/**
	 * @param {boolean=} deep whether to deep-clone children
	 * @returns {FakeElement} cloned element
	 */
	cloneNode(deep = false) {
		const cloned = new FakeElement(
			this._document,
			this._type,
			this._document._basePath
		);

		// Copy attributes
		cloned._attributes = { ...this._attributes };

		// Copy src and href
		cloned._src = this._src;
		cloned._href = this._href;

		// For link elements, create a new sheet with the same href
		if (this._type === "link" && this.sheet) {
			cloned.sheet = new FakeSheet(cloned, this._document._basePath);
			if (this._href) {
				cloned.href = this._href;
			}
		}

		// Copy event handlers if they exist
		if (this.onload) {
			cloned.onload = this.onload;
		}
		// Copy event listeners
		if (this._eventListeners) {
			cloned._eventListeners = new Map();
			for (const [event, handlers] of this._eventListeners.entries()) {
				cloned._eventListeners.set(event, [...handlers]);
			}
		}

		// Deep clone children if requested
		if (deep) {
			for (const child of this._children) {
				const clonedChild = child.cloneNode(true);
				cloned.appendChild(clonedChild);
			}
		}

		return cloned;
	}
}

class FakeSheet {
	/**
	 * @param {FakeElement} element owning element
	 * @param {string} basePath base path
	 */
	constructor(element, basePath) {
		this._element = element;
		this._basePath = basePath;

		// We cannot lazily load file content in getter because in HMR scenarios,
		// the file path will have ?hmr=timestamp appended. If we load lazily,
		// we can only get the latest file content, and the previous content will be lost.
		/** @type {string | undefined} */
		this._css = undefined;
		/** @type {CssRule[] | undefined} */
		this._cssRules = undefined;
	}

	get css() {
		if (this._css) return this._css;
		let css = fs.readFileSync(
			path.resolve(
				this._basePath,
				decodeUrlPath(
					/** @type {string} */ (this._element.href)
						.replace(/^https:\/\/test\.cases\/path\//, "")
						.replace(/^https:\/\/example\.com\//, "")
						.split("?", 1)[0] // Remove query parameters (e.g., ?hmr=timestamp)
				)
			),
			"utf8"
		);

		css = css.replace(IMPORT_URL, (match, double, single, bare) => {
			const url = importUrl(double, single, bare);
			if (!/^https:\/\/test\.cases\/path\//.test(url)) {
				return match;
			}

			if (url.startsWith("#")) {
				return url;
			}

			return fs.readFileSync(
				path.resolve(
					this._basePath,
					url.replace(/^https:\/\/test\.cases\/path\//, "")
				),
				"utf8"
			);
		});

		return css;
	}

	get cssRules() {
		if (this._cssRules) return this._cssRules;

		const { TokenType, readToken } = require("../../lib/css/syntax-parser");

		/** @type {CssRule[]} */
		const rules = [];
		/** @type {StyleDeclaration} */
		let currentRule = { getPropertyValue };
		/** @type {string | undefined} */
		let selector;
		let last = 0;
		let ruleStart = 0; // Track the start of the current rule
		const processDeclaration = (/** @type {string} */ str) => {
			const colon = str.indexOf(":");
			if (colon > 0) {
				const property = str.slice(0, colon).trim();
				const value = str.slice(colon + 1).replace(CSS_WHITESPACE_AROUND, "");
				currentRule[property] = value;
			}
		};
		const href = /** @type {string} */ (this._element.href).split("?", 1)[0]; // Remove query parameters (e.g., ?hmr=timestamp)
		const filepath = /file:\/\//.test(href)
			? new URL(href)
			: path.resolve(
					this._basePath,
					decodeUrlPath(
						href
							.replace(/^https:\/\/test\.cases\/path\//, "")
							.replace(/^https:\/\/example\.com\/public\/path\//, "")
							.replace(/^https:\/\/example\.com\//, "")
					)
				);
		let css = fs.readFileSync(filepath, "utf8");
		css = css
			// Remove comments
			.replace(/\/\*[\s\S]*?\*\//g, "")
			.replace(IMPORT_URL, (match, double, single, bare) => {
				const url = importUrl(double, single, bare);
				if (!/^https:\/\/test\.cases\/path\//.test(url)) {
					return double !== undefined ? url : match;
				}

				if (url.startsWith("#")) {
					return url;
				}

				return fs.readFileSync(
					path.resolve(
						this._basePath,
						url.replace(/^https:\/\/test\.cases\/path\//, "")
					),
					"utf8"
				);
			});
		for (let pos = 0; ;) {
			const t = readToken(css, pos, /** @type {MutableToken} */ ({}));
			if (t === undefined) break;
			pos = t.end;
			if (t.type === TokenType.LeftCurlyBracket) {
				if (selector === undefined) {
					ruleStart = last; // Record the start of the rule (before the selector)
					selector = css.slice(last, t.start).trim();
					last = t.end;
				}
			} else if (t.type === TokenType.RightCurlyBracket) {
				processDeclaration(css.slice(last, t.start));
				rules.push({
					selectorText: selector,
					style: currentRule,
					cssText: css.slice(ruleStart, t.end).trim()
				});
				selector = undefined;
				currentRule = { getPropertyValue };
				last = t.end;
			} else if (t.type === TokenType.Semicolon) {
				processDeclaration(css.slice(last, t.start));
				last = t.end;
			}
		}
		return rules;
	}
}

/**
 * Fake CSSStyleSheet implementation for testing
 * Supports the Constructable Stylesheets API
 */
class CSSStyleSheet {
	constructor() {
		this._cssText = "";
		/** @type {CssRule[]} */
		this._cssRules = [];
	}

	/**
	 * Synchronously replace the stylesheet content
	 * @param {string} cssText CSS text content
	 */
	replaceSync(cssText) {
		this._cssText = cssText;
		this._parseCssRules(cssText);
	}

	/**
	 * Asynchronously replace the stylesheet content
	 * @param {string} cssText CSS text content
	 * @returns {Promise<CSSStyleSheet>} Promise that resolves to this stylesheet
	 */
	replace(cssText) {
		return Promise.resolve().then(() => {
			this.replaceSync(cssText);
			return this;
		});
	}

	/**
	 * Get the parsed CSS rules
	 * @returns {CssRule[]} Array of CSS rules
	 */
	get cssRules() {
		return this._cssRules;
	}

	/**
	 * Parse CSS text into rules
	 * @param {string} cssText CSS text to parse
	 */
	_parseCssRules(cssText) {
		const { TokenType, readToken } = require("../../lib/css/syntax-parser");

		/** @type {CssRule[]} */
		const rules = [];
		/** @type {StyleDeclaration} */
		let currentRule = { getPropertyValue };
		/** @type {string | undefined} */
		let selector;
		let last = 0;

		const processDeclaration = (/** @type {string} */ str) => {
			const colon = str.indexOf(":");
			if (colon > 0) {
				const property = str.slice(0, colon).trim();
				const value = str.slice(colon + 1).replace(CSS_WHITESPACE_AROUND, "");
				currentRule[property] = value;
			}
		};

		// Remove comments
		const cleanCss = cssText.replace(/\/\*[\s\S]*?\*\//g, "");

		let ruleStart = 0;

		for (let pos = 0; ;) {
			const t = readToken(cleanCss, pos, /** @type {MutableToken} */ ({}));
			if (t === undefined) break;
			pos = t.end;
			if (t.type === TokenType.LeftCurlyBracket) {
				if (selector === undefined) {
					selector = cleanCss.slice(last, t.start).trim();
					ruleStart = last;
					last = t.end;
				}
			} else if (t.type === TokenType.RightCurlyBracket) {
				processDeclaration(cleanCss.slice(last, t.start));
				last = t.end;

				// Generate cssText for the entire rule
				const ruleText = cleanCss.slice(ruleStart, t.end).trim();
				const cssText = `${selector} ${ruleText.slice(ruleText.indexOf("{"))}`;

				rules.push({
					selectorText: selector,
					style: currentRule,
					cssText
				});
				selector = undefined;
				currentRule = { getPropertyValue };
			} else if (t.type === TokenType.Semicolon) {
				processDeclaration(cleanCss.slice(last, t.start));
				last = t.end;
			}
		}

		this._cssRules = rules;
	}
}

FakeDocument.FakeSheet = FakeSheet;
FakeDocument.FakeElement = FakeDocument;
FakeDocument.CSSStyleSheet = CSSStyleSheet;

module.exports = FakeDocument;
