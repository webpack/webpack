"use strict";

const NodeEnvironment =
	// For jest@29
	require("jest-environment-node").TestEnvironment ||
	// For jest@27
	require("jest-environment-node");

class CustomEnvironment extends NodeEnvironment {
	constructor(config, context) {
		// Deno holds `localStorage` in a SQLite file behind an accessor whose setter opens
		// it — every worker on one path, which answers `database is locked`. Taken off the
		// global first, so the assignment below is the plain property it is on Node.
		delete global.localStorage;
		delete global.sessionStorage;
		// TODO - regression in jest/Node@25.2.0, temporary fix
		global.localStorage = undefined;
		super(config, context);
		// Node and Deno expose `gc` behind `--expose-gc`; Bun has no such flag but
		// forces a full collection with `Bun.gc(true)`, so tests get the same global.
		const { Bun } = global;
		if (typeof this.global.gc !== "function" && Bun) {
			this.global.gc = () => Bun.gc(true);
		}
		// `ts-loader` loads TypeScript's ES modules with `require`, which Jest can't
		// before Node.js 24.9: `test/harness/typescript/` calls this one instead.
		this.global.__REQUIRE_TYPESCRIPT__ = (request) => require(request);
	}

	// Workaround for `Symbol('JEST_STATE_SYMBOL')`
	async handleTestEvent(event, state) {
		if (!this.global.JEST_STATE_SYMBOL) {
			this.global.JEST_STATE_SYMBOL = state;
		}
		// Only a run with coverage has hits, so no other loads the transform.
		if (event.name === "run_finish" && this.global.__COVERAGE_HITS__) {
			require("./coverageTransform").collectHits(this.global);
		}
	}
}

module.exports = CustomEnvironment;
