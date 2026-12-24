function run() {
	var temporaryResult = {
			get first() {
				return last;
			},
			last: 4
		},
		first = temporaryResult.first,
		last = temporaryResult.last;
	return [first, last, temporaryResult.last];
}
console.log(run());
