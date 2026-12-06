var log = [];
function pick(value) {
	let result;
	if (value > 2) {
		result = (log.push("big"), 4);
	} else {
		result = (log.push("small"), 5);
	}
	return result;
}
function chain(value) {
	let result;
	if (value > 2) result = "big";
	else if (value) result = "some";
	else result = "none";
	log.push(result);
	return result;
}
console.log(pick(3), pick(1), chain(3), chain(1), chain(0), log.join());
