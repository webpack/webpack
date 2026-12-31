"use strict";

const fs = require("fs");
const path = require("path");

const [major] = process.versions.node.split(".").map(Number);

// The compiler runs on the Node.js versions Binaryen does.
const describeCompiled = major >= 18 ? describe : describe.skip;

const FIXTURES = path.join(__dirname, "../../fixtures/ironclad-strict");

describeCompiled("ironclad's strict mode, by fixture", () => {
	const names = fs.readdirSync(FIXTURES).filter((name) => name.endsWith(".js"));

	for (const name of names) {
		const file = path.join(FIXTURES, name);
		const code = fs.readFileSync(file, "utf8");

		if (name.startsWith("refused-")) {
			// `// refused: error` stands at the end of each line that has one.
			it(`refuses what ${name} marks`, async () => {
				const { compile } = require("../../../tooling/ironclad/compile");

				const wanted = code.split("\n").flatMap((line, index) => {
					const marked = /\/\/ refused: (.*)$/.exec(line);
					return marked === null ? [] : [`${index + 1}: ${marked[1]}`];
				});
				let message = "";
				try {
					await compile(code, name, file);
				} catch (err) {
					({ message } = /** @type {Error} */ (err));
				}
				const found = message.split("\n").map((line, index) => {
					const [, at = "", text = line] =
						/^[^:]*:(\d+):\d+: (.*)$/.exec(line) || [];
					const expected = (wanted[index] || "").replace(/^\d+: /, "");
					// The mark may be a part of the message.
					return `${at}: ${text.includes(expected) ? expected : text}`;
				});
				expect(found).toEqual(wanted);
			}, 120000);
			continue;
		}

		// `// call: name(arguments)` is a call to compare, and `// leaks` says that
		// blocks stay for good.
		it(`runs ${name} as Node.js does`, async () => {
			const {
				compare,
				formatMismatch
			} = require("../../../tooling/ironclad/compare");

			const calls = Array.from(
				code.matchAll(/^\/\/ call: (\w+)\((.*)\)$/gm),
				([, called, args]) =>
					/** @type {[string, number[]]} */ ([
						called,
						// eslint-disable-next-line no-new-func
						new Function(`return [${args}]`)()
					])
			);
			expect(calls).not.toEqual([]);
			const mismatches = (await compare(file, calls)).filter(
				({ call: [called] }) =>
					!code.includes("\n// leaks\n") || called !== "ironclad.liveBlocks"
			);
			expect(mismatches.map(formatMismatch)).toEqual([]);
		}, 120000);
	}

	it("stops the program where what a `WeakReference<T>` points at is gone", async () => {
		const { compile } = require("../../../tooling/ironclad/compile");
		const { instantiate } = require("../../../tooling/ironclad/instantiate");

		const code = `"use strict";
class Module {
	/** @param {number} id its id */
	constructor(id) {
		/** @type {number} */
		this.id = id;
		/** @type {WeakReference<Module> | null} */
		this.parent = null;
	}
}
/** @returns {Module} a child whose parent is let go */
const orphan = () => {
	const parent = new Module(1);
	/** @type {Mutable<Module>} */
	const child = new Module(2);
	child.parent = parent;
	return child;
};
/** @returns {number} its own id */
const own = () => orphan().id;
/** @returns {number} its parent's */
const up = () => {
	const child = orphan();
	return child.parent === null ? 0 : child.parent.id;
};
module.exports = { own, up };
`;
		const { own, up } = instantiate(await compile(code, "weak.js"));
		expect(own()).toBe(2);
		expect(up).toThrow(WebAssembly.RuntimeError);
	}, 120000);
});
