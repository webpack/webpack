/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { CompiledVisitorBucket, CompiledVisitorMap, EnclosedNodes, NodePathReads, VisitedTree, VisitorFn } from "./SourceProcessor.js" */

/**
 * The path members this overrides and reads.
 * @typedef {Pick<NodePathReads<number, never>, "node" | "ordinal" | "skipChildren" | "stop">} WalkControls
 */

/**
 * A node whose children a plugin skips, with its ordinal, since a walk reuses
 * node ids, and what a language keeps of the nodes it found inside it.
 * @typedef {{ node: number, ordinal: number, inside: EnclosedNodes | undefined }} SkippedNode
 */

/**
 * Where one plugin is in a run: whether it stopped, and the open nodes it skips
 * the children of. A closed one stays until its plugin's next visitor or skip.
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
		/** @type {Pick<WalkControls, "skipChildren" | "stop">} */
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
				exit: exit.length === 0 ? [] : [(path) => this._fire(exit, path, false)]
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
		// A walk entering a node again, where an edit moved it, decides afresh.
		if (entering) {
			for (const state of this._states) this._dropSkip(state, node);
		}
		const wasLeft = this._isLeft(node);
		// An edit can visit what it adds before it returns to its visitor.
		const outer = this._current;
		const outerEntering = this._entering;
		try {
			for (let i = 0; i < visitors.length; i++) {
				const state = this._states[visitors[i].plugin];
				if (state.stopped || this._isSkipping(state, node)) continue;
				this._current = state;
				this._entering = entering;
				visitors[i].visitor(path);
				if (!wasLeft && this._isLeft(node)) break;
			}
		} finally {
			// The visitor whose edit led here may catch what one threw.
			this._current = outer;
			this._entering = outerEntering;
		}
	}

	/**
	 * @param {number} node the node the walk is at
	 * @returns {boolean} whether an edit took it out of the tree or moved it
	 */
	_isLeft(node) {
		const edits = this._visited.edits();
		return edits !== undefined && edits.isLeft(node);
	}

	/**
	 * @param {PluginState} state a plugin's state
	 * @param {number} node a node
	 * @returns {void}
	 */
	_dropSkip(state, node) {
		if (state.skipped.length === 0) return;
		state.skipped = state.skipped.filter((skipped) => skipped.node !== node);
	}

	/**
	 * Drops the skips of the nodes the walk closed on the way.
	 * @param {PluginState} state a plugin's state
	 * @param {number} node the node the walk is at
	 * @returns {boolean} whether it is among the children of one the plugin skips
	 */
	_isSkipping(state, node) {
		if (state.skipped.length === 0) return false;
		const visited = this._visited;
		const edits = visited.edits();
		let skipping = false;
		state.skipped = state.skipped.filter((skipped) => {
			if (this._path.ordinal(skipped.node) !== skipped.ordinal) return false;
			if (skipped.node === node) return true;
			const encloses = visited.encloses(skipped.node, skipped);
			// Edits can visit a node beside an open one before they go on in it.
			const open =
				edits === undefined ? encloses : edits.isWalking(skipped.node);
			if (open && encloses) skipping = true;
			return open;
		});
		return skipping;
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
		this._dropSkip(state, node);
		state.skipped.push({
			node,
			ordinal: this._path.ordinal(node),
			inside: undefined
		});
		for (const other of this._states) {
			if (
				!other.stopped &&
				!this._isSkipping(other, node) &&
				other.skipped.every((skipped) => skipped.node !== node)
			) {
				return;
			}
		}
		this._languagePath.skipChildren();
	}
}

module.exports = VisitorIsolation;
