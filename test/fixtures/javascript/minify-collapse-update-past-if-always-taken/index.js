function increment(value) {
	let count = value;
	if (true) count++;
	return count;
}
function add(value) {
	let total = value;
	if (1) {
		console.log(total);
		total += 2;
	}
	return total;
}
function skip(value) {
	let count = value;
	if (0) count++;
	return count;
}
console.log(increment(1), add(1), skip(1));
