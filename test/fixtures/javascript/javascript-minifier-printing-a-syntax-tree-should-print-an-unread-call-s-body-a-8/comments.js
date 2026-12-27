/*! keep scalar declaration comment */
function scalar(a) {
	if (a) return "yes";
	return "no";
}
console.log(scalar(1), scalar(0));
function held(a) {
	/*! keep returned comment */ return a ? 1 : 2;
}
console.log(held(0));
