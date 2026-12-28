async function run() {
	var values = [];
	values.push(await async function (value) { return value + 1; }(2));
	values.push(...function* (value) { yield value + 1; }(2));
	console.log(values.join("|"));
}
run();
