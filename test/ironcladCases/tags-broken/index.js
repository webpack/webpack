"use strict";

// What breaks the rule its tag says, at the place the file as written has it.

/**
 * @borrow input
 * @param {{ size: number }} input read
 */
const write = (input) => { /** @mut */ const own = { size: 1 }; own.size++; input.size = 2; };

/**
 * @once done
 * @param {() => void} done called once
 */
const twice = (done) => {
	done();
	done();
};

class Watcher {
	/** @drop */
	close() {}

	poll() {}
}

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		write({ size: 0 });
		twice(() => {});
		const { list, /** @mut */ other } = { list: [], other: [] };
		list.push(1);
		other.push(1);
		const late = new Watcher();
		late.close();
		late.poll();
		const missed = new Watcher();
		missed.poll();
	}
};
