function increment() {
	const count = 1;
	count++;
	return count;
}
function add(value) {
	const total = value * 2;
	total += 2;
	return total;
}
try {
	console.log(increment());
} catch (error) {
	console.log(error.name);
}
try {
	console.log(add(1));
} catch (error) {
	console.log(error.name);
}
