"use strict";

const { spawnSync } = require("child_process");
const { javascript } = require("webpack");
const { SourceProcessor } = require("webpack");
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
	const { code } = new SourceProcessor(javascript.language).processSync(
		source,
		{
			mode: "minify"
		}
	);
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
			`const { Worker } = require('worker_threads'); new Worker(${JSON.stringify(worker)}, { eval: true, workerData: { source: require('fs').readFileSync(0, 'utf8'), rejectOutside: ${JSON.stringify(rejectOutside)} } });`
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

	it("runs strict-mode assignment fixtures in strict mode", () => {
		const source = fixture("javascript", "minify-assignment-targets-regexp");
		expect(behaviorOf(source, false).transcript).toContain(
			"toThrow throws TypeError"
		);
	});

	it("observes the receiver of a strict optional call", () => {
		const source = fixture(
			"javascript",
			"minify-optional-call-semantics-object"
		);
		expect(behaviorOf(source, false).transcript).toContain("toBe true");
	});

	it("distinguishes an infinity from NaN in a fixture transcript", () => {
		const source = fixture(
			"javascript",
			"minify-number-constant-semantics-patterns"
		);
		const changed = source.replace(
			"value = Number.NEGATIVE_INFINITY",
			"value = NaN"
		);
		expect(behaviorOf(source, false).transcript).not.toBe(
			behaviorOf(changed, false).transcript
		);
		const zero = source.replace(
			"value = Number.NEGATIVE_INFINITY",
			"value = 0"
		);
		const negativeZero = source.replace(
			"value = Number.NEGATIVE_INFINITY",
			"value = -0"
		);
		expect(behaviorOf(zero, false).transcript).not.toBe(
			behaviorOf(negativeZero, false).transcript
		);
	});
});
