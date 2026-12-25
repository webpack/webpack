export default import("./barrel.js").then(({ evaluated }) => [
	evaluated.used,
	eval("evaluated.unused")
]);
