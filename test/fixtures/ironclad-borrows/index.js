"use strict";

// Twins of ironclad's move and borrow cases in the compiled subset, each named
// after its case in `test/ironcladCases/`; `main.rs` is their Rust twin.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

class Chunk {
	/**
	 * @param {i32} size its size
	 */
	constructor(size) {
		this.size = size;
	}
}

class ChunkGroup {
	constructor() {
		this.total = 0;
	}

	/**
	 * @param {Chunk} chunk the chunk to add, taken by move
	 * @returns {void}
	 */
	pushChunk(chunk) {
		this.total += chunk.size;
	}

	/**
	 * @returns {void}
	 */
	reset() {
		this.total = 0;
	}
}

class Watcher {
	/**
	 * @param {i32} path what it watches, as a number
	 */
	constructor(path) {
		this.path = path;
	}

	/**
	 * @returns {i32} what it watches
	 */
	poll() {
		return this.path;
	}

	/** Rust's `impl Drop`, run by `x[Symbol.dispose]()`. */
	[Symbol.dispose]() {}
}

/**
 * @param {Chunk} chunk a chunk, taken by move
 * @returns {i32} its size
 */
function consume(chunk) {
	return chunk.size;
}

/**
 * @param {Borrowed<Chunk>} input a chunk, lent read-only
 * @returns {i32} its size, grown
 */
function grow(input) {
	input.size += 1;
	return input.size;
}

/**
 * @param {MutablyBorrowed<Int32Array>} target where to add
 * @param {Borrowed<Int32Array>} source what to add
 * @returns {void}
 */
function merge(target, source) {
	target[0] += source[0];
}

/**
 * @param {MutablyBorrowed<Int32Array>} first one array
 * @param {MutablyBorrowed<Int32Array>} second another
 * @returns {void}
 */
function swap(first, second) {
	const value = first[0];
	first[0] = second[0];
	second[0] = value;
}

/**
 * @param {Borrowed<Chunk>} view a chunk, lent
 * @param {Chunk} owner a chunk, taken by move
 * @returns {i32} both sizes
 */
function viewThenTake(view, owner) {
	return view.size + owner.size;
}

/**
 * @param {Borrowed<Chunk>} chunk a chunk, lent
 * @returns {Chunk} it, which is not this function's to give
 */
function giveBack(chunk) {
	return chunk;
}

/**
 * @returns {i32} rejected: E0382
 */
function moveBindingUsedAfter() {
	const options = new Chunk(1);
	const normalized = options;
	return normalized.size + options.size;
}

/**
 * @returns {i32} rejected: E0382
 */
function moveCallUsedAfter() {
	/** @type {Mutable<ChunkGroup>} */
	const group = new ChunkGroup();
	const chunk = new Chunk(2);
	group.pushChunk(chunk);
	return chunk.size;
}

/**
 * @returns {i32} rejected: E0382, the chunk moved in an earlier iteration
 */
function moveCallInLoop() {
	const chunk = new Chunk(3);
	let total = 0;
	for (let i = 0; i < 3; i++) total += consume(chunk);
	return total;
}

/**
 * @param {i32} flag whether to move it
 * @returns {i32} rejected: E0382, moved on one path
 */
function moveOnOnePath(flag) {
	const chunk = new Chunk(4);
	if (flag > 0) consume(chunk);
	return chunk.size;
}

/**
 * @returns {i32} rejected: E0594 through a shared borrow, in `grow`
 */
function borrowMutated() {
	const input = new Chunk(5);
	return grow(input);
}

/**
 * @returns {void} rejected: E0502
 */
function borrowMutAliased() {
	/** @type {Mutable<Int32Array>} */
	const options = new Int32Array(1);
	merge(options, options);
}

/**
 * @returns {void} rejected: E0499
 */
function borrowMutTwice() {
	/** @type {Mutable<Int32Array>} */
	const pair = new Int32Array(1);
	swap(pair, pair);
}

/**
 * @returns {void} rejected: E0596 and E0594, `pair` not declared `Mutable<T>`
 */
function notDeclaredMutable() {
	const pair = new Int32Array(1);
	pair[0] = 1;
	merge(pair, pair);
}

/**
 * @returns {i32} rejected: E0505
 */
function movedWhileBorrowed() {
	const chunk = new Chunk(6);
	return viewThenTake(chunk, chunk);
}

/**
 * @returns {void} rejected at `group.reset()`: E0596, `reset` writes `this`, so takes `&mut self`
 */
function mutThroughShared() {
	const group = new ChunkGroup();
	group.reset();
	const chunk = new Chunk(1);
	group.pushChunk(chunk);
}

/**
 * @param {i32} size a size
 * @returns {i32} accepted: each chunk moves once, on every path
 */
function movesHonoured(size) {
	/** @type {Mutable<ChunkGroup>} */
	const group = new ChunkGroup();
	const first = new Chunk(size);
	const second = first;
	if (size > 2) {
		group.pushChunk(second);
	} else {
		consume(second);
	}
	for (let i = 0; i < 3; i++) {
		const chunk = new Chunk(i);
		group.pushChunk(chunk);
	}
	return group.total;
}

