function merge(list, index, item) {
	var copy = Object.assign({}, item);
	var existing = list[index];
	if (existing) {
		Object.assign(existing, copy);
	} else {
		list[index] = copy;
	}
}

globalThis.update = function (isInit, option, items) {
	var list = isInit ? [] : option.list;
	items.forEach(function (item, index) {
		if (!item) return;
		merge(list, index, item);
	});
	return list;
};

console.log(JSON.stringify(globalThis.update(true, {}, [{ a: 1 }])));
