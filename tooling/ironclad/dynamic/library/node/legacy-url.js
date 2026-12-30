/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The older half of `url`: `parse`, `format` and `resolve`, which take what
 * the URL standard would refuse.
 */

const { makeError, wrongType } = require("./errors");
const { domainToAscii } = require("./hosts");

const SLASHED = ["http", "https", "ftp", "gopher", "file", "ws", "wss"];

/**
 * @returns {void}
 */
function Url() {
	this.protocol = null;
	this.slashes = null;
	this.auth = null;
	this.host = null;
	this.port = null;
	this.hostname = null;
	this.hash = null;
	this.search = null;
	this.query = null;
	this.pathname = null;
	this.path = null;
	this.href = null;
}

const isSlashed = (/** @type {string | null} */ protocol) =>
	protocol !== null && SLASHED.includes(protocol.replace(/:$/, ""));

const isScript = (/** @type {string | null} */ protocol) =>
	protocol !== null && protocol.replace(/:$/, "") === "javascript";

/**
 * @param {string} text what follows a host
 * @returns {string} it with what no URL has as it is escaped
 */
const escapeRest = (text) =>
	text.replace(
		/[\t\n\r "'<>\\^`{|}]/g,
		(unit) =>
			`%${unit.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`
	);

/**
 * @param {string} text a query
 * @returns {Record<string, string | string[]>} its names and values
 */
const readQuery = (text) => {
	/** @type {Record<string, string | string[]>} */
	const query = Object.create(null);
	for (const [name, value] of new (require("./url").URLSearchParams)(text)) {
		if (!(name in query)) query[name] = value;
		else if (Array.isArray(query[name])) query[name].push(value);
		else query[name] = [query[name], value];
	}
	return query;
};

/**
 * @param {Record<string, unknown>} query names and values
 * @returns {string} them as a query
 */
const writeQuery = (query) => {
	const write = (/** @type {unknown} */ value) =>
		typeof value === "string" ||
		typeof value === "boolean" ||
		typeof value === "bigint" ||
		(typeof value === "number" && Number.isFinite(value))
			? encodeURIComponent(value)
			: "";
	return Object.keys(query)
		.flatMap((name) =>
			(Array.isArray(query[name]) ? query[name] : [query[name]]).map(
				(value) => `${encodeURIComponent(name)}=${write(value)}`
			)
		)
		.join("&");
};

/**
 * @param {Url} url where the parts go
 * @param {string} text a machine and its port
 * @returns {void}
 */
const readMachine = (url, text) => {
	let host = text;
	const port = /:(\d*)$/.exec(host);
	if (port !== null) {
		if (port[1] !== "") [, url.port] = port;
		host = host.slice(0, port.index);
	}
	url.hostname = host;
};

Url.prototype.parse = function (input, parsesQuery, slashesDenoteHost) {
	if (typeof input !== "string") throw wrongType("url", "string", input);
	let rest = input.trim();
	// A backslash is a slash up to the query.
	const question = rest.search(/[?#]/);
	const front = question === -1 ? rest : rest.slice(0, question);
	const hasBackslash = front.includes("\\");
	rest =
		front.replace(/\\/g, "/") + (question === -1 ? "" : rest.slice(question));
	if (
		!slashesDenoteHost &&
		!rest.includes("#") &&
		!hasBackslash &&
		!rest.includes("@")
	) {
		const simple = /^(\/(?!\/)[^?\s]*)(\?\S*)?$/.exec(rest);
		if (simple !== null) {
			this.path = rest;
			this.href = rest;
			[, this.pathname] = simple;
			if (simple[2]) {
				[, , this.search] = simple;
				this.query = parsesQuery
					? readQuery(this.search.slice(1))
					: this.search.slice(1);
			} else if (parsesQuery) {
				this.search = null;
				this.query = Object.create(null);
			}
			return this;
		}
	}
	const scheme = /^[a-z0-9.+-]+:/i.exec(rest);
	let protocol = null;
	if (scheme !== null) {
		protocol = scheme[0].toLowerCase();
		this.protocol = protocol;
		rest = rest.slice(protocol.length);
	}
	let hasSlashes = false;
	if (slashesDenoteHost || scheme !== null || /^\/\/[^@/]+@[^@/]+/.test(rest)) {
		hasSlashes = rest.startsWith("//");
		if (hasSlashes && !isScript(protocol)) {
			rest = rest.slice(2);
			this.slashes = true;
		}
	}
	if (
		!isScript(protocol) &&
		(hasSlashes || (protocol !== null && !isSlashed(protocol)))
	) {
		// The host ends at the first of these; a name before `@` may have some of them.
		const stop = rest.search(/[/?#]/);
		const before = stop === -1 ? rest : rest.slice(0, stop);
		const at = before.lastIndexOf("@");
		if (at !== -1) {
			this.auth = decodeURIComponent(before.slice(0, at));
			rest = rest.slice(at + 1);
		}
		const end = rest.search(/[ "#%'/;<>?\\^`{|}]/);
		const machine = (end === -1 ? rest : rest.slice(0, end)).replace(
			/[\t\n\r]/g,
			""
		);
		rest = end === -1 ? "" : rest.slice(end);
		readMachine(this, machine);
		const isAddress =
			this.hostname[0] === "[" &&
			this.hostname[this.hostname.length - 1] === "]";
		if (!isAddress) {
			// What is left of a port that is none starts the path.
			const colon = this.hostname.indexOf(":");
			if (colon !== -1) {
				rest = `/${this.hostname.slice(colon)}${rest}`;
				this.hostname = this.hostname.slice(0, colon);
			}
			if (this.hostname.length > 255) this.hostname = "";
			else this.hostname = this.hostname.toLowerCase();
			if (this.hostname !== "") {
				const ascii = domainToAscii(this.hostname);
				if (ascii === null || /[\0\t\n\r #%/:<>?@[\\\]^|]/.test(ascii)) {
					const error = makeError(TypeError, "ERR_INVALID_URL", "Invalid URL");
					error.input = input;
					throw error;
				}
				this.hostname = ascii;
			}
		}
		this.host = `${this.hostname}${this.port === null ? "" : `:${this.port}`}`;
		if (isAddress) {
			this.hostname = this.hostname.slice(1, -1);
			if (rest[0] !== "/") rest = `/${rest}`;
		}
	}
	if (protocol === null || !isScript(protocol)) rest = escapeRest(rest);
	const hash = rest.indexOf("#");
	if (hash !== -1) {
		this.hash = rest.slice(hash);
		rest = rest.slice(0, hash);
	}
	const mark = rest.indexOf("?");
	if (mark !== -1) {
		this.search = rest.slice(mark);
		this.query = parsesQuery
			? readQuery(rest.slice(mark + 1))
			: rest.slice(mark + 1);
		rest = rest.slice(0, mark);
	} else if (parsesQuery) {
		this.search = null;
		this.query = Object.create(null);
	}
	if (rest !== "") this.pathname = rest;
	if (isSlashed(protocol) && this.hostname && !this.pathname) {
		this.pathname = "/";
	}
	if (this.pathname || this.search) {
		this.path = `${this.pathname || ""}${this.search || ""}`;
	}
	this.href = this.format();
	return this;
};

Url.prototype.format = function () {
	let auth = this.auth || "";
	if (auth) {
		auth = `${encodeURIComponent(auth).replace(/%3A/i, ":")}@`;
	}
	let protocol = this.protocol || "";
	let pathname = this.pathname || "";
	let hash = this.hash || "";
	let host = "";
	if (this.host) {
		host = auth + this.host;
	} else if (this.hostname) {
		host =
			auth +
			(this.hostname.includes(":") && this.hostname[0] !== "["
				? `[${this.hostname}]`
				: this.hostname);
		if (this.port) host += `:${this.port}`;
	}
	let query = "";
	if (this.query !== null && typeof this.query === "object") {
		query = writeQuery(this.query);
	}
	let search = this.search || (query && `?${query}`) || "";
	if (protocol && protocol[protocol.length - 1] !== ":") protocol += ":";
	pathname = pathname.replace(/[?#]/g, encodeURIComponent);
	if (this.slashes || isSlashed(protocol)) {
		if (this.slashes || host) {
			if (pathname && pathname[0] !== "/") pathname = `/${pathname}`;
			host = `//${host}`;
		} else if (protocol === "file:") {
			host = "//";
		}
	}
	search = search.replace(/#/g, "%23");
	if (hash && hash[0] !== "#") hash = `#${hash}`;
	if (search && search[0] !== "?") search = `?${search}`;
	return protocol + host + pathname + search + hash;
};

Url.prototype.resolve = function (relative) {
	return this.resolveObject(parse(relative, false, true)).format();
};

/**
 * @param {string[]} names the names of a path
 * @param {boolean} isAbsolute whether nothing is above it
 * @returns {string[]} them without `.` and `..`
 */
const resolveNames = (names, isAbsolute) => {
	/** @type {string[]} */
	const result = [];
	let above = 0;
	for (let i = names.length - 1; i >= 0; i--) {
		if (names[i] === ".") continue;
		if (names[i] === "..") above++;
		else if (above > 0) above--;
		else result.unshift(names[i]);
	}
	if (!isAbsolute) while (above-- > 0) result.unshift("..");
	return result;
};

Url.prototype.resolveObject = function (given) {
	const relative =
		typeof given === "string" ? parse(given, false, true) : given;
	const result = Object.assign(new Url(), this);
	result.hash = relative.hash;
	const finish = () => {
		if (result.pathname !== null || result.search !== null) {
			result.path = `${result.pathname ? result.pathname : ""}${result.search ? result.search : ""}`;
		}
		result.href = result.format();
		return result;
	};
	if (relative.href === "") {
		result.href = result.format();
		return result;
	}
	if (relative.slashes && !relative.protocol) {
		const { protocol } = result;
		Object.assign(result, relative, { protocol });
		if (isSlashed(protocol) && result.hostname && !result.pathname) {
			result.path = result.pathname = "/";
		}
		result.href = result.format();
		return result;
	}
	if (relative.protocol && relative.protocol !== result.protocol) {
		if (!isSlashed(relative.protocol)) {
			Object.assign(result, relative);
			result.href = result.format();
			return result;
		}
		result.protocol = relative.protocol;
		if (
			!relative.host &&
			!/^file:?$/.test(relative.protocol) &&
			!isScript(relative.protocol)
		) {
			const names = (relative.pathname || "").split("/");
			while (names.length > 0 && !(relative.host = names.shift()));
			if (!relative.host) relative.host = "";
			if (!relative.hostname) relative.hostname = "";
			if (names[0] !== "") names.unshift("");
			if (names.length < 2) names.unshift("");
			result.pathname = names.join("/");
		} else {
			result.pathname = relative.pathname;
		}
		result.search = relative.search;
		result.query = relative.query;
		result.host = relative.host || "";
		result.auth = relative.auth;
		result.hostname = relative.hostname || relative.host;
		result.port = relative.port;
		result.slashes = result.slashes || relative.slashes;
		return finish();
	}
	const isSourceAbsolute = !!result.pathname && result.pathname[0] === "/";
	const isRelativeAbsolute =
		!!relative.host || (!!relative.pathname && relative.pathname[0] === "/");
	let isAbsolute =
		isRelativeAbsolute ||
		isSourceAbsolute ||
		(!!result.host && !!relative.pathname);
	const removesAbove = isAbsolute;
	let names = result.pathname ? result.pathname.split("/") : [];
	const others = relative.pathname ? relative.pathname.split("/") : [];
	const hasNoHost = result.protocol && !isSlashed(result.protocol);
	if (hasNoHost) {
		result.hostname = "";
		result.port = null;
		if (result.host) {
			if (names[0] === "") names[0] = result.host;
			else names.unshift(result.host);
		}
		result.host = "";
		if (relative.protocol) {
			relative.hostname = null;
			relative.port = null;
			result.auth = null;
			if (relative.host) {
				if (others[0] === "") others[0] = relative.host;
				else others.unshift(relative.host);
			}
			relative.host = null;
		}
		isAbsolute = isAbsolute && (others[0] === "" || names[0] === "");
	}
	if (isRelativeAbsolute) {
		if (relative.host || relative.host === "") {
			if (result.host !== relative.host) result.auth = null;
			result.host = relative.host;
			result.port = relative.port;
		}
		if (relative.hostname || relative.hostname === "") {
			if (result.hostname !== relative.hostname) result.auth = null;
			result.hostname = relative.hostname;
		}
		result.search = relative.search;
		result.query = relative.query;
		names = others;
	} else if (others.length > 0) {
		names.pop();
		names.push(...others);
		result.search = relative.search;
		result.query = relative.query;
	} else if (relative.search !== null && relative.search !== undefined) {
		if (hasNoHost) {
			result.hostname = result.host = names.shift();
			const auth =
				result.host && result.host.indexOf("@") > 0 && result.host.split("@");
			if (auth) {
				result.auth = auth.shift();
				result.host = result.hostname = auth.shift();
			}
		}
		result.search = relative.search;
		result.query = relative.query;
		if (result.pathname !== null || result.search !== null) {
			result.path = (result.pathname || "") + (result.search || "");
		}
		result.href = result.format();
		return result;
	}
	if (names.length === 0) {
		result.pathname = null;
		result.path = result.search ? `/${result.search}` : null;
		result.href = result.format();
		return result;
	}
	const last = names[names.length - 1];
	const endsInSlash =
		((result.host || relative.host || names.length > 1) &&
			(last === "." || last === "..")) ||
		last === "";
	names = resolveNames(names, removesAbove);
	if (isAbsolute && names[0] !== "" && (!names[0] || names[0][0] !== "/")) {
		names.unshift("");
	}
	if (endsInSlash && names.join("/").slice(-1) !== "/") names.push("");
	const startsAtRoot = names[0] === "" || (names[0] && names[0][0] === "/");
	if (hasNoHost) {
		result.host = startsAtRoot || names.length === 0 ? "" : names.shift();
		result.hostname = result.host;
		const auth =
			result.host && result.host.indexOf("@") > 0 && result.host.split("@");
		if (auth) {
			result.auth = auth.shift();
			result.host = result.hostname = auth.shift();
		}
	}
	isAbsolute = isAbsolute || (!!result.host && names.length > 0);
	if (isAbsolute && !startsAtRoot) names.unshift("");
	if (names.length === 0) {
		result.pathname = null;
		result.path = null;
	} else {
		result.pathname = names.join("/");
	}
	result.auth = relative.auth || result.auth;
	result.slashes = result.slashes || relative.slashes;
	return finish();
};

/**
 * @param {string | Url} url a URL as it is written
 * @param {boolean=} parsesQuery whether its query is read too
 * @param {boolean=} slashesDenoteHost whether `//` starts a host without a scheme before it
 * @returns {Url} its parts
 */
const parse = (url, parsesQuery, slashesDenoteHost) =>
	url instanceof Url
		? url
		: new Url().parse(url, parsesQuery, slashesDenoteHost);

module.exports = {
	Url,
	format: (/** @type {unknown} */ url) => {
		if (typeof url === "string") return parse(url).format();
		if (typeof url !== "object" || url === null) {
			throw wrongType("urlObject", ["object", "string"], url);
		}
		return Url.prototype.format.call(url);
	},
	parse,
	resolve: (/** @type {string} */ from, /** @type {string} */ to) =>
		parse(from, false, true).resolve(to),
	resolveObject: (/** @type {string} */ from, /** @type {string} */ to) =>
		from ? parse(from, false, true).resolveObject(to) : to
};
