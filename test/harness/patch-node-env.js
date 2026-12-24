"use strict";

const NodeEnvironment =
	// For jest@29
	require("jest-environment-node").TestEnvironment ||
	// For jest@27
	require("jest-environment-node");

/** @import { EnvironmentContext, JestEnvironmentConfig } from "@jest/environment" */
/** @import { Circus } from "@jest/types" */

class CustomEnvironment extends NodeEnvironment {
	/**
	 * @param {JestEnvironmentConfig} config the project's configuration
	 * @param {EnvironmentContext} context the test file's context
	 */
	constructor(config, context) {
		// Deno holds `localStorage` in a SQLite file behind an accessor whose setter opens
		// it — every worker on one path, which answers `database is locked`. Taken off the
		// global first, so the assignment below is the plain property it is on Node.
		/** @type {{ localStorage?: Storage, sessionStorage?: Storage, Bun?: { gc: (force: boolean) => void } }} */
		const hostGlobal = global;
		delete hostGlobal.localStorage;
		delete hostGlobal.sessionStorage;
		// TODO - regression in jest/Node@25.2.0, temporary fix
		hostGlobal.localStorage = undefined;
		super(config, context);
		// Node and Deno expose `gc` behind `--expose-gc`; Bun has no such flag but
		// forces a full collection with `Bun.gc(true)`, so tests get the same global.
		const { Bun } = hostGlobal;
		if (typeof this.global.gc !== "function" && Bun) {
			this.global.gc = /** @type {NodeJS.GCFunction} */ (() => Bun.gc(true));
		}
		// `ts-loader` loads TypeScript's ES modules with `require`, which Jest can't
		// before Node.js 24.9: `test/harness/typescript/` calls this one instead.
		this.global.__REQUIRE_TYPESCRIPT__ = (/** @type {string} */ request) =>
			require(request);
	}

	/**
	 * Workaround for `Symbol('JEST_STATE_SYMBOL')`
	 * @param {Circus.AsyncEvent | Circus.SyncEvent} event what the runner reports
	 * @param {Circus.State} state the runner's state
	 * @returns {Promise<void>} settled once handled
	 */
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
