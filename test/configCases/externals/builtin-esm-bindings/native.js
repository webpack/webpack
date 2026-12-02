import fs, { readFile } from "fs";
import * as namespace from "fs";
import { syncBuiltinESMExports } from "module";

const original = fs.readFile;
/** @returns {void} */
const replacement = () => {};

try {
	fs.readFile = replacement;
	const beforeSync = [readFile === original, namespace.readFile === original];
	syncBuiltinESMExports();
	const afterSync = [
		readFile === replacement,
		namespace.readFile === replacement
	];
	console.log(JSON.stringify({ beforeSync, afterSync }));
} finally {
	fs.readFile = original;
	syncBuiltinESMExports();
}
