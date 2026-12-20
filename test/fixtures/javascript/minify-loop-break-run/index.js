var log = [];
function count(limit, stop) {
	var i = 0;
	while (i < limit) {
		if (i === stop) break;
		if (i++ > 5) break;
	}
	return i;
}
function forever(list) {
	var i = 0;
	for (;;) {
		if (list[i] === undefined) break;
		if (list[i++] < 0) break;
	}
	return i;
}
log.push(count(9, 3), count(9, -1), count(2, 9), forever([1, 2, -1, 4]), forever([1]));
console.log(log.join());
