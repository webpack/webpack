const outer = (first, second, callback) => {
	const kept = second;
	let sent = callback(kept);
	const read = inner(first, (unused) => kept);
};
function inner(amount, reader) {
	var placed = reader(amount);
	return [amount + amount, placed].join();
}
globalThis.run = (value, send) => {
	let local = value;
	let alias = local;
	const result = outer(alias, local, (one) => {
		const added = local;
		return send(one + value);
	});
	console.log(result);
};
globalThis.last = function (value) {};
console.log(globalThis.run(5, (sum) => {
	console.log(sum);
	return sum;
}));
