"use strict";

// Rust's E0382 through a call: `pushChunk` takes `chunk` by value, as every
// parameter that says nothing does, so the caller may not use it afterwards.
class ChunkGroup {
	constructor() {
		this.chunks = /** @mut */ [];
	}

	/**
	 * @mut this
	 * @param {{ name: string }} chunk the chunk to add
	 */
	pushChunk(chunk) {
		this.chunks.push(chunk);
	}
}

module.exports.run = () => {
	/** @mut */
	const group = new ChunkGroup();
	const chunk = { name: "main" };
	group.pushChunk(chunk);
	void chunk.name;
};
