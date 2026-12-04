"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration, ConfigurationEnv } from "../../../../" */

/**
 * Writes a module into a directory whose name ends in `*` and a marker, so
 * its path in the module header comment spells `*` + marker + `/`.
 * @param {string} root where the directory is made
 * @param {string} marker the marker text
 * @param {string} name the module's name
 * @returns {string} the module's path
 */
const writeModule = (root, marker, name) => {
	const directory = path.join(root, `${name}*${marker}`);
	fs.mkdirSync(directory, { recursive: true });
	const file = path.join(directory, `${name}.js`);
	const content = `(global.markerDirectories = global.markerDirectories || []).push(${JSON.stringify(name)});\n`;
	// A rewrite bumps the mtime, so the cached build would rebuild the module.
	if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== content) {
		fs.writeFileSync(file, content);
		// a file this fresh is within the timestamp accuracy the cache allows,
		// so the build right after could not trust it and would build it again
		const written = Date.now() / 1000 - 60;
		fs.utimesSync(file, written, written);
	}
	return file;
};

// A chunk holding an html module resolves the html markers; a module header
// comment naming a marker directory has to stay closed.
/** @type {(env: ConfigurationEnv | undefined, options: { testPath: string }) => Configuration} */
module.exports = (env, { testPath }) => {
	// The output directory is emptied before the build, so the modules sit beside it.
	const root = `${testPath}-src`;
	return {
		target: "web",
		mode: "development",
		devtool: false,
		entry: [
			"./index.js",
			writeModule(root, "__WEBPACK_CSS_PUBLIC_PATH_AUTO__", "auto"),
			writeModule(root, "__WEBPACK_HTML_INLINE__00__css__END__", "inline")
		],
		node: { __dirname: false, __filename: false },
		output: { pathinfo: true },
		module: {
			rules: [{ test: /page\.html$/, generator: { extract: true } }]
		},
		experiments: { html: true }
	};
};
