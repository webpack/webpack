/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const path = require("path");
const { start } = require("../configCases/asset-modules/http-url/server");
const { create } = require("../helpers/browserslistConfigPackages");
const { createClaims } = require("../helpers/testParts");

const root = path.resolve(__dirname, "../..");

/**
 * Whether a dependency asking for `webpack` by name gets this checkout, as
 * `yarn setup` arranges.
 * @returns {boolean} true once the link is in place
 */
const isLinkedIntoItself = () => {
	try {
		return (
			require.resolve("webpack", { paths: [root] }) ===
			require.resolve(path.join(root, "lib/index.js"))
		);
	} catch (_error) {
		return false;
	}
};

module.exports = async () => {
	// Without the link, everything loading webpack by name fails — a minifier in a
	// worker, a loader, `tsc` — and each suite reports that as a failure of its
	// own, so say it once here rather than leave hundreds to be read back.
	if (!isLinkedIntoItself()) {
		throw new Error(
			"node_modules/webpack does not point at this checkout. Run `yarn setup` before the tests."
		);
	}

	// Trust the self-signed certificate of the lazy-compilation https case, so
	// its client verifies it rather than turning verification off. Read when a
	// worker starts, so it has to be set here, before Jest spawns them.
	process.env.NODE_EXTRA_CA_CERTS = path.resolve(
		__dirname,
		"../hotCases/lazy-compilation/https/cert.pem"
	);

	createClaims();

	// The `http-url` cases fetch from these: one process, alive for the whole run.
	await start();

	return create();
};
