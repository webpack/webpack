"use strict";

const { execFileSync } = require("child_process");
const os = require("os");
const { fixture } = require("../../helpers/fixture");

const CACHE_NAME = "js-tool-comparison";

/** @typedef {typeof import("../../../tooling/compare-js-tools")} CompareJsTools */

/** @type {jest.Mock<Promise<string>, [], void>} */
const installed = jest.fn(() => Promise.resolve(CACHE_NAME));

// The corpus install is the one thing the dispatch must reach without the
// comparison behind it, and a real one would `npm ci` half a gigabyte into a
// contributor's cache — so the harness answers for it here.
jest.mock("../../../tooling/compare-tools-harness", () => ({
	...jest.requireActual("../../../tooling/compare-tools-harness"),
	installPackages: installed
}));

const acorn = require("acorn");
const {
	JS_CUTS,
	behaviorDifference,
	cutDifference,
	roundTrip,
	runMode,
	runSweepJobs
} = require("../../../tooling/compare-js-tools");
const { cutsAt } = require("../../../tooling/compare-tools-harness");
const {
	meaningReports,
	sweepRespellings
} = require("../../helpers/syntaxInvariants/javascript");

// Read before anything clears the mock: an unguarded script installs while
// being required, and a `beforeEach` would erase exactly that evidence.
const callsWhileRequiring = installed.mock.calls.length;

it("keeps the visitor coordinator out of parser-only workers", () => {
	expect(() =>
		execFileSync(
			"node",
			[
				"-e",
				`const [entry, coordinator] = process.argv.slice(1);
const comparison = require(entry);
process.argv = [process.execPath, entry, "--measure", "parse", "acorn"];
comparison.runMode("--measure").then(() => {
	if (require.cache[coordinator]) throw new Error("loaded visitor coordinator");
});`,
				require.resolve("../../../tooling/compare-js-tools"),
				require.resolve("../../../lib/util/SourceProcessor")
			],
			{
				input: fixture("javascript", "one-pass-dead-zone-moved-read"),
				stdio: "pipe"
			}
		)
	).not.toThrow();
});

describe("the JavaScript tool comparison — a program cut short", () => {
	/** @type {{ sourceType: "module", ecmaVersion: "latest", ranges: boolean, allowHashBang: boolean }} */
	const options = {
		sourceType: "module",
		ecmaVersion: "latest",
		ranges: true,
		allowHashBang: true
	};

	it("should cut a program inside every construct it names", () => {
		const program =
			"const a = \"s\", b = 's', c = `t${a}`; /* c */ const r = (/x/);\n" +
			"f(1); if (a) { g(); } const o = { k: [1] }; const h = () => 1;\n" +
			"class K { m() {} } a.b;\n";
		expect(cutsAt(program, JS_CUTS).map(([where]) => where)).toEqual(
			JS_CUTS.map(([where]) => where)
		);
	});

	it("should hold a cut acorn reads to acorn's tree, and one it refuses to a SyntaxError", () => {
		expect(cutDifference("f(1);", options)).toEqual([]);
		expect(cutDifference("f(1,", options)).toEqual([]);
		expect(cutDifference("`x${", options)).toEqual([]);
	});

	describe("with a parser reading a cut program differently", () => {
		/**
		 * @param {(source: string) => Pick<import("estree").Program, "type" | "body">} parse the stand-in parser
		 * @returns {typeof cutDifference} the relation reading with it
		 */
		const withParser = (parse) => {
			/** @type {CompareJsTools | undefined} */
			let isolated;
			jest.isolateModules(() => {
				jest.doMock("../../helpers/javascriptParse", () => ({
					...jest.requireActual("../../helpers/javascriptParse"),
					estree: parse
				}));
				isolated = require("../../../tooling/compare-js-tools");
			});
			jest.unmock("../../helpers/javascriptParse");
			return /** @type {CompareJsTools} */ (isolated).cutDifference;
		};

		it("should report a tree where acorn refuses the program", () => {
			const accepting = withParser(() => ({ type: "Program", body: [] }));
			expect(accepting("f(1,", options)).toEqual([
				{
					relation: "acorn",
					what: "a cut program acorn rejects reads to a tree",
					repro: "    …f(1,"
				}
			]);
		});

		it("should report a refusal of what acorn reads", () => {
			const refusing = withParser(() => {
				throw new SyntaxError("Unexpected token");
			});
			expect(refusing("f(1);", options)).toEqual([
				{
					relation: "acorn",
					what: "a cut program acorn reads is refused",
					repro: "    …f(1);: Unexpected token"
				}
			]);
		});

		it("should report a refusal that is no SyntaxError", () => {
			const crashing = withParser(() => {
				throw new TypeError("cannot read properties of undefined");
			});
			expect(crashing("f(1,", options)).toEqual([
				{
					relation: "acorn",
					what: "a cut program throws TypeError, not a SyntaxError",
					repro: "    …f(1,"
				}
			]);
			// Where acorn reads the cut, any refusal is reported, a crash among them.
			expect(crashing("f(1);", options)).toEqual([
				{
					relation: "acorn",
					what: "a cut program acorn reads is refused",
					repro: "    …f(1);: cannot read properties of undefined"
				}
			]);
		});
	});
});

