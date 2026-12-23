function take(items, key, all) {
	if (all) {
		for (const item of items) console.log(item);
	} else if (items[key]) {
		console.log(items[key]);
		delete items[key];
	}
	return items;
}
console.log(take([1, 2], 1, false).join());
console.log(take([3, 4], 0, true).join());
