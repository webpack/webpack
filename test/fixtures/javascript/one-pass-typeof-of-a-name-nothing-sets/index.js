function block() {
	let unset;
	return typeof unset;
}
function loop(limit) {
	var seen = [];
	for (var i = 0; i < limit; i++) {
		var hoisted;
		let scoped;
		seen.push(typeof hoisted, typeof scoped);
	}
	return seen;
}
function commented() {
	/*! kept */
	var noted;
	return typeof noted;
}
function early() {
	try {
		return typeof later;
	} catch (error) {
		return error.name;
	} finally {
		// eslint-disable-next-line no-unused-vars
		let later;
	}
}
console.log(block(), loop(2), commented(), early());
