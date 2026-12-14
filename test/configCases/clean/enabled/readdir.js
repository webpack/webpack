const fs = require('fs');
const path = require('path');

/**
 * @param {string} path path
 * @returns {string} path
 */
function handlePath(path) {
	return path.replace(/\\/g, "/");
}

/**
 * @param {string} from from
 * @returns {{ files: string[], directories: string[] }}
 */
module.exports = function readDir(from) {
	/** @type {string[]} */
	const collectedFiles = [];
	/** @type {string[]} */
	const collectedDirectories = [];
	const stack = [from];
	let cursor;

	while ((cursor = stack.pop())) {
		const stat = fs.statSync(cursor);

		if (stat.isDirectory()) {
			const items = fs.readdirSync(cursor);

			if (from !== cursor) {
				const relative = path.relative(from, cursor);
				collectedDirectories.push(handlePath(relative));
			}

			for (let i = 0; i < items.length; i++) {
				stack.push(path.join(cursor, items[i]));
			}
		} else if (!cursor.endsWith(".LICENSE.txt")) {
			// a minimizer extracts comments into `*.LICENSE.txt` beside a bundle
			const relative = path.relative(from, cursor);
			collectedFiles.push(handlePath(relative));
		}
	}

	// Sort so the snapshot is stable across runtimes (Deno's `fs.readdirSync`
	// returns entries in a different order than Node).
	return {
		files: collectedFiles.sort(),
		directories: collectedDirectories.sort()
	};
}
