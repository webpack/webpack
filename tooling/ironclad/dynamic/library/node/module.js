/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `module`: which modules Node.js has, and a `require` for the ones this
 * program is linked with.
 */

const { invalidValue, notSupported } = require("./errors");

const builtinModules =
	"_http_agent _http_client _http_common _http_incoming _http_outgoing _http_server _stream_duplex _stream_passthrough _stream_readable _stream_transform _stream_wrap _stream_writable _tls_common _tls_wrap assert assert/strict async_hooks buffer child_process cluster console constants crypto dgram diagnostics_channel dns dns/promises domain events fs fs/promises http http2 https inspector inspector/promises module net os path path/posix path/win32 perf_hooks process punycode querystring readline readline/promises repl stream stream/consumers stream/promises stream/web string_decoder sys timers timers/promises tls trace_events tty url util util/types v8 vm wasi worker_threads zlib".split(
		" "
	);
// These have no name without `node:`.
const ONLY_PREFIXED = new Set(["sea", "sqlite", "test", "test/reporters"]);

const isBuiltin = (/** @type {string} */ name) =>
	name.startsWith("node:")
		? ONLY_PREFIXED.has(name.slice(5)) || builtinModules.includes(name.slice(5))
		: builtinModules.includes(name);

/**
 * @param {string | URL} file where the requests come from, which matters not: only modules of Node.js are found
 * @returns {Function} a `require`
 */
const createRequire = (file) => {
	const name = `${file}`;
	if (!name.startsWith("file:") && !/^(?:\/|[A-Za-z]:[\\/])/.test(name)) {
		throw invalidValue(
			"filename",
			file,
			"must be a file URL object, file URL string, or absolute path string"
		);
	}
	// Without its name, the compiler would link what it is called with here.
	const find = require;
	const own = (/** @type {string} */ request) => find(request);
	return Object.assign(own, {
		cache: find.cache,
		main: find.main,
		resolve: (/** @type {string} */ request) =>
			isBuiltin(request) ? request : find.resolve(request)
	});
};

/**
 * What `require("module")` gives.
 * @returns {never} it is not called here
 */
function Module() {
	throw notSupported("module.Module");
}

module.exports = Object.assign(Module, {
	Module,
	builtinModules,
	createRequire,
	isBuiltin,
	_cache: {},
	_extensions: {},
	_pathCache: {},
	globalPaths: []
});
