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

it("keeps an inlined local name clear of an outer variable read in a callback", () => {
	expect(globalThis.update(true, {}, [{ a: 1 }])).toEqual([{ a: 1 }]);
});

it("keeps updating a provided list and skipping empty items", () => {
	const existing = [{ a: 1 }];
	const result = globalThis.update(
		false,
		{ list: existing },
		[null, { b: 2 }]
	);
	expect(result).toBe(existing);
	expect(result).toEqual([{ a: 1 }, { b: 2 }]);
});
