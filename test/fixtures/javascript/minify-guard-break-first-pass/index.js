function stop(limit, enabled) {
	let count = 0;
	while (count < 4) {
		if (!enabled || count === limit) break;
		console.log(count++);
	}
	return count;
}
console.log(stop(2, true), stop(3, false));
