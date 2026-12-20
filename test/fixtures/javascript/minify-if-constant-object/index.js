(function () {
	const options = { verbose: true };
	if (options) console.log("set");
})();
(function () {
	const options = { level: 2 };
	if (options) console.log(options.level);
	else console.log("unset");
})();
(function () {
	const options = { level: 3 };
	if (!options) console.log("unset");
	else console.log("set");
})();
if (typeof globalThis) console.log("typeof");
else console.log("never");
