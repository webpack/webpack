Object.defineProperty(Object.prototype, "answer", {
	get() {
		console.log("object getter");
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
({ a: 1 })[key()];
[1, 2][key()];
