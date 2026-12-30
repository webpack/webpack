/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `url`: `URL` and `URLSearchParams` of the URL standard, and Node.js's own
 * older functions.
 */

const { makeError, wrongType } = require("./errors");
const { domainToAscii, domainToUnicode, readHost } = require("./hosts");
const legacy = require("./legacy-url");
const path = require("./path");
const { PLATFORM, askList, encode: toBytes } = require("./system");

const CUSTOM = Symbol.for("nodejs.util.inspect.custom");

/** @type {Record<string, string>} */
const PORTS = {
	"file:": "",
	"ftp:": "21",
	"http:": "80",
	"https:": "443",
	"ws:": "80",
	"wss:": "443"
};

// What each part of a URL escapes beside the controls and what is not ASCII.
const IN_FRAGMENT = ' "<>`';
const IN_QUERY = ' "#<>';
const IN_SPECIAL_QUERY = " \"#<>'";
const IN_PATH = ' "#<>?^`{}';
const IN_USER = ' "#<>?^`{}/:;=@[\\]|';

/**
 * @param {string} text a text
 * @param {string} escaped what is escaped of ASCII
 * @returns {string} it with percent signs
 */
const encode = (text, escaped) => {
	let result = "";
	for (const character of text) {
		const point = character.codePointAt(0);
		if (point > 0x1f && point < 0x7f && !escaped.includes(character)) {
			result += character;
			continue;
		}
		for (const byte of toBytes(character)) {
			result += `%${byte.toString(16).toUpperCase().padStart(2, "0")}`;
		}
	}
	return result;
};

/**
 * @param {string} text a text
 * @returns {string} it with its percent signs undone, as UTF-8
 */
const decode = (text) => {
	if (!text.includes("%")) return text;
	const bytes = toBytes(text);
	let length = 0;
	for (let i = 0; i < bytes.length; i++) {
		let byte = bytes[i];
		if (byte === 37 && i + 2 < bytes.length) {
			const digits = String.fromCharCode(bytes[i + 1], bytes[i + 2]);
			if (/^[\da-fA-F]{2}$/.test(digits)) {
				byte = Number.parseInt(digits, 16);
				i += 2;
			}
		}
		bytes[length++] = byte;
	}
	return runtime.readUtf8(bytes, 0, length, false);
};

/**
 * What a URL is made of, each part as it is shown but without the units that
 * separate it from the others.
 * @typedef {object} UrlRecord
 * @property {string} scheme its scheme with the colon
 * @property {string} username a name
 * @property {string} password a password
 * @property {string | null} host its host, `null` for none
 * @property {string} port its port, `""` for the scheme's own
 * @property {string[] | string} path the names of its path, or an opaque path
 * @property {string | null} query what follows `?`, `null` for none
 * @property {string | null} fragment what follows `#`, `null` for none
 */

const isSpecial = (/** @type {UrlRecord} */ url) =>
	Object.prototype.hasOwnProperty.call(PORTS, url.scheme);

const isDrive = (/** @type {string} */ text) => /^[a-zA-Z][:|]$/.test(text);

const isDot = (/** @type {string} */ text) => /^(?:\.|%2e)$/i.test(text);

const isTwoDots = (/** @type {string} */ text) => /^(?:\.|%2e){2}$/i.test(text);

/**
 * Takes the last name off a URL's path, unless it is the drive of a file.
 * @param {UrlRecord} url the URL
 * @returns {void}
 */
const shorten = (url) => {
	const names = /** @type {string[]} */ (url.path);
	if (
		url.scheme === "file:" &&
		names.length === 1 &&
		/^[a-zA-Z]:$/.test(names[0])
	) {
		return;
	}
	names.pop();
};

/**
 * Reads a path, from where it starts to the query or the fragment.
 * @param {UrlRecord} url the URL, its path the one it goes on from
 * @param {string} text the path as it is written
 * @returns {void}
 */
