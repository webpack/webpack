function run(values) {
	var seen = [];
	var visit = function () {
		seen.push(values[index]);
		console.log(index);
	};
	for (var index = 0; index < values.length; index++) visit();
	return seen.join();
}
console.log(run([4, 5]));
