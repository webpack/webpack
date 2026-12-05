"use strict";

// A call inside an optional chain moves its arguments like any other, and
// the chain still short-circuits: `a?.f(x)` skips `f(x)` when `a` is nullish.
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
	group?.pushChunk(chunk);
	void chunk.name;
	const missing = null;
	if (missing?.pushChunk(chunk) !== undefined) throw new Error("not skipped");
};