const readPath = (url, text) => {
	const special = isSpecial(url);
	const names = /** @type {string[]} */ (url.path);
	const parts = special ? text.split(/[/\\]/) : text.split("/");
	for (const [i, part] of parts.entries()) {
		const isLast = i === parts.length - 1;
		if (isTwoDots(part)) {
			shorten(url);
			if (isLast) names.push("");
		} else if (isDot(part)) {
			if (isLast) names.push("");
		} else if (url.scheme === "file:" && names.length === 0 && isDrive(part)) {
			names.push(`${part[0]}:`);
		} else {
			names.push(encode(part, IN_PATH));
		}
	}
};

/**
 * @param {UrlRecord} url the URL
 * @param {string} text what is between its scheme and its path
 * @returns {boolean} whether it names a machine
 */
const readAuthority = (url, text) => {
	const at = text.lastIndexOf("@");
	const machine = text.slice(at + 1);
	if (at !== -1) {
		const user = text.slice(0, at);
		const colon = user.indexOf(":");
		url.username = encode(colon === -1 ? user : user.slice(0, colon), IN_USER);
		url.password = colon === -1 ? "" : encode(user.slice(colon + 1), IN_USER);
		if (machine === "") return false;
	}
	const colon = /:[^\]]*$/.exec(machine);
	const host = colon === null ? machine : machine.slice(0, colon.index);
	if (host === "" && (isSpecial(url) || colon !== null)) return false;
	return (
		setHost(url, host) && (colon === null || setPort(url, colon[0].slice(1)))
	);
};

/**
 * @param {UrlRecord} url the URL
 * @param {string} text its host as it is written
 * @returns {boolean} whether it is one
 */
const setHost = (url, text) => {
	const host =
		text === "" && !isSpecial(url)
			? ""
			: readHost(text, isSpecial(url), decode, (item) => encode(item, ""));
	if (host === null) return false;
	url.host = host;
	return true;
};

/**
 * @param {UrlRecord} url the URL
 * @param {string} text its port as it is written
 * @returns {boolean} whether it is one
 */
const setPort = (url, text) => {
	if (!/^\d*$/.test(text) || Number(text) > 65535) return false;
	const port = text === "" ? "" : `${Number(text)}`;
	url.port = port === PORTS[url.scheme] ? "" : port;
	return true;
};

/**
 * @param {string} input a URL as it is written
 * @param {UrlRecord | null} base what it is relative to
 * @returns {UrlRecord | null} it, `null` when it is none
 */