describe("the JavaScript tool comparison", () => {
	it("should start nothing when the script is required rather than run", () => {
		expect(callsWhileRequiring).toBe(0);
	});

	it("should install the corpus and stop on `--setup`", async () => {
		installed.mockClear();

		await expect(runMode("--setup")).resolves.toBe(CACHE_NAME);

		expect(installed).toHaveBeenCalledTimes(1);
		expect(installed).toHaveBeenCalledWith(CACHE_NAME);
	});
});

describe("the JavaScript sweep split across processes", () => {
	// Each sweep forks workers and prints whole sources, past the default
	// timeout on a loaded runner, most under Bun's `--smol`.
	const SWEEP_TIMEOUT = 120000;

	/**
	 * Sweeps the test cases one filter names, `RELATION` and `FIXTURE` being read
	 * as the script loads.
	 * @param {string} relation the relation to narrow the sweep to
	 * @param {string} fixtures what the labels of the swept sources contain
	 * @returns {Promise<{ out: string, log: string }>} its report and its log
	 */
	const sweep = async (relation, fixtures) => {
		const { RELATION, FIXTURE } = process.env;
		const { exitCode } = process;
		process.env.RELATION = relation;
		process.env.FIXTURE = fixtures;
		/** @type {string[]} */
		const out = [];
		/** @type {string[]} */
		const log = [];
		const stdout = jest
			.spyOn(process.stdout, "write")
			.mockImplementation((chunk) => Boolean(out.push(String(chunk))));
		const stderr = jest
			.spyOn(process.stderr, "write")
			.mockImplementation((chunk) => Boolean(log.push(String(chunk))));
		try {
			await jest.isolateModulesAsync(async () => {
				await require("../../../tooling/compare-js-tools").runMode(
					"--invariants"
				);
			});
		} finally {
			stdout.mockRestore();
			stderr.mockRestore();
			process.exitCode = exitCode;
			if (RELATION === undefined) delete process.env.RELATION;
			else process.env.RELATION = RELATION;
			if (FIXTURE === undefined) delete process.env.FIXTURE;
			else process.env.FIXTURE = FIXTURE;
		}
		return { out: out.join(""), log: log.join("") };
	};

	it(
		"should print every source once, however many processes share them",
		async () => {
			// More distinct sources than one process takes alone.
			const { out, log } = await sweep("notices", "configCases/lazy-barrel/");
			expect(out).toContain("\n0 findings\n");
			const [, printed] = /** @type {RegExpExecArray} */ (
				/^printed (\d+) sources under 4 presets …$/m.exec(log)
			);
			expect(Number(printed)).toBeGreaterThan(150);
		},
		SWEEP_TIMEOUT
	);

	it(
		"should read few sources in its own process",
		async () => {
			const { out, log } = await sweep("", "configCases/lazy-barrel/basic/");
			expect(out).toContain("\n0 findings\n");
			expect(log).toMatch(/^read ranges over \d+ sources/m);
			expect(log).toMatch(/^read \d+ sources twice over …$/m);
			expect(log).toMatch(/^printed \d+ sources under 4 presets …$/m);
		},
		SWEEP_TIMEOUT
	);

	it(
		"should count only the presets a relation is asked of",
		async () => {
			const { log } = await sweep("residue", "configCases/lazy-barrel/basic/");
			expect(log).toMatch(/^printed \d+ sources under 1 presets …$/m);
		},
		SWEEP_TIMEOUT
	);

	it("should leave a process already below the priority it asks for there", async () => {
		const job = { relation: "prints", corpus: [] };
		const [cpu] = os.cpus();
		const cpus = jest.spyOn(os, "cpus").mockReturnValue([cpu, cpu]);
		const own = jest.spyOn(os, "getPriority").mockReturnValue(19);
		const set = jest.spyOn(os, "setPriority").mockImplementation(() => {});
		try {
			await expect(runSweepJobs([job, job], false)).resolves.toHaveLength(2);
			expect(set.mock.calls.map(([, priority]) => priority)).toEqual([19, 19]);
		} finally {
			set.mockRestore();
			own.mockRestore();
			cpus.mockRestore();
		}
	});

	it("should fail where a process ends before its answer", async () => {
		// A job no relation answers throws in the process that takes it.
		const unknown = { relation: "none", corpus: [] };
		const [cpu] = os.cpus();
		// One core alone would run both jobs here.
		const cpus = jest.spyOn(os, "cpus").mockReturnValue([cpu, cpu]);
		try {
			await expect(runSweepJobs([unknown, unknown], false)).rejects.toThrow(
				"a sweep process ended on 1"
			);
		} finally {
			cpus.mockRestore();
		}
	});
});

