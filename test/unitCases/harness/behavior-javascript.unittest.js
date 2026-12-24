"use strict";

const { spawnSync } = require("child_process");
const { javascript } = require("webpack");
const { fixture } = require("../../helpers/fixture");
const {
	behaviorOf,
	runsModules
} = require("../../helpers/syntaxInvariants/javascript");
const vm = require("vm");

// These regressions exercise Node's native module evaluation and worker error propagation.
const testModules =
	!process.versions.bun &&
	!process.versions.deno &&
	typeof vm.SourceTextModule === "function" &&
	typeof vm.SourceTextModule.prototype.linkRequests === "function"
		? it
		: it.skip;

/**
 * @param {boolean} rejectOutside whether unrelated host code rejects too
 * @returns {import("child_process").SpawnSyncReturns<string>} the child outcome
 */
const moduleRejection = (rejectOutside) => {
	const source = fixture(
		"javascript",
		"prettier-tests-format-js-empty-paren-comment-empty-paren-comment-js-8c6dc82fb08b"
	);
	const { code } = new javascript.syntax.SourceProcessor().process(source, {
		mode: "minify"
	});
	// Node's module watchdog can orphan an outer-realm resolver promise when
	// evaluate returns a replacement timeout promise. Reproduce that ownership
	// boundary without depending on CPU load or a watchdog race.
	const worker = `const { workerData } = require('worker_threads');
const vm = require('vm');
const evaluate = vm.SourceTextModule.prototype.evaluate;
vm.SourceTextModule.prototype.evaluate = function(options) {
  const result = evaluate.call(this, options);
  if (this.status === 'errored') Promise.reject(this.error);
  return result;
};
const { behaviorOf } = require(${JSON.stringify(require.resolve("../../helpers/syntaxInvariants/javascript"))});
console.log(behaviorOf(workerData.source, true).transcript);
if (workerData.rejectOutside) Promise.reject(new Error('host rejection outside evaluation'));
setTimeout(() => {}, 50);`;
	return spawnSync(
		process.execPath,
		[
			"--experimental-vm-modules",
			"--no-warnings",
			"-e",
			`const { Worker } = require('worker_threads'); new Worker(${JSON.stringify(worker)}, { eval: true, workerData: { behaviorRunner: true, source: require('fs').readFileSync(0, 'utf8'), rejectOutside: ${JSON.stringify(rejectOutside)} } });`
		],
		{ input: code, encoding: "utf8", timeout: 5000 }
	);
};

describe("JavaScript fixture behavior", () => {
	(runsModules() ? it : it.skip)(
		"observes a module fixture's transcript",
		() => {
			const source = fixture("javascript", "minify-logical-guard-rest");
			expect(behaviorOf(source, true).transcript).toBe(
				"first,skip,1,before,before,after,end"
			);
		}
	);

	testModules(
		"keeps a module's outer-realm rejection inside its sandbox worker",
		() => {
			const result = moduleRejection(false);
			expect(result.stdout).toContain("f is not defined");
			expect(result.stderr).toBe("");
			expect(result.status).toBe(0);
		}
	);

	testModules(
		"still fails on a host rejection outside module evaluation",
		() => {
			const result = moduleRejection(true);
			expect(result.status).toBe(1);
			expect(result.stderr).toContain("host rejection outside evaluation");
		}
	);

	it.each([
		// a strict-mode assignment, then the receiver of a strict optional call
		["minify-assignment-targets-regexp", "toThrow throws TypeError"],
		["minify-optional-call-semantics-object", "toBe true"]
	])("observes in %s: %s", (name, expected) => {
		const source = fixture("javascript", name);
		expect(behaviorOf(source, false).transcript).toContain(expected);
	});

	it("tells an infinity from NaN and 0 from -0 in a transcript", () => {
		const source = fixture(
			"javascript",
			"minify-number-constant-semantics-patterns"
		);
		const transcripts = ["Number.NEGATIVE_INFINITY", "NaN", "0", "-0"].map(
			(value) =>
				behaviorOf(
					source.replace(
						"value = Number.NEGATIVE_INFINITY",
						`value = ${value}`
					),
					false
				).transcript
		);
		expect(new Set(transcripts).size).toBe(4);
	});
});
