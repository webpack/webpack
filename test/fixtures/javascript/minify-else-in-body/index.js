function nested(a, b, c) {
	if (a)
		if (b) return "b";
		else if (c) return "c";
	return "end";
}
function negated(a, b, c) {
	if (a) {
	} else if (b) {
		console.log("b");
		return;
	} else if (c) {
		console.log("c");
		return;
	}
	console.log("end");
}
function looped(items) {
	var found = [];
	for (var i = 0; i < items.length; i++)
		if (items[i] < 0) return found;
		else if (items[i] > 2) found.push(items[i]);
	return found;
}
function kept(a, b) {
	if (a)
		if (b) return "b";
		else return "not b";
	else return "not a";
}
console.log(nested(1, 1, 0), nested(1, 0, 1), nested(1, 0, 0), nested(0, 1, 1));
negated(1, 1, 1);
negated(0, 1, 0);
negated(0, 0, 1);
negated(0, 0, 0);
console.log(looped([3, 1, 4, -1, 5]), looped([]), [
	[1, 1],
	[1, 0],
	[0, 1]
].map((pair) => kept(pair[0], pair[1])));
function stays(a, b) {
	if (a)
		if (b) console.log("stays b");
		else if (a > 1) console.log("stays a");
}
stays(2, 1);
stays(2, 0);