describe("the printing table's last column", () => {
	const source =
		'/*! a license */\n/** @license MIT */\nvar s = "/*! not one */"; /* plain */ a.b = 1;';

	it("should find nothing where the output keeps every name and notice", () => {
		expect(
			roundTrip(
				acorn,
				new Set(["b"]),
				["! a license ", "* @license MIT "],
				"/*! a license */\n/** @license MIT */\na.b=1",
				"script"
			)
		).toBe("-");
	});

	it("should name the legal notices and property names the output dropped", () => {
		expect(
			roundTrip(acorn, new Set(["b", "c"]), ["! a ", "! b "], "a.b=1", "script")
		).toBe("1 names! e.g. c, 2 legal notices!");
		expect(
			roundTrip(
				acorn,
				new Set(),
				["! a license ", "! b "],
				"/*! a license */",
				"script"
			)
		).toBe("1 legal notice!");
	});

	it("should name a notice the output changed or replaced with another", () => {
		const notices = ["! a ", "! b "];
		expect(
			roundTrip(acorn, new Set(), notices, "/*! a *//*! a */", "script")
		).toBe("1 legal notice!");
		expect(
			roundTrip(acorn, new Set(), notices, "/*! b *//*! a */", "script")
		).toBe("-");
	});

	it("should not count a `/*!` inside a string as a notice", () => {
		expect(roundTrip(acorn, new Set(), [], source, "script")).toBe("-");
		expect(
			roundTrip(
				acorn,
				new Set(),
				["! a license ", "* @license MIT ", "! not one "],
				source,
				"script"
			)
		).toBe("1 legal notice!");
	});

	it("should say when the output does not parse back", () => {
		expect(roundTrip(acorn, new Set(), [], "a.=", "script")).toMatch(
			/^will not parse back: /
		);
	});
});

describe("the meaning relation", () => {
	it("should read a named class exported as the default otherwise than one in parentheses", () => {
		const module = /** @type {const} */ ({
			sourceType: "module",
			ecmaVersion: "latest"
		});
		expect(
			meaningReports(
				"export default class C {}",
				"export default (class C{});",
				module
			)
		).toHaveLength(1);
		expect(
			meaningReports(
				"export default class {}",
				"export default (class{});",
				module
			)
		).toEqual([]);
	});
});