/**
 * @param {Borrowed<Chunk>} chunk a chunk, lent
 * @returns {i32} rejected: E0507, a borrow moved into `consume`
 */
function passOnBorrowed(chunk) {
	return consume(chunk);
}

/**
 * @param {Borrowed<Int32Array>} column a column, lent read-only
 * @returns {void} rejected: E0596, lent on mutably
 */
function lendBorrowedMutably(column) {
	const other = new Int32Array(1);
	merge(column, other);
}

/**
 * @returns {void} rejected: E0594, `chunk` not declared `Mutable<T>`
 */
function writeNotMutable() {
	const chunk = new Chunk(1);
	chunk.size = 2;
}

/**
 * @returns {void} rejected: E0382, dropped twice
 */
function dropTwice() {
	const watcher = new Watcher(1);
	watcher[Symbol.dispose]();
	watcher[Symbol.dispose]();
}

/**
 * @returns {i32} rejected: E0382, used after its drop
 */
function dropUsedAfter() {
	const watcher = new Watcher(2);
	watcher[Symbol.dispose]();
	return watcher.poll();
}

/**
 * @returns {void} rejected: E0596, a push needs `Mutable<T>`
 */
function pushNotMutable() {
	const list = [1];
	list.push(2);
}

/**
 * @returns {i32} rejected: E0382, the array moved
 */
function listUsedAfterMove() {
	const list = [1];
	const moved = list;
	return moved.length + list.length;
}

/**
 * @returns {void} rejected: E0596, an insert needs `Mutable<T>`
 */
function insertNotMutable() {
	/** @type {Map<i32, i32>} */
	const counts = new Map();
	counts.set(1, 2);
}

const LIMITS = [1, 2];

/**
 * @returns {void} rejected: E0596, a module-level table is never written
 */
function staticNotMutable() {
	LIMITS.push(3);
}

/**
 * @param {i32[]} list a list it owns
 * @returns {i32} its length
 */
function consumeList(list) {
	return list.length;
}

/**
 * @returns {i32} rejected: E0507, a module-level table is lent, never moved
 */
function staticMoved() {
	return consumeList(LIMITS);
}

class Bundle {
	constructor() {
		/** @type {i32[]} */
		this.modules = [];
		this.size = 0;
	}

	/**
	 * @param {i32} module a module
	 * @returns {void}
	 */
	add(module) {
		this.modules.push(module);
	}
}

/**
 * @returns {void} rejected: E0502, the loop lends the array
 */
function pushWhileIterating() {
	/** @type {Mutable<number[]>} */
	const list = [1];
	for (const item of list) list.push(item);
}

/**
 * @returns {void} rejected: E0502, an item write borrows the whole array
 */
function writeWhileIterating() {
	/** @type {Mutable<number[]>} */
	const list = [1];
	for (const item of list) list[0] = item;
}

/**
 * @returns {i32} accepted: the loop lends `modules`, not `size`
 */
function fieldWhileIterating() {
	/** @type {Mutable<Bundle>} */
	const bundle = new Bundle();
	for (const module of bundle.modules) bundle.size += module;
	return bundle.size;
}

/**
 * @returns {void} rejected: E0502, a `&mut self` method borrows all of `bundle`
 */
function methodWhileIterating() {
	/** @type {Mutable<Bundle>} */
	const bundle = new Bundle();
	for (const module of bundle.modules) bundle.add(module);
}

/**
 * @returns {void} rejected: E0506, the field the loop lends is replaced
 */
function assignWhileIterating() {
	/** @type {Mutable<Bundle>} */
	const bundle = new Bundle();
	for (const module of bundle.modules) bundle.modules = [module];
}

/**
 * @param {i32} value a value
 * @returns {i32} rejected: E0381, only one branch assigns it
 */
function unassignedOnOnePath(value) {
	let sign;
	if (value > 0) sign = 1;
	return sign;
}

/**
 * @param {i32} value a value
 * @returns {i32} rejected: E0381, a `switch` with no `default` may assign nothing
 */
function unassignedPastSwitch(value) {
	let kind;
	switch (value) {
		case 1:
			kind = 10;
			break;
		case 2:
			kind = 20;
	}
	return kind;
}

/**
 * @param {i32} value a count
 * @returns {i32} rejected: E0381, a loop may run its body no time
 */
function unassignedPastLoop(value) {
	let last;
	for (let i = 0; i < value; i++) last = i;
	return last;
}

module.exports = {
	borrowMutAliased,
	borrowMutTwice,
	borrowMutated,
	moveBindingUsedAfter,
	moveCallInLoop,
	moveCallUsedAfter,
	moveOnOnePath,
	movedWhileBorrowed,
	movesHonoured,
	mutThroughShared,
	notDeclaredMutable
};
