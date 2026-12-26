function load() {
	return {
		get first() {
			console.log(1);
			return 3;
		},
		get last() {
			console.log(2);
			return 4;
		}
	};
}
function run() {
	var temporaryResult = load(),
		first = temporaryResult.first,
		last = temporaryResult.last;
	return first + last;
}
console.log(run());
