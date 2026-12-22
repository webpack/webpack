/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const memoize = require("./memoize");

// the syntax entry points load this file but never read a `data:` URL as text or a filename
const getNodeApi = memoize(() => require("./nodeApi"));
const getPath = memoize(() => require("./path").path);

/** @import { DeferredWrite } from "./SourceProcessor.js" */

// data URL scheme: "data:text/javascript;charset=utf-8;base64,some-string"
// https://www.ietf.org/rfc/rfc2397.txt
const URIRegEx = /^data:([^;,]+)?((?:;[^;,]+)*?)(?:;(base64)?)?,(.*)$/i;

/**
 * Decode a payload's percent-escapes the way the URL parser does: a `%` and two
 * hex digits is the byte they name, and any other `%` is itself.
 * @param {string} payload the payload as written
 * @returns {Buffer} the bytes it names
 */
const percentDecode = (payload) => {
	const input = Buffer.from(payload, "utf8");
	const output = Buffer.allocUnsafe(input.length);
	let length = 0;
	for (let i = 0; i < input.length; i++) {
		const byte = input[i];
		if (byte === 0x25 && i + 2 < input.length) {
			const digits = String.fromCharCode(input[i + 1], input[i + 2]);
			if (/^[0-9a-f]{2}$/i.test(digits)) {
				output[length++] = Number.parseInt(digits, 16);
				i += 2;
				continue;
			}
		}
		output[length++] = byte;
	}
	return output.subarray(0, length);
};

/**
 * Decodes the provided uri.
 * @param {string} uri data URI
 * @param {boolean=} asText true to read the payload as text, returned as UTF-8
 * @returns {Buffer | null} decoded data
 */
const decodeDataURI = (uri, asText) => {
	const match = URIRegEx.exec(uri);
	if (!match) return null;

	const isBase64 = match[3];
	const body = match[4];

	// A `%` that starts no escape, as in `width="100%"`, is kept as written; a
	// base64 payload is percent-decoded first, as the Fetch standard does.
	const bytes = isBase64
		? Buffer.from(percentDecode(body).toString("latin1"), "base64")
		: percentDecode(body);
	if (!asText || !namesForeignCharset(match[2] || "")) return bytes;
	/** @type {string} */
	let text;
	try {
		text = new (getNodeApi().TextDecoder)(charsetOf(match[2])).decode(bytes);
	} catch (_err) {
		// a charset the runtime cannot decode is read as UTF-8, as before
		return bytes;
	}
	return Buffer.from(text, "utf8");
};

/**
 * A `data:` URI split into the parts a caller has to put back together.
 * `parameters` is every `;...` after the media type (`;base64` included) and
 * `payload` the text after the comma, both in the form they were written;
 * `fragment` is the `#...` `readEmbeddedDataURI` took off the payload.
 * @typedef {{ mediaType: string, parameters: string, base64: boolean, payload: string, fragment?: string }} ParsedDataURI
 */

