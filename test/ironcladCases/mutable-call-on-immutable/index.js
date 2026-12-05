"use strict";

// Rust's "cannot borrow `group` as mutable": `push_chunk(&mut self)` called
// through an immutable binding, or from a method that only has `&self`.
class ChunkGroup {
	constructor() {
		this.chunks = [];
	}

	/**
	 * @mut this
	 * @param {{ id: number }} chunk the chunk to add
	 */
	pushChunk(chunk) {
		this.chunks.push(chunk);
	}

	/**
	 * @returns {number} how many chunks there are
	 */
	count() {
		return this.chunks.length;
	}

	/**
	 * Only `&self`, yet it adds a chunk.
	 * @returns {number} how many chunks there are
	 */
	countAfterPadding() {
		this.pushChunk({ id: -1 });
		return this.count();
	}
}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		const group = new ChunkGroup();
		group.pushChunk({ id: i });
		group.count();
		/** @mut */
		const owned = new ChunkGroup();
		owned.pushChunk({ id: i });
		owned.countAfterPadding();
	}
};
