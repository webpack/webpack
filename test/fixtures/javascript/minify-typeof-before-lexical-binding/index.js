try {
	console.log(typeof late !== "undefined");
	let late;
} catch (error) {
	console.log(error.name);
}
function later(value) {
	function check() {
		return typeof local === "undefined";
	}
	let local = value || null;
	return [check, local];
}
console.log(later(null)[0](), later(undefined)[0]());
