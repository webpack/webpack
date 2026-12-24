/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const VisitorIsolation = require("./VisitorIsolation");
const locateVisitorError = require("./locateVisitorError");

/** @import { CompiledVisitorMap, NodePathReads, NodeVisits, OpenedRun, VisitedTree } from "./SourceProcessor.js" */
/** @import { WalkControls } from "./VisitorIsolation.js" */

/**
 * A path's member, whatever it takes and answers: the guard hands both on.
 * @typedef {(...args: (number | string)[]) => void} PathMember
 */

/**
 * @param {void | PromiseLike<void>} answer what a visitor returned
 * @returns {answer is PromiseLike<void>} whether it is to be waited for
 */
const isThenable = (answer) =>
	typeof answer === "object" &&
	answer !== null &&
	typeof answer.then === "function";

/**
 * One `processAsync` run whose visitors are waited for, one after another. The
 * language's walk state is parked while one is pending, so other runs go on.
 * @template {object} TPath
 * @extends {VisitorIsolation<TPath>}
 * @implements {NodeVisits}
 */
class AsyncVisitorRun extends VisitorIsolation {
	/**
	 * @param {CompiledVisitorMap<TPath>[]} maps each plugin's visitors, in the order they fire
	 * @param {TPath} languagePath the language's path
	 * @param {VisitedTree} visited what the language tells of its walk
	 * @param {TPath} path a path of this run's own, reading through the language's
	 */
	constructor(maps, languagePath, visited, path) {
		super(maps, path, visited);
		/** @type {CompiledVisitorMap<TPath>[]} this run's own: a visitor calling `use` changes the next one's */
		this._maps = [...maps];
		/** @type {boolean} whether every plugin stopped */
		this.stopped = false;
		/** @type {boolean} */
		this._skips = false;
		/** @type {Pick<WalkControls, "skipChildren" | "stop">} */
		this._languagePath = {
			stop: () => {
				this.stopped = true;
			},
			skipChildren: () => {
				this._skips = true;
			}
		};
		/** @type {OpenedRun | undefined} */
		this._opened = undefined;
		/** @type {boolean} whether the language's walk state is this run's */
		this._active = false;
		/** @type {boolean} */
		this._ended = false;
		this.begin();
		/** @type {TPath} what the visitors are handed, which stays readable once they waited */
		this.path = this._guard(languagePath);
	}

	/**
	 * @param {TPath} languagePath the language's path
	 * @returns {TPath} a path whose every member reads this run's walk, wherever it is called from
	 */
	_guard(languagePath) {
		const path = /** @type {TPath & Record<string, PathMember>} */ (this._path);
		/** @type {TPath} */
		const guarded = Object.create(languagePath);
		/** @type {Map<string, boolean>} by member, whether it is called rather than read */
		const members = new Map([["state", false]]);
		for (
			let holder = languagePath;
			holder !== Object.prototype;
			holder = Object.getPrototypeOf(holder)
		) {
			for (const name of Object.getOwnPropertyNames(holder)) {
				if (members.has(name) || name === "constructor") continue;
				const { value } = /** @type {TypedPropertyDescriptor<PathMember>} */ (
					Object.getOwnPropertyDescriptor(holder, name)
				);
				members.set(name, typeof value === "function");
			}
		}
		for (const [name, called] of members) {
			Object.defineProperty(
				guarded,
				name,
				called
					? {
							/** @type {PathMember} */
							value: (...args) => this._within(() => path[name](...args))
						}
					: { get: () => this._within(() => path[name]) }
			);
		}
		return guarded;
	}

	/**
	 * @template T
	 * @param {() => T} read what reads or edits the walk
	 * @returns {T} its answer, read with the walk's state in place
	 */
	_within(read) {
		if (this._active) return read();
		if (this._ended) {
			throw new Error(
				"SourceProcessor: a visitor's path was used after its processAsync() run ended; await what uses it"
			);
		}
		const opened = /** @type {OpenedRun} */ (this._opened);
		opened.resume();
		this._active = true;
		try {
			return read();
		} finally {
			this._active = false;
			opened.suspend();
		}
	}

	/**
	 * Fires a node's visitors of one phase, waiting for each that asks to.
	 * @param {number} node the node the walk is at
	 * @param {boolean} entering whether they are its `enter` visitors
	 * @returns {Iterator<PromiseLike<void>, boolean, void> & { [Symbol.iterator](): Iterator<PromiseLike<void>, boolean, void> }} whether the walk goes into the node's children
	 */
	*fire(node, entering) {
		const path = /** @type {TPath & NodePathReads<number, never>} */ (
			this._path
		);
		const type = path.type(node);
		const phase = entering ? "enter" : "exit";
		if (entering) {
			for (const state of this._states) this._dropSkip(state, node);
		}
		this._skips = false;
		const wasLeft = this._isLeft(node);
		for (const { plugin, visitor } of this._visitorsOf(
			this._maps,
			type,
			phase
		)) {
			const state = this._states[plugin];
			if (state.stopped || this._isSkipping(state, node)) continue;
			this._current = state;
			this._entering = entering;
			try {
				const answer = visitor(this.path);
				if (isThenable(answer)) yield answer;
			} catch (error) {
				throw locateVisitorError(error, path, this._visited.nodeTypes);
			}
			this._current = undefined;
			if (!wasLeft && this._isLeft(node)) break;
		}
		return !this._skips;
	}

	/**
	 * Takes the walk from one visitor that has to be waited for to the next.
	 * @param {OpenedRun} opened the language's run
	 * @returns {Promise<void>} settled once the walk is over
	 */
	async run(opened) {
		this._opened = opened;
		const { steps } = opened;
		let step = () => steps.next();
		try {
			for (;;) {
				const { done, value } = this._within(step);
				if (done) return;
				try {
					await value;
					step = () => steps.next();
				} catch (error) {
					step = () => steps.throw(error);
				}
			}
		} finally {
			this._ended = true;
		}
	}
}

module.exports = AsyncVisitorRun;
