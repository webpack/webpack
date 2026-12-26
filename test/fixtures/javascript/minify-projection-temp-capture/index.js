function run() {
	var temporaryResult = Object.create(null, { first: { get: read } }),
		first = temporaryResult.first,
		last = temporaryResult.last;
	function read() {
		return last;
	}
	return [first, last];
}
console.log(run(), run());
