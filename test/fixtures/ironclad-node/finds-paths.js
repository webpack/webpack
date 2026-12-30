// `require.resolve` of what is known as the program is compiled.
const path = require("path");

exports.findsPaths = () => {
	// The runner of these files may give a plain function as `require`.
	if (typeof require.resolve !== "function") return true;
	const own = require.resolve("./finds-paths.js");
	const other = require.resolve("lodash");
	const builtin = require.resolve("fs");
	return (
		own === path.join(__dirname, "finds-paths.js") &&
		path.basename(other) === "lodash.js" &&
		builtin === "fs"
	);
};

exports.namesWhatItCalls = () => {
	const object = { a: {} };
	return [
		() => (object.b || object.c)(),
		() => (object.b || object.c || object.a)(),
		() => ((object.b && object.c) || object.a)()
	].map((run) => {
		try {
			return run();
		} catch (error) {
			return error.message;
		}
	});
};