describe("the respelling sweep", () => {
	/**
	 * A script whose body holds more statements than one call takes as arguments.
	 * @param {number} count how many statements follow its directive
	 * @returns {string} the script
	 */
	const wideScript = (count) => `"use strict";${"0;".repeat(count)}`;

	it("should read the directives of a program wider than a call's arguments", () => {
		expect(sweepRespellings(() => "", wideScript(200000), false, "")).toEqual(
			[]
		);
	});
});

describe("the behavior relation", () => {
	it("should report a printed script printing otherwise than its source", () => {
		const [report] =
			/** @type {import("../../helpers/syntaxInvariants/relations").Report[]} */ (
				behaviorDifference("console.log((1, 2));", "console.log(1,2);")
			);

		expect(report.relation).toBe("behavior");
		expect(report.repro).toContain("2");
		expect(report.repro).toContain("1 2");
	});

	it("should report a printed script throwing otherwise", () => {
		const reports = behaviorDifference("var a = {};", "var a; a.b.c;");

		expect(reports).toHaveLength(1);
		expect(
			/** @type {import("../../helpers/syntaxInvariants/relations").Report[]} */ (
				reports
			)[0].repro
		).toContain("threw <TypeError>");
		expect(
			/** @type {import("../../helpers/syntaxInvariants/relations").Report[]} */ (
				behaviorDifference("var a;", "throw 1;")
			)[0].repro
		).toContain("threw <number> 1");
	});

	it("should report a printed script throwing another message or value", () => {
		expect(
			behaviorDifference('throw new Error("a");', 'throw new Error("b");')
		).toHaveLength(1);
		expect(behaviorDifference("throw 1;", "throw 2;")).toHaveLength(1);
		expect(behaviorDifference("throw {};", "throw {};")).toEqual([]);
		const unreadable =
			'throw { get message() { throw new Error("getter"); } };';
		expect(behaviorDifference(unreadable, unreadable)).toEqual([]);
	});

	it("should find nothing where the printed script runs the same", () => {
		expect(
			behaviorDifference(
				"function f() {} console.log(f, typeof f);",
				"function f(){}console.log(f,typeof f);"
			)
		).toEqual([]);
	});

	it("should run a script reading the clock or a random number on fixed ones", () => {
		const source =
			"console.log(Math.random(), Date.now(), new Date().getTime(), Date());";

		expect(behaviorDifference(source, source)).toEqual([]);
		expect(
			behaviorDifference(source, "console.log(Math.random());")
		).toHaveLength(1);
	});

	it("should answer alike for a print it already ran", () => {
		const source = "console.log(1);";
		const wrong = "console.log(2);";
		const first = behaviorDifference(source, wrong);

		expect(first).toHaveLength(1);
		expect(behaviorDifference(source, wrong)).toEqual(first);
		// Against another source the same print is right, each time it is asked.
		expect(behaviorDifference("console.log(1 + 1);", wrong)).toEqual([]);
		expect(behaviorDifference("console.log(1 + 1);", wrong)).toEqual([]);
		expect(behaviorDifference(source, wrong)).toEqual(first);
	});

	it("should run a print again after an answer it did not accept", () => {
		// `console.log` is the runner's own, so through it a print sees earlier runs:
		// this one is wrong on its first run alone, as one cut short would be.
		const printed =
			"console.log(console.log.constructor('return this.ran?1:(this.ran=2)')())";

		behaviorDifference("console.log(1);", printed);
		expect(behaviorDifference("console.log(1);", printed)).toEqual([]);
	});

	it("should report a printed script that times out", () => {
		const [report] =
			/** @type {import("../../helpers/syntaxInvariants/relations").Report[]} */ (
				behaviorDifference("console.log(1);", "for (;;) {}")
			);

		expect(report.what).toBe("times out");
		expect(report.repro).toContain("<timeout>");
	});

	it("should not run a script that loops or is too long", () => {
		expect(behaviorDifference("for (;;) {}", "")).toBeNull();
		expect(behaviorDifference(`/*${" ".repeat(20000)}*/`, "")).toBeNull();
	});
});
