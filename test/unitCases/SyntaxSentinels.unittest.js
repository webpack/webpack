"use strict";

const { execFileSync } = require("child_process");
const path = require("path");

// Each syntax parser throws a module-level sentinel error. An `Error` keeps the
// function of every frame on its stack alive, and with it that frame's closure,
// so whatever loaded the parser, a whole build, would never be freed.

// Run in a plain Node.js process: Jest's module loader does not reproduce it,
// and `process.execPath` under Bun or Deno is no Node.js to run it with.
const isNode = !process.versions.bun && !process.versions.deno;
const SCRIPT = `
"use strict";
Error.stackTraceLimit = Infinity;
const makeLoader = (held) => () => {
	if (!held) throw new Error("unreachable");
	require(process.argv[1]);
};
let held = {};
const ref = new WeakRef(held);
makeLoader(held)();
held = undefined;
setImmediate(() => {
	gc();
	setImmediate(() => {
		gc();
		process.stdout.write(ref.deref() === undefined ? "freed" : "alive");
	});
});
`;

describe("syntax parser sentinels", () => {
	for (const language of ["css", "html", "javascript"]) {
		(isNode ? it : it.skip)(
			`${language}: loading the parser keeps nothing that loaded it alive`,
			() => {
				const parser = path.resolve(
					__dirname,
					`../../lib/${language}/syntax-parser.js`
				);
				const result = execFileSync(
					process.execPath,
					["--expose-gc", "-e", SCRIPT, parser],
					{ encoding: "utf8" }
				);
				expect(result).toBe("freed");
			}
		);
	}
});
