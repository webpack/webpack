Object.defineProperty(Array.prototype, "answer", {
	get() {
		console.log("array getter");
		return 1;
	}
});
/**
 * @returns {string} the inherited key
 */
function key() {
	console.log("key");
	return "answer";
}
[1, 2][key()];
