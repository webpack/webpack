"use strict";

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
	 * @param {Chunk} chunk the chunk to add, taken by move and released here
	 * @returns {void}
	 */
	pushChunk(chunk) {
		this.total += chunk.size;
	}
}

/**
 * @param {Chunk} chunk a chunk, taken by move
 * @returns {i32} its size
 */
function consume(chunk) {
	return chunk.size;
}

/**
 * @param {Int32Array} column a column, taken by move
 * @returns {Int32Array} it, moved back out
 */
function passThrough(column) {
	return column;
}

/**
 * @param {i32} size a size
 * @returns {i32} what the moves add up to; each chunk is released once, wherever it moved
 */
function movesHonoured(size) {
	/** @type {Mutable<ChunkGroup>} */
	const group = new ChunkGroup();
	const first = new Chunk(size);
	const second = first;
	// Moved on one path only: the drop flag releases it at the end otherwise.
	const kept = new Chunk(size * 2);
	if (size > 2) {
		group.pushChunk(second);
		group.pushChunk(kept);
	} else {
		consume(second);
	}
	for (let i = 0; i < 3; i++) {
		const chunk = new Chunk(i);
		group.pushChunk(chunk);
	}
	return group.total + consume(new Chunk(1));
}

/**
 * @param {i32} length a length
 * @returns {i32} the length of an array moved into a function and back
 */
function roundTrip(length) {
	const column = new Int32Array(length);
	const back = passThrough(column);
	return back.length;
}

module.exports = { movesHonoured, roundTrip };
