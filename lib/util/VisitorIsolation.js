/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { CompiledVisitorBucket, CompiledVisitorMap, NodePathReads, VisitedTree, VisitorFn } from "./SourceProcessor.js" */

/**
 * The path members this overrides and reads.
 * @typedef {Pick<NodePathReads<number, never>, "node" | "ordinal" | "skipChildren" | "stop">} WalkControls
 */

/**
 * A node whose children a plugin skips, with its ordinal, since a walk reuses
 * node ids.
 * @typedef {{ node: number, ordinal: number }} SkippedNode
 */

/**
 * Where one plugin is in a run: whether it stopped, and the nodes it skips the
 * children of that the walk has not left. An edit can put one before another.
 * @typedef {{ stopped: boolean, skipped: SkippedNode[] }} PluginState
 */

/**
 * What a run nested in a visitor puts back as it ends.
 * @typedef {{ states: PluginState[], current: PluginState | undefined, entering: boolean, stop: () => void, skipChildren: () => void }} OuterRun
 */

/**
 * @template TPath
 * @typedef {{ plugin: number, visitor: VisitorFn<TPath> }} PluginVisitor
 */

/**
 * Several plugins' visitors as the one map a walk dispatches from. Each plugin's
 * `stop()` and `skipChildren()` hold back its own visitors alone.
 * @template TPath
 */
class VisitorIsolation {
	/**
	 * @param {CompiledVisitorMap<TPath>[]} maps each plugin's visitors, in the order they fire
	 * @param {TPath} path the path the visitors are handed, which gets its own `stop` and `skipChildren`
	 * @param {VisitedTree} visited what the language tells of its walk
	 */
	constructor(maps, path, visited) {
		/** @type {VisitedTree} */
		this._visited = visited;
		/** @type {number} */
		this._pluginCount = maps.length;
		/** @type {PluginState[]} */
		this._states = [];
		// The plugin whose visitor runs, and whether it is an `enter` one.
		/** @type {PluginState | undefined} */
		this._current = undefined;
		/** @type {boolean} */
		this._entering = false;
		/** @type {TPath & WalkControls} */
		this._path = /** @type {TPath & WalkControls} */ (path);
		// What stops and skips for every plugin.
		/** @type {WalkControls} */
		this._languagePath = Object.getPrototypeOf(path);
		/** @type {() => void} */
		this._stopPlugin = () => this._stop();
		/** @type {() => void} */
		this._skipInPlugin = () => this._skipChildren();
		/** @type {CompiledVisitorMap<TPath>} */
		this.visitors = this._merge(maps);
	}

	/**
	 * Starts a run, every plugin's visitors firing again.
	 * @returns {OuterRun} where the run it is nested in was, for {@link end}
	 */
	begin() {
		const outer = {
			states: this._states,
			current: this._current,
			entering: this._entering,
			stop: this._path.stop,
			skipChildren: this._path.skipChildren
		};
		this._states = [];
		for (let i = 0; i < this._pluginCount; i++) {
			this._states.push({ stopped: false, skipped: [] });
		}
		this._current = undefined;
		this._path.stop = this._stopPlugin;
		this._path.skipChildren = this._skipInPlugin;
		return outer;
	}

	/**
	 * @param {OuterRun} outer what {@link begin} returned
	 * @returns {void}
	 */
	end(outer) {
		this._states = outer.states;
		this._current = outer.current;
		this._entering = outer.entering;
		this._path.stop = outer.stop;
		this._path.skipChildren = outer.skipChildren;
	}

	/**
	 * @param {CompiledVisitorMap<TPath>[]} maps each plugin's visitors
	 * @returns {CompiledVisitorMap<TPath>} one visitor a node type and phase, firing every plugin's
	 */
	_merge(maps) {
		/** @type {CompiledVisitorMap<TPath>} */
		const merged = [];
		const typeCount = Math.max(...maps.map((map) => map.length));
		for (let type = 0; type < typeCount; type++) {
			const enter = this._visitorsOf(maps, type, "enter");
			const exit = this._visitorsOf(maps, type, "exit");
			if (enter.length === 0 && exit.length === 0) continue;
			merged[type] = {
				enter:
					enter.length === 0 ? [] : [(path) => this._fire(enter, path, true)],
				exit: [
					(path) => {
						this._fire(exit, path, false);
						this._endSkips();
					}
				]
			};
		}
		return merged;
	}

	/**
	 * @param {CompiledVisitorMap<TPath>[]} maps each plugin's visitors
	 * @param {number} type a `NodeType`
	 * @param {keyof CompiledVisitorBucket<TPath>} phase which of its visitors
	 * @returns {PluginVisitor<TPath>[]} them, with the plugin each is of
	 */
	_visitorsOf(maps, type, phase) {
		/** @type {PluginVisitor<TPath>[]} */
		const visitors = [];
		for (let plugin = 0; plugin < maps.length; plugin++) {
			const bucket = maps[plugin][type];
			if (bucket === undefined) continue;
			for (const visitor of bucket[phase]) visitors.push({ plugin, visitor });
		}
		return visitors;
	}

	/**
	 * Fires the visitors of the plugins that neither stopped nor skip the node,
	 * up to one that takes it out of the tree.
	 * @param {PluginVisitor<TPath>[]} visitors the visitors
	 * @param {TPath} path the path they are handed
	 * @param {boolean} entering whether they are `enter` visitors
	 * @returns {void}
	 */
	_fire(visitors, path, entering) {
		const { node } = this._path;
		const visited = this._visited;
		const wasLeft = visited.isLeft(node);
		this._entering = entering;
		for (let i = 0; i < visitors.length; i++) {
			const state = this._states[visitors[i].plugin];
			if (state.stopped || this._isSkipping(state, node)) continue;
			this._current = state;
			visitors[i].visitor(path);
			if (!wasLeft && visited.isLeft(node)) break;
		}
		this._current = undefined;
	}

	/**
	 * @param {PluginState} state a plugin's state
	 * @param {number} node the node the walk is at
	 * @returns {boolean} whether it is among the children of one the plugin skips
	 */
	_isSkipping(state, node) {
		for (const skipped of state.skipped) {
			if (
				skipped.node !== node &&
				this._visited.encloses(skipped.node) &&
				this._path.ordinal(skipped.node) === skipped.ordinal
			) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Drops the skips of the node the walk leaves.
	 * @returns {void}
	 */
	_endSkips() {
		const { node } = this._path;
		for (const state of this._states) {
			if (state.skipped.length !== 0) {
				state.skipped = state.skipped.filter(
					(skipped) => skipped.node !== node
				);
			}
		}
	}

	/**
	 * Stops the current plugin, and the walk once every plugin stopped.
	 * @returns {void}
	 */
	_stop() {
		if (this._current === undefined) return;
		this._current.stopped = true;
		if (this._states.every((state) => state.stopped)) this._languagePath.stop();
	}

	/**
	 * Skips the current node's children for the current plugin, and for the walk
	 * once no plugin visits them.
	 * @returns {void}
	 */
	_skipChildren() {
		const state = this._current;
		if (state === undefined || !this._entering) return;
		const { node } = this._path;
		const ordinal = this._path.ordinal(node);
		state.skipped.push({ node, ordinal });
		for (const other of this._states) {
			if (
				!other.stopped &&
				other.skipped.every(
					(skipped) => !(skipped.node === node && skipped.ordinal === ordinal)
				) &&
				!this._isSkipping(other, node)
			) {
				return;
			}
		}
		this._languagePath.skipChildren();
	}
}

module.exports = VisitorIsolation;
