const seen = [];
function repeat() {
	function keep() {
		return keep;
	}
	while (seen.length < 2) {
		var current = keep();
		seen.push(current);
	}
}
repeat();
console.log(seen[0] === seen[1]);