// `URIRegEx`'s `.` stops at a newline, which a raw `<svg>` payload carries, and
// its optional `base64` group reads `;charset=utf8` as one. This is the strict
// split a rewriter needs; that one stays as the matcher for module requests.
const STRICT_URI_REGEXP = /^data:([^,;]*)((?:;[^,;]*)*),([\s\S]*)$/i;
// The flag as the Fetch standard's `data:` URL processor reads it: spaces may
// stand around it; the URL parser has already dropped every tab and newline and
// percent-encoded a form feed.
const BASE64_FLAG_REGEXP = /; *base64 *$/i;
const URL_STRIPPED_REGEXP = /[\t\n\r]/g;
// What a payload cut short at a raw `#`, as in `fill="#f00"`, goes on with,
// written as is or percent-encoded
const PAYLOAD_REST_REGEXP = /["'<>{}]|%(?:2[27]|3[ce]|7[bd])/i;
// A fragment that is not an element id: `svgView(...)`, `xywh=...`
const NOT_AN_ID_REGEXP = /[(=]/;

const JSON_TYPE = /** @type {const} */ ("json");
const SVG_TYPE = /** @type {const} */ ("svg");
const CSS_TYPE = "css";
const HTML_TYPE = "html";
const JAVASCRIPT_TYPE = "javascript";
// A stylesheet whose text sits inside another document, read in that document's
// encoding rather than as a file of its own, so it never declares `@charset`.
const EMBEDDED_STYLESHEET = /** @type {const} */ ("embedded-stylesheet");

/**
 * Every language `languageOfMediaType` can name, for a consumer that has to say
 * up front which of them it handles. Stated here rather than at each such
 * consumer: adding one below adds it to every ability that names this.
 * @type {string[]}
 */
const EMBEDDED_LANGUAGES = [
	SVG_TYPE,
	CSS_TYPE,
	HTML_TYPE,
	JSON_TYPE,
	JAVASCRIPT_TYPE
];

/**
 * The language name a media type carries, for a consumer that dispatches on it
 * - a `renderEmbeddedSource` renderer today. Not a grammar table read out of a
 * dataset: it is the handful of essences webpack itself has a notion of, so an
 * unknown one declines rather than guessing. The `+json` structured suffix is
 * read off the subtype.
 * @param {string} mediaType a media type, e.g. `image/svg+xml`
 * @returns {string | undefined} the language, or undefined when it names none
 */
const languageOfMediaType = (mediaType) => {
	const essence = mediaType.toLowerCase().trim();
	if (essence === "") return undefined;
	if (essence === "image/svg+xml") return SVG_TYPE;
	if (essence === "text/css") return CSS_TYPE;
	if (essence === "text/html") return HTML_TYPE;
	if (essence === "application/json" || essence.endsWith("+json")) {
		return JSON_TYPE;
	}
	if (/^(?:text|application)\/(?:x-)?(?:ecma|java)script$/.test(essence)) {
		return JAVASCRIPT_TYPE;
	}
	return undefined;
};

const getMimeTypes = memoize(() => require("./mimeTypes"));

/**
 * The language a file's name says it holds, for a module that embeds the file's
 * text rather than a `data:` URI - the same question `languageOfMediaType`
 * answers, read off the extension through webpack's own mime lookup.
 * @param {string | null} filename the file's name, or null when it has none
 * @returns {string | undefined} the language, or undefined when it names none
 */
const languageOfFilename = (filename) => {
	if (!filename) return undefined;
	const mediaType = getMimeTypes().lookup(getPath().extname(filename));
	return typeof mediaType === "string"
		? languageOfMediaType(mediaType)
		: undefined;
};

/**
 * Split a `data:` URI, or `null` when it is not one.
 * @param {string} uri the URI, unquoted and unescaped
 * @returns {ParsedDataURI | null} its parts
 */
const parseDataURI = (uri) => {
	const match = STRICT_URI_REGEXP.exec(uri);
	if (match === null) return null;
	return {
		mediaType: match[1],
		parameters: match[2],
		base64: BASE64_FLAG_REGEXP.test(match[2].replace(URL_STRIPPED_REGEXP, "")),
		payload: match[3],
		fragment: undefined
	};
};

/**
 * The first valid `charset` the parameters name, read as the MIME Sniffing
 * standard's "parse a MIME type" reads parameters.
 * @param {string} parameters a `data:` URL's parameters, each after its `;`
 * @returns {string | undefined} the charset, or undefined when none is named
 */
const charsetOf = (parameters) => {
	// As the URL parser leaves them: a control or non-ASCII character is escaped.
	const input = parameters
		.replace(URL_STRIPPED_REGEXP, "")
		.replace(/[^\u0020-\u007E]/g, (char) => `%${char.charCodeAt(0)}`);
	let pos = 0;
	while (pos < input.length) {
		// Past the `;` and the spaces after it.
		pos++;
		while (input[pos] === " ") pos++;
		let end = pos;
		while (end < input.length && input[end] !== ";" && input[end] !== "=") {
			end++;
		}
		const name = input.slice(pos, end).toLowerCase();
		pos = end;
		if (pos >= input.length) break;
		if (input[pos] === ";") continue;
		pos++;
		let value = "";
		if (input[pos] === '"') {
			// A quoted string runs to its closing quote; `\` escapes one character.
			for (pos++; pos < input.length && input[pos] !== '"'; pos++) {
				if (input[pos] === "\\" && pos + 1 < input.length) pos++;
				value += input[pos];
			}
			while (pos < input.length && input[pos] !== ";") pos++;
		} else {
			end = input.indexOf(";", pos);
			if (end === -1) end = input.length;
			value = input.slice(pos, end).replace(/ +$/, "");
			pos = end;
			if (value === "") continue;
		}
		if (name === "charset") return value;
	}
};

/**
 * Whether the parameters name a charset other than UTF-8, whose bytes this
 * cannot read back as text.
 * @param {string} parameters a `data:` URL's parameters, each after its `;`
 * @returns {boolean} true when the payload is in another charset
 */
const namesForeignCharset = (parameters) => {
	const charset = charsetOf(parameters);
	return charset !== undefined && !/^(?:utf-?8|us-ascii)$/i.test(charset);
};

/**
 * The payload as text, or `null` when reading it would not round-trip. A raw
 * `#` is read as content, as webpack's own `data:` modules read it, so a
 * rebuilt URI escapes it rather than cutting the payload short.
 * @param {ParsedDataURI} parsed the split URI
 * @returns {string | null} the payload as text
 */
const decodeDataURIPayload = (parsed) => {
	if (namesForeignCharset(parsed.parameters)) return null;
	if (!parsed.base64) {
		const { payload } = parsed;
		if (!payload.includes("%")) return payload;
		const bytes = percentDecode(payload);
		const text = bytes.toString("utf8");
		// Bytes that are no UTF-8 text are not written back as the same bytes.
		return Buffer.from(text, "utf8").equals(bytes) ? text : null;
	}
	// Decoding is lenient rather than throwing, so garbage decodes to something
	// that does not round-trip, which is the same answer: leave it alone.
	const text = Buffer.from(parsed.payload, "base64").toString("utf8");
	return Buffer.from(text, "utf8").toString("base64") === parsed.payload
		? text
		: null;
};

/**
 * A `data:` URI's payload as text, for a caller that will render it, with the
 * language its media type names. `null` when there is nothing to offer: not a
 * `data:` URI, a media type naming no language, a payload that would not
 * round-trip, or a raw `#` the payload goes on after, which a browser cuts.
 * @param {string} uri the URI, unquoted and unescaped
 * @returns {{ parsed: ParsedDataURI, type: string, payload: string } | null} what it holds, or null
 */
const readEmbeddedDataURI = (uri) => {
	const hash = uri.indexOf("#");
	const parsed = parseDataURI(hash === -1 ? uri : uri.slice(0, hash));
	if (parsed === null) return null;
	if (hash !== -1) {
		const fragment = uri.slice(hash);
		if (!parsed.base64 && PAYLOAD_REST_REGEXP.test(fragment)) return null;
		parsed.fragment = fragment;
	}
	const type = languageOfMediaType(parsed.mediaType);
	if (type === undefined) return null;
	const payload = decodeDataURIPayload(parsed);
	if (payload === null || payload === "") return null;
	return { parsed, type, payload };
};

/**
 * Escape a payload for a `data:` URI written without `base64`, touching only
 * what would change what the URI means. The host's own quoting is the caller's.
 * @param {string} text the payload as text
 * @returns {string} the escaped payload
 */
const encodeDataURIPayload = (text) => {
	// WHY: `%` starts an escape and `#` a fragment. The URL parser drops every
	// tab and newline and strips C0 controls and spaces off the end, so those
	// are escaped too, or the payload read back is not the one written.
	let trailing = text.length;
	while (trailing > 0 && text.charCodeAt(trailing - 1) === 0x20) trailing--;
	let out = "";
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		const c = text.charCodeAt(i);
		if (c > 0x20 && c !== 0x7f && c !== 0x25 && c !== 0x23) continue;
		if (c === 0x20 && i < trailing) continue;
		out += `${text.slice(start, i)}%${c < 0x10 ? "0" : ""}${c
			.toString(16)
			.toUpperCase()}`;
		start = i + 1;
	}
	return start === 0 ? text : out + text.slice(start);
};

/**
 * Whether an SVG document still declares an element id.
 * @param {string} text the SVG document
 * @param {string} id the id
 * @returns {boolean} true when an `id` attribute holds it
 */
const declaresId = (text, id) => {
	for (const quote of ['"', "'"]) {
		const attribute = `id=${quote}${id}${quote}`;
		let index = text.indexOf(attribute);
		while (index > 0) {
			const before = text.charCodeAt(index - 1);
			// space, tab, newline or carriage return
			if (before === 32 || before === 9 || before === 10 || before === 13) {
				return true;
			}
			index = text.indexOf(attribute, index + 1);
		}
	}
	return false;
};

/**
 * Rebuild a `data:` URI around a new payload, in the form it was written in.
 * An SVG whose new payload lost the id its fragment names keeps the old one.
 * @param {ParsedDataURI} parsed the split URI
 * @param {string} text the new payload as text
 * @returns {string} the rebuilt URI
 */
const buildDataURI = (parsed, text) => {
	// A `;charset=` names how the payload decodes, so it is kept as written.
	const head = `data:${parsed.mediaType}${parsed.parameters},`;
	const { fragment } = parsed;
	if (
		fragment !== undefined &&
		languageOfMediaType(parsed.mediaType) === SVG_TYPE &&
		!NOT_AN_ID_REGEXP.test(fragment) &&
		!declaresId(text, fragment.slice(1))
	) {
		return `${head}${parsed.payload}${fragment}`;
	}
	const payload = parsed.base64
		? Buffer.from(text, "utf8").toString("base64")
		: encodeDataURIPayload(text);
	return `${head}${payload}${parsed.fragment || ""}`;
};

/**
 * The minified text a renderer answered with, for one that may answer with a
 * whole result instead. `undefined` is a renderer that declined.
 * @param {string | { code?: string } | undefined} answer what it answered
 * @returns {string | undefined} the text, or undefined
 */
const embeddedText = (answer) =>
	answer === undefined || typeof answer === "string" ? answer : answer.code;

/**
 * Everything a run's renderers reported, in the shape a minifier returns -
 * an empty list is left off, so a run nothing was reported over is exactly
 * what it always was.
 * @param {{ warnings?: (Error | string)[], errors?: (Error | string)[] }[]} reported what each answered with
 * @returns {{ warnings?: (Error | string)[], errors?: (Error | string)[] }} the collected diagnostics
 */
const collectEmbeddedDiagnostics = (reported) => {
	/** @type {(Error | string)[]} */
	const warnings = [];
	/** @type {(Error | string)[]} */
	const errors = [];

	for (const entry of reported) {
		if (entry.warnings !== undefined) warnings.push(...entry.warnings);
		if (entry.errors !== undefined) errors.push(...entry.errors);
	}

	/** @type {{ warnings?: (Error | string)[], errors?: (Error | string)[] }} */
	const out = {};

	if (warnings.length !== 0) out.warnings = warnings;
	if (errors.length !== 0) out.errors = errors;

	return out;
};

/**
 * One embedded body a print offered but could not wait for, and the text to
 * print around the answer once it is in: {@link import("./SourceProcessor").DeferredWrite},
 * plus what the grammar has to say about what it offered. `as` names which of
 * that language's productions the body is, where it has more than one - an HTML
 * `style=""` is `"block-contents"` rather than a whole stylesheet, and a
 * `<style>` is `"embedded-stylesheet"`.
 * @typedef {DeferredWrite & EmbeddedPrintInfo} DeferredEmbeddedSource
 */

/**
 * The language, grammar and layout of an embedded body. Older callers omit
 * layout settings; their renderer continues to minify.
 * @typedef {object} EmbeddedPrintInfo
 * @property {string} type the embedded language
 * @property {string} hostType the containing language
 * @property {string=} as the embedded grammar production
 * @property {("minify" | "beautify")=} mode the containing print's mode
 * @property {number=} printWidth preferred embedded line width
 * @property {number=} tabWidth spaces per indentation level
 * @property {number=} initialIndent spaces before generated lines inside the host
 */

/**
 * What a renderer made of one embedded body: the minified text, and anything it
 * has to report about it. A bare string is the text alone.
 * @typedef {{ code?: string, warnings?: (Error | string)[], errors?: (Error | string)[] }} EmbeddedSourceResult
 */

/**
 * Ask a renderer for one embedded body and keep what it reported. Anything it
 * throws is a renderer that did not answer rather than an asset that fails to
 * serialize: the rest of the print stands, the body is spelled as an untapped
 * run spells it, and why it was is not lost.
 * @param {(source: string, info: EmbeddedPrintInfo) => Promise<string | EmbeddedSourceResult | undefined> | string | EmbeddedSourceResult | undefined} render the caller's renderer
 * @param {EmbeddedPrintInfo & { source: string }} hole the body to offer
 * @param {EmbeddedSourceResult[]} reported collects what each says about them
 * @returns {Promise<string | EmbeddedSourceResult | undefined>} what it answered, or undefined where it declined or threw
 */
const askEmbeddedRenderer = async (render, hole, reported) => {
	const {
		source,
		type,
		hostType,
		as,
		mode,
		printWidth,
		tabWidth,
		initialIndent
	} = hole;

	try {
		const answer = await render(source, {
			type,
			hostType,
			...(as !== undefined && { as }),
			...(mode !== undefined && { mode }),
			...(printWidth !== undefined && { printWidth }),
			...(tabWidth !== undefined && { tabWidth }),
			...(initialIndent !== undefined && { initialIndent })
		});

		if (
			answer !== undefined &&
			typeof answer !== "string" &&
			(answer.warnings !== undefined || answer.errors !== undefined)
		) {
			reported.push(answer);
		}

		return answer;
	} catch (error) {
		reported.push({ errors: [/** @type {Error} */ (error)] });
		return undefined;
	}
};

module.exports = {
	EMBEDDED_LANGUAGES,
	EMBEDDED_STYLESHEET,
	JSON_TYPE,
	SVG_TYPE,
	URIRegEx,
	askEmbeddedRenderer,
	buildDataURI,
	collectEmbeddedDiagnostics,
	decodeDataURI,
	decodeDataURIPayload,
	embeddedText,
	encodeDataURIPayload,
	languageOfFilename,
	languageOfMediaType,
	parseDataURI,
	percentDecode,
	readEmbeddedDataURI
};
