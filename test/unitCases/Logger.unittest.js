"use strict";

const { Logger, LogType } = require("../../lib/logging/Logger");

/** @typedef {import("../../lib/logging/Logger").LogTypeEnum} LogTypeEnum */
/** @typedef {[LogTypeEnum, (string | number)[]]} Entry a log type with its args, here a label and a time */

/**
 * @returns {{ logger: Logger, entries: Entry[] }} a logger recording what it logged
 */
const createLogger = () => {
	/** @type {Entry[]} */
	const entries = [];
	const logger = new Logger(
		(type, args) => entries.push([type, args || []]),
		(name) => createLogger().logger
	);
	return { logger, entries };
};

describe("Logger", () => {
	it("should log the elapsed time of a started label", () => {
		const { logger, entries } = createLogger();
		logger.time("build");
		logger.timeLog("build");
		logger.timeEnd("build");
		expect(entries).toHaveLength(2);
		for (const [type, args] of entries) {
			expect(type).toBe(LogType.time);
			expect(args[0]).toBe("build");
			expect(typeof args[1]).toBe("number");
			expect(typeof args[2]).toBe("number");
		}
	});

	it("should throw for a label that was never started", () => {
		const { logger } = createLogger();
		expect(() => logger.timeLog("missing")).toThrow(
			"No such label 'missing' for Logger.timeLog()"
		);
		expect(() => logger.timeEnd("missing")).toThrow(
			"No such label 'missing' for Logger.timeEnd()"
		);
		expect(() => logger.timeAggregate("missing")).toThrow(
			"No such label 'missing' for Logger.timeAggregate()"
		);
	});

	it("should throw once a label has been ended", () => {
		const { logger } = createLogger();
		logger.time("build");
		logger.timeEnd("build");
		expect(() => logger.timeEnd("build")).toThrow(
			"No such label 'build' for Logger.timeEnd()"
		);
	});

	it("should sum the aggregated times of a label", () => {
		const { logger, entries } = createLogger();
		logger.time("hash");
		logger.timeAggregate("hash");
		logger.time("hash");
		logger.timeAggregate("hash");
		expect(entries).toHaveLength(0);
		logger.timeAggregateEnd("hash");
		expect(entries).toHaveLength(1);
		expect(entries[0][0]).toBe(LogType.time);
		expect(entries[0][1][0]).toBe("hash");
	});

	it("should ignore ending an aggregate that was never collected", () => {
		const { logger, entries } = createLogger();
		logger.timeAggregateEnd("never");
		logger.time("other");
		logger.timeAggregate("other");
		logger.timeAggregateEnd("missing");
		expect(entries).toHaveLength(0);
	});
});

describe("Logger outside Node.js", () => {
	/** @type {PropertyDescriptor} */
	let versions;
	/** @type {PropertyDescriptor | undefined} */
	let performanceDescriptor;

	beforeEach(() => {
		versions = /** @type {PropertyDescriptor} */ (
			Object.getOwnPropertyDescriptor(process, "versions")
		);
		performanceDescriptor = Object.getOwnPropertyDescriptor(
			globalThis,
			"performance"
		);
		// A page has no `process.versions.node`, so the logger reads `performance`.
		Object.defineProperty(process, "versions", {
			value: {},
			configurable: true
		});
	});

	afterEach(() => {
		Object.defineProperty(process, "versions", versions);
		if (performanceDescriptor) {
			Object.defineProperty(globalThis, "performance", performanceDescriptor);
		}
		jest.restoreAllMocks();
	});

	/**
	 * @param {number[]} times what the clock reads, in milliseconds, call by call
	 * @param {boolean} hasPerformance whether `performance.now()` is the clock, else `Date.now()`
	 * @returns {(string | number)[]} what `timeEnd` logged
	 */
	const timeBetween = (times, hasPerformance) => {
		const now = () => /** @type {number} */ (times.shift());
		if (hasPerformance) {
			Object.defineProperty(globalThis, "performance", {
				value: { now },
				configurable: true
			});
		} else {
			Object.defineProperty(globalThis, "performance", {
				value: undefined,
				configurable: true
			});
			jest.spyOn(Date, "now").mockImplementation(now);
		}
		/** @type {(string | number)[]} */
		let logged = [];
		jest.isolateModules(() => {
			const { Logger: PageLogger } = require("../../lib/logging/Logger");

			const logger = new PageLogger(
				(type, args) => {
					logged = args || [];
				},
				() => logger
			);
			logger.time("build");
			logger.timeEnd("build");
		});
		return logged;
	};

	it("should time a label with performance.now()", () => {
		expect(timeBetween([1000.9, 2000.1], true)).toEqual([
			"build",
			0,
			999200000
		]);
	});

	it("should carry a rounded-up second", () => {
		expect(timeBetween([999.9999999, 1000.5], true)).toEqual([
			"build",
			0,
			500000
		]);
	});

	it("should time a label with Date.now() without performance", () => {
		expect(timeBetween([5000, 5003], false)).toEqual(["build", 0, 3000000]);
	});
});
