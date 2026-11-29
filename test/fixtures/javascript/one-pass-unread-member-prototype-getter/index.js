Array.prototype.__proto__ = {
	get answer() {
		console.log("prototype getter");
		return 1;
	}
};
/**
 * @returns {string} the inherited key
 */
function key() {
	console.log("key");
	return "answer";
}
[1, 2][key()];