const readUrl = (input, base) => {
	let rest = input
		.replace(/^[\0-\u0020]+|[\0-\u0020]+$/g, "")
		.replace(/[\t\n\r]/g, "");
	/** @type {UrlRecord} */
	const url = {
		scheme: "",
		username: "",
		password: "",
		host: null,
		port: "",
		path: [],
		query: null,
		fragment: null
	};
	const hash = rest.indexOf("#");
	if (hash !== -1) {
		url.fragment = encode(rest.slice(hash + 1), IN_FRAGMENT);
		rest = rest.slice(0, hash);
	}
	const scheme = /^[a-zA-Z][a-zA-Z\d+.-]*:/.exec(rest);
	if (scheme === null) {
		if (base === null) return null;
		if (typeof base.path === "string") {
			if (rest !== "" || hash === -1) return null;
			return { ...base, fragment: url.fragment };
		}
		url.scheme = base.scheme;
	} else {
		url.scheme = scheme[0].toLowerCase();
		rest = rest.slice(scheme[0].length);
	}
	const special = isSpecial(url);
	const question = rest.indexOf("?");
	if (question !== -1) {
		url.query = encode(
			rest.slice(question + 1),
			special ? IN_SPECIAL_QUERY : IN_QUERY
		);
		rest = rest.slice(0, question);
	}
	const isRelative =
		scheme === null ||
		(special &&
			base !== null &&
			base.scheme === url.scheme &&
			(url.scheme === "file:" || !/^[/\\]{2}/.test(rest)) &&
			(url.scheme === "file:" || !/^[/\\]{2}/.test(rest)));
	const slashes = special ? /^[/\\]*/ : /^\/*/;
	const count = slashes.exec(rest)[0].length;
	if (url.scheme === "file:") return readFileUrl(url, rest, count, base);
	if (isRelative && count < 2 && base !== null && Array.isArray(base.path)) {
		url.username = base.username;
		url.password = base.password;
		url.host = base.host;
		url.port = base.port;
		if (count === 1) {
			readPath(url, rest.slice(1));
			return url;
		}
		url.path = [...base.path];
		if (rest === "") {
			if (question === -1) url.query = base.query;
			return url;
		}
		shortenForName(url);
		readPath(url, rest);
		return url;
	}
	if (special || count >= 2) {
		// Any number of slashes starts a machine's name when the scheme has one.
		rest = rest.slice(special ? count : 2);
		const end = rest.search(special ? /[/\\]/ : /\//);
		const authority = end === -1 ? rest : rest.slice(0, end);
		if (!readAuthority(url, authority)) return null;
		if (end !== -1) readPath(url, rest.slice(end + 1));
		else if (special) readPath(url, "");
		return url;
	}
	if (count === 1) {
		readPath(url, rest.slice(1));
		return url;
	}
	url.path = encodeOpaque(rest, question !== -1 || hash !== -1);
	return url;
};

/**
 * @param {string} text an opaque path
 * @param {boolean} isFollowed whether a query or a fragment comes after it
 * @returns {string} it, a space before those escaped
 */
const encodeOpaque = (text, isFollowed) => {
	const encoded = encode(text, "");
	return isFollowed ? encoded.replace(/ $/, "%20") : encoded;
};

/**
 * @param {UrlRecord} url a URL whose path another one's name replaces the end of
 * @returns {void}
 */
const shortenForName = (url) => {
	/** @type {string[]} */ (url.path).pop();
};

/**
 * @param {UrlRecord} url a file's URL
 * @param {string} text what follows its scheme
 * @param {number} count how many slashes that starts with
 * @param {UrlRecord | null} base what it is relative to
 * @returns {UrlRecord | null} it, `null` when it is none
 */
const readFileUrl = (url, text, count, base) => {
	const parent = base !== null && base.scheme === "file:" ? base : null;
	url.host = "";
	if (count >= 2) {
		const rest = text.slice(2);
		const end = rest.search(/[/\\]/);
		const host = end === -1 ? rest : rest.slice(0, end);
		if (isDrive(host)) {
			readPath(url, rest);
			return url;
		}
		if (host !== "") {
			if (!setHost(url, host)) return null;
			if (url.host === "localhost") url.host = "";
		}
		readPath(url, end === -1 ? "" : rest.slice(end + 1));
		return url;
	}
	if (count === 1) {
		if (parent !== null) {
			url.host = parent.host;
			const [drive] = parent.path;
			if (
				!/^[/\\][a-zA-Z][:|](?:[/\\]|$)/.test(text) &&
				drive !== undefined &&
				/^[a-zA-Z]:$/.test(drive)
			) {
				/** @type {string[]} */ (url.path).push(drive);
			}
		}
		readPath(url, text.slice(1));
		return url;
	}
	if (parent === null) {
		readPath(url, text);
		return url;
	}
	url.host = parent.host;
	url.path = [...parent.path];
	if (text === "") {
		if (url.query === null) url.query = parent.query;
		return url;
	}
	if (/^[a-zA-Z][:|](?:[/\\]|$)/.test(text)) url.path = [];
	else shorten(url);
	readPath(url, text);
	return url;
};

const pathText = (/** @type {UrlRecord} */ url) =>
	typeof url.path === "string"
		? url.path
		: url.path.map((name) => `/${name}`).join("");

/**
 * @param {UrlRecord} url a URL
 * @returns {string} it as text
 */
const writeUrl = (url) => {
	let text = url.scheme;
	if (url.host !== null) {
		text += "//";
		if (url.username !== "" || url.password !== "") {
			text += url.username;
			if (url.password !== "") text += `:${url.password}`;
			text += "@";
		}
		text += url.host;
		if (url.port !== "") text += `:${url.port}`;
	} else if (
		typeof url.path !== "string" &&
		url.path.length > 1 &&
		url.path[0] === ""
	) {
		text += "/.";
	}
	text += pathText(url);
	if (url.query !== null) text += `?${url.query}`;
	if (url.fragment !== null) text += `#${url.fragment}`;
	return text;
};

/**
 * @param {string} text a name or a value of a query
 * @returns {string} it as forms are encoded
 */
const encodeForm = (text) => {
	let result = "";
	for (const byte of toBytes(text)) {
		const unit = String.fromCharCode(byte);
		if (/[\w*.-]/.test(unit)) result += unit;
		else if (unit === " ") result += "+";
		else result += `%${byte.toString(16).toUpperCase().padStart(2, "0")}`;
	}
	return result;
};

/**
 * @param {string} text a query without its `?`
 * @returns {[string, string][]} its names and values
 */
const readForm = (text) =>
	text
		.split("&")
		.filter((part) => part !== "")
		.map((part) => {
			const at = part.indexOf("=");
			const name = at === -1 ? part : part.slice(0, at);
			const value = at === -1 ? "" : part.slice(at + 1);
			return [
				decode(name.replace(/\+/g, " ")),
				decode(value.replace(/\+/g, " "))
			];
		});

const toText = (/** @type {unknown} */ value) => `${value}`.toWellFormed();

/**
 * Points a URL's parameters at its query.
 * @type {(params: URLSearchParams, query: string | null, changed: (() => void) | null) => void}
 */
let followQuery;

class URLSearchParams {
	/** @type {[string, string][]} */
	#list = [];

	/** @type {(() => void) | null} */
	#changed = null;

	constructor(init = undefined) {
		if (init === undefined || init === null) return;
		if (typeof init === "object" || typeof init === "function") {
			const method = init[Symbol.iterator];
			if (method === undefined || method === null) {
				for (const key of Reflect.ownKeys(init)) {
					const own = Reflect.getOwnPropertyDescriptor(init, key);
					if (own === undefined || !own.enumerable) continue;
					const name = toText(key);
					const value = toText(init[key]);
					const known = this.#list.find((item) => item[0] === name);
					if (known === undefined) this.#list.push([name, value]);
					else known[1] = value;
				}
				return;
			}
			if (typeof method !== "function") {
				throw makeError(
					TypeError,
					"ERR_ARG_NOT_ITERABLE",
					"Query pairs must be iterable"
				);
			}
			for (const pair of init) {
				if (
					pair === null ||
					(typeof pair !== "object" && typeof pair !== "function") ||
					typeof pair[Symbol.iterator] !== "function"
				) {
					throw makeError(
						TypeError,
						"ERR_INVALID_TUPLE",
						"Each query pair must be an iterable [name, value] tuple"
					);
				}
				const items = [...pair];
				if (items.length !== 2) {
					throw makeError(
						TypeError,
						"ERR_INVALID_TUPLE",
						"Each query pair must be an iterable [name, value] tuple"
					);
				}
				this.#list.push([toText(items[0]), toText(items[1])]);
			}
			return;
		}
		const text = toText(init);
		this.#list = readForm(text[0] === "?" ? text.slice(1) : text);
	}

	/**
	 * @param {URLSearchParams} params some parameters
	 * @param {string | null} query what they are now
	 * @param {(() => void) | null} changed what runs when they change
	 * @returns {void}
	 */
	static #follow(params, query, changed) {
		params.#list = query === null ? [] : readForm(query);
		if (changed !== null) params.#changed = changed;
	}

	static {
		followQuery = (params, query, changed) => {
			URLSearchParams.#follow(params, query, changed);
		};
	}

	#update() {
		if (this.#changed !== null) this.#changed();
	}

	get size() {
		return this.#list.length;
	}

	append(name, value) {
		checkCount(arguments.length, ["name", "value"]);
		this.#list.push([toText(name), toText(value)]);
		this.#update();
	}

	delete(name, value = undefined) {
		checkCount(arguments.length, ["name"]);
		const key = toText(name);
		const wanted = value === undefined ? undefined : toText(value);
		this.#list = this.#list.filter(
			(item) => item[0] !== key || (wanted !== undefined && item[1] !== wanted)
		);
		this.#update();
	}

	get(name) {
		checkCount(arguments.length, ["name"]);
		const key = toText(name);
		const found = this.#list.find((item) => item[0] === key);
		return found === undefined ? null : found[1];
	}

	getAll(name) {
		checkCount(arguments.length, ["name"]);
		const key = toText(name);
		return this.#list.filter((item) => item[0] === key).map((item) => item[1]);
	}

	has(name, value = undefined) {
		checkCount(arguments.length, ["name"]);
		const key = toText(name);
		const wanted = value === undefined ? undefined : toText(value);
		return this.#list.some(
			(item) => item[0] === key && (wanted === undefined || item[1] === wanted)
		);
	}

	set(name, value) {
		checkCount(arguments.length, ["name", "value"]);
		const key = toText(name);
		const text = toText(value);
		const at = this.#list.findIndex((item) => item[0] === key);
		if (at === -1) {
			this.#list.push([key, text]);
		} else {
			this.#list[at][1] = text;
			this.#list = this.#list.filter((item, i) => i <= at || item[0] !== key);
		}
		this.#update();
	}

	sort() {
		this.#list.sort((first, second) =>
			first[0] < second[0] ? -1 : first[0] > second[0] ? 1 : 0
		);
		this.#update();
	}

	*entries() {
		for (let i = 0; i < this.#list.length; i++) {
			yield [this.#list[i][0], this.#list[i][1]];
		}
	}

	*keys() {
		for (let i = 0; i < this.#list.length; i++) yield this.#list[i][0];
	}

	*values() {
		for (let i = 0; i < this.#list.length; i++) yield this.#list[i][1];
	}

	forEach(callback, receiver = undefined) {
		if (typeof callback !== "function") {
			throw wrongType("callback", "function", callback);
		}
		for (let i = 0; i < this.#list.length; i++) {
			const [name, value] = this.#list[i];
			callback.call(receiver, value, name, this);
		}
	}

	toString() {
		return this.#list
			.map(([name, value]) => `${encodeForm(name)}=${encodeForm(value)}`)
			.join("&");
	}

	[CUSTOM](depth, options, inspect) {
		if (depth !== null && depth < 0) {
			return options.stylize("[Object]", "special");
		}
		const items = this.#list.map(
			([name, value]) =>
				`${inspect(name, options)} => ${inspect(value, options)}`
		);
		return items.length === 0
			? "URLSearchParams {}"
			: `URLSearchParams { ${items.join(", ")} }`;
	}
}

/**
 * @param {number} count how many arguments a method was given
 * @param {string[]} names those it needs
 * @returns {void}
 */
const checkCount = (count, names) => {
	if (count >= names.length) return;
	throw makeError(
		TypeError,
		"ERR_MISSING_ARGS",
		`The ${names.map((name) => `"${name}"`).join(" and ")} argument${names.length > 1 ? "s" : ""} must be specified`
	);
};

const hasPort = (/** @type {UrlRecord} */ url) =>
	url.host !== null && url.host !== "" && url.scheme !== "file:";

class URL {
	/** @type {UrlRecord} */
	#url;

	/** @type {URLSearchParams | null} */
	#params = null;

	constructor(input, base = undefined) {
		checkCount(arguments.length, ["url"]);
		const text = toText(input);
		let parent = null;
		if (base !== undefined) {
			parent = readUrl(toText(base), null);
			if (parent === null) failInvalid(text, toText(base));
		}
		const url = readUrl(text, parent);
		if (url === null) {
			failInvalid(text, base === undefined ? undefined : toText(base));
		}
		this.#url = url;
	}

	static canParse(input, base = undefined) {
		checkCount(arguments.length, ["url"]);
		return URL.parse(input, base) !== null;
	}

	static parse(input, base = undefined) {
		checkCount(arguments.length, ["url"]);
		try {
			return new URL(input, base);
		} catch (error) {
			if (error.code !== "ERR_INVALID_URL") throw error;
			return null;
		}
	}

	#queryChanged() {
		if (this.#params !== null) followQuery(this.#params, this.#url.query, null);
	}

	get href() {
		return writeUrl(this.#url);
	}

	set href(value) {
		const url = readUrl(toText(value), null);
		if (url === null) failInvalid(toText(value), undefined);
		this.#url = url;
		this.#queryChanged();
	}

	get origin() {
		const { scheme, host, port } = this.#url;
		if (scheme === "blob:") {
			const inner = readUrl(pathText(this.#url), null);
			return inner !== null && /^https?:$/.test(inner.scheme)
				? new URL(writeUrl(inner)).origin
				: "null";
		}
		return isSpecial(this.#url) && scheme !== "file:"
			? `${scheme}//${host}${port === "" ? "" : `:${port}`}`
			: "null";
	}

	get protocol() {
		return this.#url.scheme;
	}

	set protocol(value) {
		const found = /^([a-zA-Z][a-zA-Z\d+.-]*)(?::|$)/.exec(toText(value));
		if (found === null) return;
		const url = this.#url;
		const scheme = `${found[1].toLowerCase()}:`;
		const next = { ...url, scheme };
		if (isSpecial(next) !== isSpecial(url)) return;
		if (
			scheme === "file:" &&
			(url.username !== "" || url.password !== "" || url.port !== "")
		) {
			return;
		}
		if (url.scheme === "file:" && url.host === "") return;
		url.scheme = scheme;
		if (url.port === PORTS[scheme]) url.port = "";
	}

	get username() {
		return this.#url.username;
	}

	set username(value) {
		if (hasPort(this.#url)) this.#url.username = encode(toText(value), IN_USER);
	}

	get password() {
		return this.#url.password;
	}

	set password(value) {
		if (hasPort(this.#url)) this.#url.password = encode(toText(value), IN_USER);
	}

	get host() {
		const { host, port } = this.#url;
		return host === null ? "" : port === "" ? host : `${host}:${port}`;
	}

	set host(value) {
		this.#setMachine(toText(value), true);
	}

	#setMachine(value, hasPortToo) {
		const url = this.#url;
		if (typeof url.path === "string") return;
		const text = value.replace(/[\t\n\r]/g, "");
		const end = text.search(isSpecial(url) ? /[/\\?#]/ : /[/?#]/);
		const machine = end === -1 ? text : text.slice(0, end);
		const colon = /:[^\]]*$/.exec(machine);
		const host = colon === null ? machine : machine.slice(0, colon.index);
		if (colon !== null && (!hasPortToo || url.scheme === "file:")) return;
		if (
			host === "" &&
			(isSpecial(url)
				? url.scheme !== "file:"
				: url.port !== "" || url.username !== "")
		) {
			return;
		}
		if (host === "") {
			url.host = "";
			return;
		}
		if (!setHost(url, host)) return;
		if (colon === null) return;
		const digits = /^\d+/.exec(colon[0].slice(1));
		if (digits !== null) setPort(url, digits[0]);
	}

	get hostname() {
		return this.#url.host === null ? "" : this.#url.host;
	}

	set hostname(value) {
		this.#setMachine(toText(value), false);
	}

	get port() {
		return this.#url.port;
	}

	set port(value) {
		if (!hasPort(this.#url)) return;
		const text = toText(value).replace(/[\t\n\r]/g, "");
		if (text === "") {
			this.#url.port = "";
			return;
		}
		const digits = /^\d+/.exec(text);
		if (digits !== null) setPort(this.#url, digits[0]);
	}

	get pathname() {
		return pathText(this.#url);
	}

	set pathname(value) {
		const url = this.#url;
		if (typeof url.path === "string") return;
		const text = toText(value)
			.replace(/[\t\n\r]/g, "")
			.replace(/\?/g, "%3F")
			.replace(/#/g, "%23");
		url.path = [];
		if (text === "" && !isSpecial(url)) return;
		const isSlashed = text[0] === "/" || (isSpecial(url) && text[0] === "\\");
		readPath(url, isSlashed ? text.slice(1) : text);
	}

	get search() {
		const { query } = this.#url;
		return query === null || query === "" ? "" : `?${query}`;
	}

	set search(value) {
		const text = toText(value).replace(/[\t\n\r]/g, "");
		this.#url.query =
			text === ""
				? null
				: encode(
						text[0] === "?" ? text.slice(1) : text,
						isSpecial(this.#url) ? IN_SPECIAL_QUERY : IN_QUERY
					);
		this.#queryChanged();
	}

	get searchParams() {
		if (this.#params === null) {
			const params = new URLSearchParams();
			followQuery(params, this.#url.query, () => {
				const text = params.toString();
				this.#url.query = text === "" ? null : text;
			});
			this.#params = params;
		}
		return this.#params;
	}

	get hash() {
		const { fragment } = this.#url;
		return fragment === null || fragment === "" ? "" : `#${fragment}`;
	}

	set hash(value) {
		const text = toText(value).replace(/[\t\n\r]/g, "");
		this.#url.fragment =
			text === ""
				? null
				: encode(text[0] === "#" ? text.slice(1) : text, IN_FRAGMENT);
	}

	toString() {
		return this.href;
	}

	toJSON() {
		return this.href;
	}

	[CUSTOM](depth, options, inspect) {
		if (depth !== null && depth < 0) return this;
		/** @type {Record<string, unknown>} */
		const shown = {};
		for (const name of [
			"href",
			"origin",
			"protocol",
			"username",
			"password",
			"host",
			"hostname",
			"port",
			"pathname",
			"search",
			"searchParams",
			"hash"
		]) {
			shown[name] = this[name];
		}
		return `URL ${inspect(shown, options)}`;
	}
}

/**
 * @param {string} input what is no URL
 * @param {string | undefined} base what it was relative to
 * @returns {never} it throws
 */
const failInvalid = (input, base) => {
	const error = makeError(TypeError, "ERR_INVALID_URL", "Invalid URL");
	error.input = input;
	if (base !== undefined) error.base = base;
	throw error;
};

for (const [Class, name] of [
	[URL, "URL"],
	[URLSearchParams, "URLSearchParams"]
]) {
	Object.defineProperty(Class.prototype, Symbol.toStringTag, {
		value: name,
		configurable: true
	});
	for (const key of Object.getOwnPropertyNames(Class.prototype)) {
		if (key === "constructor") continue;
		Object.defineProperty(Class.prototype, key, { enumerable: true });
	}
}
Object.defineProperty(URLSearchParams.prototype, Symbol.iterator, {
	value: URLSearchParams.prototype.entries,
	configurable: true,
	writable: true
});

const [platform] = askList(PLATFORM, "");

/**
 * @param {string | URL} url a `file:` URL
 * @param {{ windows?: boolean }=} options for which system the path is
 * @returns {string} the path
 */
const fileURLToPath = (url, options = {}) => {
	let parsed = url;
	if (typeof url === "string") {
		parsed = new URL(url);
	} else if (!(url instanceof URL)) {
		throw wrongType("path", ["string", "URL"], url);
	}
	if (parsed.protocol !== "file:") {
		throw makeError(
			TypeError,
			"ERR_INVALID_URL_SCHEME",
			"The URL must be of scheme file"
		);
	}
	const isWindows =
		options.windows === undefined ? platform === "win32" : options.windows;
	const { hostname, pathname } = parsed;
	const refuse = (/** @type {string} */ message) => {
		throw makeError(
			TypeError,
			message.startsWith("File URL host")
				? "ERR_INVALID_FILE_URL_HOST"
				: "ERR_INVALID_FILE_URL_PATH",
			message
		);
	};
	if (!isWindows) {
		if (hostname !== "") {
			refuse(`File URL host must be "localhost" or empty on ${platform}`);
		}
		if (/%2f/i.test(pathname)) {
			refuse("File URL path must not include encoded / characters");
		}
		return decodeURIComponent(pathname);
	}
	if (/%2f|%5c/i.test(pathname)) {
		refuse("File URL path must not include encoded \\ or / characters");
	}
	const name = decodeURIComponent(pathname.replace(/\//g, "\\"));
	if (hostname !== "") return `\\\\${domainToUnicode(hostname)}${name}`;
	if (!/^\\[a-zA-Z]:/.test(name)) refuse("File URL path must be absolute");
	return name.slice(1);
};

/**
 * @param {string} name a path
 * @param {{ windows?: boolean }=} options for which system it is
 * @returns {URL} the URL of that file
 */
const pathToFileURL = (name, options = {}) => {
	const isWindows =
		options.windows === undefined ? platform === "win32" : options.windows;
	const own = isWindows ? path.win32 : path.posix;
	let resolved = own.resolve(name);
	if (
		/[/\\]$/.test(name) &&
		/(?:\/|\\)$/.test(isWindows ? name : name.replace(/\\/g, "")) &&
		!resolved.endsWith(own.sep)
	) {
		resolved += own.sep;
	}
	const escaped = resolved.replace(/[%\\\n\r\t?#]/g, (unit) =>
		isWindows && unit === "\\"
			? "/"
			: `%${unit.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`
	);
	const url = new URL("file:///");
	if (isWindows && escaped.startsWith("//")) return new URL(`file:${escaped}`);
	url.pathname = escaped;
	return url;
};

/**
 * @param {URL} url a URL
 * @returns {object} it as the options of a request
 */
const urlToHttpOptions = (url) => ({
	__proto__: null,
	protocol: url.protocol,
	hostname: url.hostname.replace(/^\[|\]$/g, ""),
	hash: url.hash,
	search: url.search,
	pathname: url.pathname,
	path: `${url.pathname || ""}${url.search || ""}`,
	href: url.href,
	...(url.port !== "" && { port: Number(url.port) }),
	...((url.username || url.password) && {
		auth: `${decodeURIComponent(url.username)}:${decodeURIComponent(url.password)}`
	})
});

module.exports = {
	URL,
	URLSearchParams,
	Url: legacy.Url,
	domainToASCII: (/** @type {unknown} */ domain) =>
		readHost(`${domain}`, true, decode, encodeForm) || "",
	domainToUnicode: (/** @type {unknown} */ domain) => {
		const ascii = domainToAscii(`${domain}`);
		return ascii === null ? "" : domainToUnicode(ascii);
	},
	fileURLToPath,
	format: (/** @type {unknown} */ url, /** @type {object} */ options) => {
		if (!(url instanceof URL)) return legacy.format(url);
		const {
			fragment = true,
			unicode = false,
			search = true,
			auth = true
		} = options || {};
		const shown = new URL(url.href);
		if (!fragment) shown.hash = "";
		if (!search) shown.search = "";
		if (!auth) {
			shown.username = "";
			shown.password = "";
		}
		return unicode && shown.hostname !== ""
			? shown.href.replace(shown.hostname, domainToUnicode(shown.hostname))
			: shown.href;
	},
	parse: legacy.parse,
	pathToFileURL,
	resolve: legacy.resolve,
	resolveObject: legacy.resolveObject,
	urlToHttpOptions
};
