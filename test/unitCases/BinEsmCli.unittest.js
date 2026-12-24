"use strict";

const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const BIN = path.resolve(__dirname, "../../bin/webpack.js");
const OUTPUT = path.resolve(__dirname, "../js");

// Node.js 14.14 added `rmSync`, and imports ECMAScript modules without a flag.
// The subject is its `import()`, so other runtimes skip it as `BinCompileCache` does.
const supportsEsm =
	typeof fs.rmSync === "function" &&
	!process.versions.bun &&
	!process.versions.deno;

/**
 * Runs a copy of `bin/webpack.js` installed next to a stand-in for `webpack-cli`.
 * @param {string} name name of the project's directory
 * @param {{ type?: string, bin: Record<string, string> }} packageJson `package.json` of the stand-in
 * @param {string} source source of the stand-in's executable
 * @returns {{ status: number | null, stdout: string, stderr: string }} how it ended
 */
const runBin = (name, packageJson, source) => {
	fs.mkdirSync(OUTPUT, { recursive: true });

	const root = fs.mkdtempSync(path.join(OUTPUT, "bin-esm-cli-"));
	const modules = path.join(root, name, "node_modules");
	const cli = path.join(modules, "webpack-cli");
	const bin = path.join(modules, "webpack", "bin", "webpack.js");

	try {
		for (const directory of [
			cli,
			path.dirname(bin),
			path.join(modules, "graceful-fs")
		]) {
			fs.mkdirSync(directory, { recursive: true });
		}
		fs.copyFileSync(BIN, bin);
		fs.writeFileSync(
			path.join(modules, "graceful-fs", "index.js"),
			'module.exports = require("fs");\n'
		);
		fs.writeFileSync(
			path.join(cli, "package.json"),
			JSON.stringify(packageJson)
		);
		fs.writeFileSync(path.join(cli, packageJson.bin["webpack-cli"]), source);

		const { status, stdout, stderr } = spawnSync(process.execPath, [bin], {
			encoding: "utf8"
		});

		return { status, stdout, stderr };
	} finally {
		fs.rmSync(root, { recursive: true, force: true });
	}
};

(supportsEsm ? describe : describe.skip)(
	"bin/webpack.js with an ECMAScript module CLI",
	() => {
		const source =
			'import path from "path";\nconsole.log(`RUN ${typeof path.join}`);\n';

		// An absolute Windows path is no URL, and a `#` starts a fragment in one
		for (const name of ["project", "c# project"]) {
			it(`runs a package with "type": "module" in "${name}"`, () => {
				expect(
					runBin(
						name,
						{ type: "module", bin: { "webpack-cli": "cli.js" } },
						source
					)
				).toEqual({ status: 0, stdout: "RUN function\n", stderr: "" });
			});

			it(`runs an ".mjs" executable in "${name}"`, () => {
				expect(
					runBin(name, { bin: { "webpack-cli": "cli.mjs" } }, source)
				).toEqual({ status: 0, stdout: "RUN function\n", stderr: "" });
			});
		}
	}
);
